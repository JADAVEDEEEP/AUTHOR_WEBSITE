import { isPublicBook, normalizeBook, normalizeProfile } from "./book_catalog.ts";
import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";
import { registerAnalytics } from "./analytics.ts";
import { requireAuth, requireAdmin } from "./auth.tsx";
import {
  generateMembershipCode,
  calculateExpiry,
  isMembershipActive,
  generateId,
  isValidEmail,
  sanitizeInput,
} from "./utils.tsx";
import {
  createStripePayment,
  createRazorpayOrder,
  verifyRazorpaySignature,
  generateOrderId,
  type PaymentIntent,
  type Order,
  type OrderItem,
} from "./payment.tsx";
import {
  getActiveFestival,
  getAutoActiveFestival,
  calculateFestivalDiscount,
  getUpcomingFestivals,
  type Festival,
} from "./festivals.tsx";
import {
  validateCoupon,
  calculateCouponDiscount,
  generateCouponCode,
  isCouponApplicableToCart,
  createWelcomeCoupon,
  type Coupon,
  type CouponUsage,
} from "./coupons.tsx";

const app = new Hono();

// Supabase client for admin operations
const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

// Enable logger
app.use("*", logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    // Only our own sites may call this API from a browser. Add the custom domain via ALLOWED_ORIGINS.
    origin: (origin) => {
      const allowed = (Deno.env.get("ALLOWED_ORIGINS") || "https://anubhav-author-website.vercel.app,https://anubhav-author-admin.vercel.app")
        .split(",").map((o) => o.trim()).filter(Boolean);
      if (allowed.includes(origin) || /^http:\/\/localhost:\d+$/.test(origin)) return origin;
      return null;
    },
    allowHeaders: ["Content-Type", "Authorization", "apikey", "x-client-info"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  })
);

// ============================================
// 🔐 AUTHENTICATION ROUTES
// ============================================

/**
 * Register a new user
 * POST /make-server-496a46c9/auth/register
 */
app.post("/make-server-496a46c9/auth/register", async (c) => {
  if (true) return c.json({error:"Disabled in author catalogue release"}, 503);
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    if (!isValidEmail(email)) {
      return c.json({ error: "Invalid email format" }, 400);
    }

    if (password.length < 6) {
      return c.json({ error: "Password must be at least 6 characters" }, 400);
    }

    // Create user in Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name: sanitizeInput(name) },
      // Automatically confirm email since email server hasn't been configured
      email_confirm: true,
    });

    if (error) {
      console.error("Registration error:", error);
      return c.json({ error: error.message }, 400);
    }

    // Store user data in KV store
    const userData = {
      id: data.user.id,
      email,
      name: sanitizeInput(name),
      role: "user", // Default role
      membershipActive: false,
      membershipExpiry: null,
      redeemedCodes: [],
      createdAt: new Date().toISOString(),
    };

    await kv.set(`user:${data.user.id}`, userData);

    return c.json({
      message: "User registered successfully",
      user: {
        id: data.user.id,
        email,
        name: userData.name,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    return c.json({ error: "Registration failed" }, 500);
  }
});

/**
 * Login user
 * POST /make-server-496a46c9/auth/login
 */
app.post("/make-server-496a46c9/auth/login", async (c) => {
  // Retired: clients sign in directly with Supabase Auth (rate-limited, JWT-based).
  if (true) return c.json({ error: "Use Supabase Auth to sign in" }, 410);
  try {
    const { email, password } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    // Use public Supabase client for login
    const publicSupabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    const { data, error } = await publicSupabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Login error:", error);
      return c.json({ error: "Invalid credentials" }, 401);
    }

    // Get user data from KV store
    const userData = await kv.get(`user:${data.user.id}`);

    return c.json({
      message: "Login successful",
      accessToken: data.session.access_token,
      user: userData || {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.name || "",
        role: "user",
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return c.json({ error: "Login failed" }, 500);
  }
});

/**
 * Get current user
 * GET /make-server-496a46c9/auth/me
 */
app.get("/make-server-496a46c9/auth/me", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  let userData = await kv.get(`user:${auth.user.id}`);

  // First visit after sign-up: create the reader profile server-side.
  // The role is always "user" here; admin is only granted by the owner in the database.
  if (!userData) {
    userData = {
      id: auth.user.id,
      email: auth.user.email,
      name: sanitizeInput(String(auth.user.user_metadata?.name || "")).slice(0, 80),
      role: "user",
      membershipActive: false,
      membershipExpiry: null,
      redeemedCodes: [],
      createdAt: new Date().toISOString(),
    };
    await kv.set(`user:${auth.user.id}`, userData);
  }

  const { id, email, name, role, membershipActive, membershipExpiry } = userData;
  return c.json({ user: { id, email, name, role, membershipActive, membershipExpiry } });
});

// ============================================
// 📚 BOOKS ROUTES
// ============================================

/**
 * Get all books
 * GET /make-server-496a46c9/books
 */
app.get("/make-server-496a46c9/profile", async (c) => {
 try {return c.json({profile:normalizeProfile((await kv.get("author:profile"))||{})});} catch {return c.json({error:"Profile unavailable"},500);}
});
app.put("/make-server-496a46c9/admin/profile", async (c) => {
 const auth=await requireAdmin(c.req.header("Authorization")??null);
 if(!auth.authorized)return c.json({error:"Admin access required"},403);
 let profile;try{profile=normalizeProfile(await c.req.json());}catch(e){return c.json({error:e instanceof Error?e.message:"Invalid profile"},400);}
 try{await kv.set("author:profile",profile);return c.json({profile});}catch{return c.json({error:"Failed to save profile"},500);}
});

app.get("/make-server-496a46c9/books", async (c) => {
  try {
    const books = await kv.getByPrefix("book:");
    return c.json({ books: (books || []).filter(isPublicBook).map((b: any) => ({...normalizeBook(b), id:b.id})) });
  } catch (err) {
    console.error("Error fetching books:", err);
    return c.json({ error: "Failed to fetch books" }, 500);
  }
});

/**
 * Get single book
 * GET /make-server-496a46c9/books/:id
 */
app.get("/make-server-496a46c9/books/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const book = await kv.get(`book:${id}`);

    if (!isPublicBook(book)) {
      return c.json({ error: "Book not found" }, 404);
    }

    return c.json({ book: {...normalizeBook(book), id:book.id} });
  } catch (err) {
    console.error("Error fetching book:", err);
    return c.json({ error: "Failed to fetch book" }, 500);
  }
});

/**
 * Create book (Admin only)
 * POST /make-server-496a46c9/admin/books
 */
app.get("/make-server-496a46c9/admin/books", async (c) => {
  const auth = await requireAdmin(c.req.header("Authorization") ?? null);
  if (!auth.authorized) return c.json({error:"Admin access required"},403);
  try {return c.json({books:await kv.getByPrefix("book:")});} catch {return c.json({error:"Failed to fetch books"},500);}
});

// Only one book may be featured: unfeature every other book.
async function clearOtherFeatured(keepId: string) {
  const all = await kv.getByPrefix("book:");
  for (const b of all || []) {
    if (b?.id && b.id !== keepId && b.featured === true) {
      await kv.set(`book:${b.id}`, { ...b, featured: false, updatedAt: new Date().toISOString() });
    }
  }
}

app.post("/make-server-496a46c9/admin/books", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    let bookData;
    try {bookData = normalizeBook(await c.req.json());} catch (e) {return c.json({error: e instanceof Error ? e.message : "Invalid book"},400);}
    const id = generateId();

    const book = {
      id,
      ...bookData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`book:${id}`, book);
    if (book.featured) await clearOtherFeatured(id);

    return c.json({ message: "Book created successfully", book });
  } catch (err) {
    console.error("Error creating book:", err);
    return c.json({ error: "Failed to create book" }, 500);
  }
});

/**
 * Update book (Admin only)
 * PUT /make-server-496a46c9/admin/books/:id
 */
app.put("/make-server-496a46c9/admin/books/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingBook = await kv.get(`book:${id}`);

    if (!existingBook) {
      return c.json({ error: "Book not found" }, 404);
    }

    let updates;
    try {updates = normalizeBook({...existingBook,...await c.req.json()});} catch (e) {return c.json({error: e instanceof Error ? e.message : "Invalid book"},400);}
    const updatedBook = {
      ...existingBook,
      ...updates,
      id, // Prevent ID change
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`book:${id}`, updatedBook);
    if (updatedBook.featured) await clearOtherFeatured(id);

    return c.json({ message: "Book updated successfully", book: updatedBook });
  } catch (err) {
    console.error("Error updating book:", err);
    return c.json({ error: "Failed to update book" }, 500);
  }
});

/**
 * Delete book (Admin only)
 * DELETE /make-server-496a46c9/admin/books/:id
 */
app.delete("/make-server-496a46c9/admin/books/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    await kv.del(`book:${id}`);

    return c.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Error deleting book:", err);
    return c.json({ error: "Failed to delete book" }, 500);
  }
});

// ============================================
// 📖 STORIES ROUTES
// ============================================

/**
 * Resolve what story content the caller may see.
 * Anonymous callers (anon key) get public, published stories only.
 */
async function getStoryAccess(authHeader: string | undefined) {
  const auth = await requireAuth(authHeader ?? null);
  if (!auth.authorized || !auth.user) {
    return { isAdmin: false, hasMembership: false };
  }
  const admin = await requireAdmin(authHeader ?? null);
  if (admin.authorized) {
    return { isAdmin: true, hasMembership: true };
  }
  const userData = await kv.get(`user:${auth.user.id}`);
  const hasMembership = !!(userData?.membershipActive &&
    isMembershipActive(userData?.membershipExpiry));
  return { isAdmin: false, hasMembership };
}

/**
 * Get all stories (with visibility filtering)
 * GET /make-server-496a46c9/stories
 */
app.get("/make-server-496a46c9/stories", async (c) => {
  try {
    const authHeader = c.req.header("Authorization");
    const access = await getStoryAccess(authHeader);

    let stories = (await kv.getByPrefix("story:")) || [];

    if (!access.isAdmin) {
      // Drafts are only visible to admins
      stories = stories.filter((s: any) => s && s.published !== false);
      // Premium stories need an active membership
      if (!access.hasMembership) {
        stories = stories.filter((s: any) => s.visibility !== "premium");
      }
    }

    stories.sort((a: any, b: any) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );

    return c.json({ stories });
  } catch (err) {
    console.error("Error fetching stories:", err);
    return c.json({ error: "Failed to fetch stories" }, 500);
  }
});

/**
 * Get single story
 * GET /make-server-496a46c9/stories/:id
 */
app.get("/make-server-496a46c9/stories/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const story = await kv.get(`story:${id}`);
    const authHeader = c.req.header("Authorization");
    const access = await getStoryAccess(authHeader);

    if (!story || (story.published === false && !access.isAdmin)) {
      return c.json({ error: "Story not found" }, 404);
    }

    // Check if user has access to premium content
    if (story.visibility === "premium" && !access.isAdmin && !access.hasMembership) {
      return c.json({ error: "Active membership required" }, 403);
    }

    return c.json({ story });
  } catch (err) {
    console.error("Error fetching story:", err);
    return c.json({ error: "Failed to fetch story" }, 500);
  }
});

/**
 * Create story (Admin only)
 * POST /make-server-496a46c9/admin/stories
 */
app.post("/make-server-496a46c9/admin/stories", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const storyData = await c.req.json();
    const id = generateId();

    const story = {
      id,
      ...storyData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`story:${id}`, story);

    return c.json({ message: "Story created successfully", story });
  } catch (err) {
    console.error("Error creating story:", err);
    return c.json({ error: "Failed to create story" }, 500);
  }
});

/**
 * Update story (Admin only)
 * PUT /make-server-496a46c9/admin/stories/:id
 */
app.put("/make-server-496a46c9/admin/stories/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingStory = await kv.get(`story:${id}`);

    if (!existingStory) {
      return c.json({ error: "Story not found" }, 404);
    }

    const updates = await c.req.json();
    const updatedStory = {
      ...existingStory,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`story:${id}`, updatedStory);

    return c.json({ message: "Story updated successfully", story: updatedStory });
  } catch (err) {
    console.error("Error updating story:", err);
    return c.json({ error: "Failed to update story" }, 500);
  }
});

/**
 * Delete story (Admin only)
 * DELETE /make-server-496a46c9/admin/stories/:id
 */
app.delete("/make-server-496a46c9/admin/stories/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    await kv.del(`story:${id}`);

    return c.json({ message: "Story deleted successfully" });
  } catch (err) {
    console.error("Error deleting story:", err);
    return c.json({ error: "Failed to delete story" }, 500);
  }
});

// ============================================
// 🛍️ SHOP/PRODUCTS ROUTES
// ============================================

/**
 * Get all products
 * GET /make-server-496a46c9/shop
 */
app.get("/make-server-496a46c9/shop", async (c) => {
  try {
    const products = await kv.getByPrefix("product:");
    return c.json({ products: products || [] });
  } catch (err) {
    console.error("Error fetching products:", err);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

/**
 * Get single product
 * GET /make-server-496a46c9/shop/:id
 */
app.get("/make-server-496a46c9/shop/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const product = await kv.get(`product:${id}`);

    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }

    return c.json({ product });
  } catch (err) {
    console.error("Error fetching product:", err);
    return c.json({ error: "Failed to fetch product" }, 500);
  }
});

/**
 * Create product (Admin only)
 * POST /make-server-496a46c9/admin/shop
 */
app.post("/make-server-496a46c9/admin/shop", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const productData = await c.req.json();
    const id = generateId();

    const product = {
      id,
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`product:${id}`, product);

    return c.json({ message: "Product created successfully", product });
  } catch (err) {
    console.error("Error creating product:", err);
    return c.json({ error: "Failed to create product" }, 500);
  }
});

/**
 * Update product (Admin only)
 * PUT /make-server-496a46c9/admin/shop/:id
 */
app.put("/make-server-496a46c9/admin/shop/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingProduct = await kv.get(`product:${id}`);

    if (!existingProduct) {
      return c.json({ error: "Product not found" }, 404);
    }

    const updates = await c.req.json();
    const updatedProduct = {
      ...existingProduct,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`product:${id}`, updatedProduct);

    return c.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    console.error("Error updating product:", err);
    return c.json({ error: "Failed to update product" }, 500);
  }
});

/**
 * Delete product (Admin only)
 * DELETE /make-server-496a46c9/admin/shop/:id
 */
app.delete("/make-server-496a46c9/admin/shop/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    await kv.del(`product:${id}`);

    return c.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting product:", err);
    return c.json({ error: "Failed to delete product" }, 500);
  }
});

// ============================================
// 🎟️ MEMBERSHIP CODE ROUTES
// ============================================

/**
 * Generate membership codes (Admin only)
 * POST /make-server-496a46c9/admin/membership/generate
 */
app.post("/make-server-496a46c9/admin/membership/generate", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const { duration, quantity = 1 } = await c.req.json();

    if (!duration) {
      return c.json({ error: "Duration is required" }, 400);
    }

    const validDurations = ["30days", "6months", "1year", "lifetime"];
    if (!validDurations.includes(duration)) {
      return c.json({ error: "Invalid duration" }, 400);
    }

    const codes = [];
    for (let i = 0; i < quantity; i++) {
      const code = generateMembershipCode();
      const codeData = {
        code,
        duration,
        status: "unused",
        assignedTo: null,
        createdBy: auth.user.id,
        createdAt: new Date().toISOString(),
      };

      await kv.set(`code:${code}`, codeData);
      codes.push(codeData);
    }

    return c.json({
      message: `${quantity} code(s) generated successfully`,
      codes,
    });
  } catch (err) {
    console.error("Error generating codes:", err);
    return c.json({ error: "Failed to generate codes" }, 500);
  }
});

/**
 * Get all membership codes (Admin only)
 * GET /make-server-496a46c9/admin/membership/codes
 */
app.get("/make-server-496a46c9/admin/membership/codes", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const codes = await kv.getByPrefix("code:");
    return c.json({ codes: codes || [] });
  } catch (err) {
    console.error("Error fetching codes:", err);
    return c.json({ error: "Failed to fetch codes" }, 500);
  }
});

/**
 * Redeem membership code
 * POST /make-server-496a46c9/membership/redeem
 */
app.post("/make-server-496a46c9/membership/redeem", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const { code } = await c.req.json();

    if (!code) {
      return c.json({ error: "Code is required" }, 400);
    }

    // Check if code exists
    const codeData = await kv.get(`code:${code}`);
    if (!codeData) {
      return c.json({ error: "Invalid code" }, 404);
    }

    // Check if code is already used
    if (codeData.status === "used") {
      return c.json({ error: "Code has already been used" }, 400);
    }

    // Get user data
    const userData = await kv.get(`user:${auth.user.id}`);
    if (!userData) {
      return c.json({ error: "User not found" }, 404);
    }

    // Check if user already redeemed this code
    if (userData.redeemedCodes?.includes(code)) {
      return c.json({ error: "You have already redeemed this code" }, 400);
    }

    // Calculate expiry
    const expiryDate = calculateExpiry(codeData.duration);

    // Update user data
    const updatedUser = {
      ...userData,
      membershipActive: true,
      membershipExpiry: expiryDate.toISOString(),
      redeemedCodes: [...(userData.redeemedCodes || []), code],
    };

    // Update code status
    const updatedCode = {
      ...codeData,
      status: "used",
      assignedTo: auth.user.id,
      redeemedAt: new Date().toISOString(),
    };

    await kv.set(`user:${auth.user.id}`, updatedUser);
    await kv.set(`code:${code}`, updatedCode);

    return c.json({
      message: "Membership activated successfully",
      membership: {
        active: true,
        expiry: expiryDate.toISOString(),
        duration: codeData.duration,
      },
    });
  } catch (err) {
    console.error("Error redeeming code:", err);
    return c.json({ error: "Failed to redeem code" }, 500);
  }
});

/**
 * Get membership status
 * GET /make-server-496a46c9/membership/status
 */
app.get("/make-server-496a46c9/membership/status", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const userData = await kv.get(`user:${auth.user.id}`);
    if (!userData) {
      return c.json({ error: "User not found" }, 404);
    }

    const active = userData.membershipActive && 
                   isMembershipActive(userData.membershipExpiry);

    return c.json({
      membershipActive: active,
      membershipExpiry: userData.membershipExpiry,
      redeemedCodes: userData.redeemedCodes || [],
    });
  } catch (err) {
    console.error("Error fetching membership status:", err);
    return c.json({ error: "Failed to fetch membership status" }, 500);
  }
});

// ============================================
// 👥 USER MANAGEMENT ROUTES (Admin only)
// ============================================

/**
 * Get all users (Admin only)
 * GET /make-server-496a46c9/admin/users
 */
app.get("/make-server-496a46c9/admin/users", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const users = await kv.getByPrefix("user:");
    
    // Remove password fields for security
    const sanitizedUsers = (users || []).map((user: any) => {
      const { password, ...rest } = user;
      return rest;
    });

    return c.json({ users: sanitizedUsers });
  } catch (err) {
    console.error("Error fetching users:", err);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

/**
 * Update user (Admin only)
 * PUT /make-server-496a46c9/admin/users/:id
 */
app.put("/make-server-496a46c9/admin/users/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingUser = await kv.get(`user:${id}`);

    if (!existingUser) {
      return c.json({ error: "User not found" }, 404);
    }

    const updates = await c.req.json();
    
    // Prevent updating sensitive fields directly
    delete updates.password;
    delete updates.id;

    const updatedUser = {
      ...existingUser,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`user:${id}`, updatedUser);

    return c.json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error updating user:", err);
    return c.json({ error: "Failed to update user" }, 500);
  }
});

/**
 * Manually activate/deactivate membership (Admin only)
 * POST /make-server-496a46c9/admin/users/:id/membership
 */
app.post("/make-server-496a46c9/admin/users/:id/membership", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingUser = await kv.get(`user:${id}`);

    if (!existingUser) {
      return c.json({ error: "User not found" }, 404);
    }

    const { active, duration = "1year" } = await c.req.json();

    const updatedUser = {
      ...existingUser,
      membershipActive: active,
      membershipExpiry: active ? calculateExpiry(duration).toISOString() : null,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`user:${id}`, updatedUser);

    return c.json({
      message: `Membership ${active ? "activated" : "deactivated"} successfully`,
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error updating membership:", err);
    return c.json({ error: "Failed to update membership" }, 500);
  }
});

// ============================================
// 📊 DASHBOARD STATS (Admin only)
// ============================================

/**
 * Get dashboard statistics
 * GET /make-server-496a46c9/admin/stats
 */
app.get("/make-server-496a46c9/admin/stats", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const [books, stories, products, codes, users] = await Promise.all([
      kv.getByPrefix("book:"),
      kv.getByPrefix("story:"),
      kv.getByPrefix("product:"),
      kv.getByPrefix("code:"),
      kv.getByPrefix("user:"),
    ]);

    const activeMembers = (users || []).filter((user: any) => 
      user.membershipActive && isMembershipActive(user.membershipExpiry)
    );

    const usedCodes = (codes || []).filter((code: any) => code.status === "used");

    return c.json({
      stats: {
        totalBooks: books?.length || 0,
        totalStories: stories?.length || 0,
        totalProducts: products?.length || 0,
        totalCodes: codes?.length || 0,
        usedCodes: usedCodes.length,
        totalUsers: users?.length || 0,
        activeMembers: activeMembers.length,
      },
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    return c.json({ error: "Failed to fetch stats" }, 500);
  }
});

// ============================================
// 🎉 FESTIVAL OFFERS ROUTES
// ============================================

/**
 * Get active festival (Admin)
 * GET /make-server-496a46c9/admin/festivals/active
 */
app.get("/make-server-496a46c9/admin/festivals/active", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const festivals = await kv.getByPrefix("festival:");
    const activeFestival = getActiveFestival(festivals || []);
    const autoFestival = getAutoActiveFestival();

    return c.json({
      manualFestival: activeFestival,
      autoFestival,
      currentlyActive: activeFestival || autoFestival,
    });
  } catch (err) {
    console.error("Error fetching active festival:", err);
    return c.json({ error: "Failed to fetch active festival" }, 500);
  }
});

/**
 * Get all festivals (Admin)
 * GET /make-server-496a46c9/admin/festivals
 */
app.get("/make-server-496a46c9/admin/festivals", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const festivals = await kv.getByPrefix("festival:");
    return c.json({ festivals: festivals || [] });
  } catch (err) {
    console.error("Error fetching festivals:", err);
    return c.json({ error: "Failed to fetch festivals" }, 500);
  }
});

/**
 * Create festival (Admin)
 * POST /make-server-496a46c9/admin/festivals
 */
app.post("/make-server-496a46c9/admin/festivals", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const festivalData = await c.req.json();
    const id = generateId();

    const festival: Festival = {
      id,
      ...festivalData,
      createdAt: new Date().toISOString(),
      createdBy: auth.user.id,
    };

    await kv.set(`festival:${id}`, festival);

    return c.json({ message: "Festival created successfully", festival });
  } catch (err) {
    console.error("Error creating festival:", err);
    return c.json({ error: "Failed to create festival" }, 500);
  }
});

// ============================================
// 🎫 COUPON SYSTEM ROUTES
// ============================================

/**
 * Get all coupons (Admin)
 * GET /make-server-496a46c9/admin/coupons
 */
app.get("/make-server-496a46c9/admin/coupons", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const coupons = await kv.getByPrefix("coupon:");
    return c.json({ coupons: coupons || [] });
  } catch (err) {
    console.error("Error fetching coupons:", err);
    return c.json({ error: "Failed to fetch coupons" }, 500);
  }
});

/**
 * Create coupon (Admin)
 * POST /make-server-496a46c9/admin/coupons
 */
app.post("/make-server-496a46c9/admin/coupons", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const couponData = await c.req.json();
    const id = generateId();

    const coupon: Coupon = {
      id,
      code: couponData.code || generateCouponCode(),
      description: couponData.description || "",
      discountType: couponData.discountType || "percentage",
      discountValue: couponData.discountValue || 10,
      usageCount: 0,
      active: true,
      ...couponData,
      createdAt: new Date().toISOString(),
      createdBy: auth.user.id,
    };

    await kv.set(`coupon:${coupon.code}`, coupon);

    return c.json({ message: "Coupon created successfully", coupon });
  } catch (err) {
    console.error("Error creating coupon:", err);
    return c.json({ error: "Failed to create coupon" }, 500);
  }
});

/**
 * Validate and apply coupon
 * POST /make-server-496a46c9/coupons/validate
 */
app.post("/make-server-496a46c9/coupons/validate", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const { couponCode, cartTotal, cartItems } = await c.req.json();

    if (!couponCode) {
      return c.json({ error: "Coupon code is required" }, 400);
    }

    // Get coupon
    const coupon = await kv.get(`coupon:${couponCode}`);
    if (!coupon) {
      return c.json({ error: "Invalid coupon code" }, 404);
    }

    // Get user's coupon usage history
    const usageHistory = await kv.getByPrefix(`coupon-usage:${auth.user.id}:`);

    // Get all user's orders to check if first-time user
    const userOrders = await kv.getByPrefix(`order:user:${auth.user.id}:`);
    const isFirstTimeUser = !userOrders || userOrders.length === 0;

    // Validate coupon
    const validation = validateCoupon(
      coupon,
      auth.user.id,
      cartTotal,
      usageHistory || [],
      isFirstTimeUser
    );

    if (!validation.valid) {
      return c.json({ error: validation.error }, 400);
    }

    // Check if applicable to cart
    if (cartItems && !isCouponApplicableToCart(coupon, cartItems)) {
      return c.json({ error: "This coupon is not applicable to your cart items" }, 400);
    }

    // Calculate discount
    const discount = calculateCouponDiscount(coupon, cartTotal);

    return c.json({
      valid: true,
      coupon: {
        code: coupon.code,
        description: coupon.description,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
      },
      discount,
      finalTotal: cartTotal - discount,
    });
  } catch (err) {
    console.error("Error validating coupon:", err);
    return c.json({ error: "Failed to validate coupon" }, 500);
  }
});

// ============================================
// 💳 PAYMENT & ORDER ROUTES
// ============================================

/**
 * Create payment intent (Stripe/Razorpay)
 * POST /make-server-496a46c9/payments/create-intent
 */
app.post("/make-server-496a46c9/payments/create-intent", async (c) => {
  if (true) return c.json({error:"Disabled in author catalogue release"}, 503);
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const { amount, currency, orderId, gateway } = await c.req.json();

    if (!amount || !currency || !orderId) {
      return c.json({ error: "Amount, currency, and orderId are required" }, 400);
    }

    let paymentResponse;

    if (gateway === "razorpay") {
      paymentResponse = await createRazorpayOrder(amount, currency, {
        orderId,
        userId: auth.user.id,
      });
    } else {
      // Default to Stripe
      paymentResponse = await createStripePayment(amount, currency, {
        orderId,
        userId: auth.user.id,
      });
    }

    // Store payment intent
    const paymentIntent: PaymentIntent = {
      id: paymentResponse.id,
      amount,
      currency,
      status: "pending",
      orderId,
      userId: auth.user.id,
      createdAt: new Date().toISOString(),
      metadata: paymentResponse,
    };

    await kv.set(`payment:${paymentResponse.id}`, paymentIntent);

    return c.json({
      message: "Payment intent created successfully",
      paymentIntent: paymentResponse,
    });
  } catch (err: any) {
    console.error("Error creating payment intent:", err);
    return c.json({ 
      error: err.message || "Failed to create payment intent",
      details: err.toString()
    }, 500);
  }
});

/**
 * Create order
 * POST /make-server-496a46c9/orders
 */
app.post("/make-server-496a46c9/orders", async (c) => {
  if (true) return c.json({error:"Disabled in author catalogue release"}, 503);
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const orderData = await c.req.json();
    const orderId = generateOrderId();

    const order: Order = {
      id: orderId,
      userId: auth.user.id,
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      discount: 0,
      festivalDiscount: 0,
      total: orderData.total || orderData.subtotal || 0,
      status: "pending",
      ...orderData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Apply festival discount if active
    const festivals = await kv.getByPrefix("festival:");
    const activeFestival = getActiveFestival(festivals || []) || getAutoActiveFestival();
    
    if (activeFestival) {
      const festivalCalc = calculateFestivalDiscount(order.subtotal, activeFestival);
      order.festivalDiscount = festivalCalc.discountAmount;
      order.total = festivalCalc.finalAmount;
    }

    // Apply coupon if provided
    if (orderData.couponCode) {
      const coupon = await kv.get(`coupon:${orderData.couponCode}`);
      if (coupon && coupon.active) {
        const couponDiscount = calculateCouponDiscount(coupon, order.total);
        order.discount = couponDiscount;
        order.total -= couponDiscount;
        order.couponCode = orderData.couponCode;

        // Update coupon usage
        coupon.usageCount += 1;
        await kv.set(`coupon:${orderData.couponCode}`, coupon);

        // Record usage
        const usageId = generateId();
        const usage: CouponUsage = {
          id: usageId,
          couponId: coupon.id,
          couponCode: coupon.code,
          userId: auth.user.id,
          orderId,
          discountAmount: couponDiscount,
          usedAt: new Date().toISOString(),
        };
        await kv.set(`coupon-usage:${auth.user.id}:${usageId}`, usage);
      }
    }

    await kv.set(`order:${orderId}`, order);
    await kv.set(`order:user:${auth.user.id}:${orderId}`, order);

    return c.json({ message: "Order created successfully", order });
  } catch (err) {
    console.error("Error creating order:", err);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

/**
 * Get user orders
 * GET /make-server-496a46c9/orders
 */
app.get("/make-server-496a46c9/orders", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAuth(authHeader);

  if (!auth.authorized || !auth.user) {
    return c.json({ error: auth.error || "Unauthorized" }, 401);
  }

  try {
    const orders = await kv.getByPrefix(`order:user:${auth.user.id}:`);
    return c.json({ orders: orders || [] });
  } catch (err) {
    console.error("Error fetching orders:", err);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

/**
 * Get all orders (Admin)
 * GET /make-server-496a46c9/admin/orders
 */
app.get("/make-server-496a46c9/admin/orders", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const orders = await kv.getByPrefix("order:");
    // Filter out user-specific keys
    const allOrders = (orders || []).filter((o: any) => !o.id?.includes("user:"));
    return c.json({ orders: allOrders });
  } catch (err) {
    console.error("Error fetching orders:", err);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

/**
 * Update order status (Admin)
 * PUT /make-server-496a46c9/admin/orders/:id
 */
app.put("/make-server-496a46c9/admin/orders/:id", async (c) => {
  const authHeader = c.req.header("Authorization");
  const auth = await requireAdmin(authHeader);

  if (!auth.authorized) {
    return c.json({ error: auth.error || "Admin access required" }, 403);
  }

  try {
    const id = c.req.param("id");
    const existingOrder = await kv.get(`order:${id}`);

    if (!existingOrder) {
      return c.json({ error: "Order not found" }, 404);
    }

    const updates = await c.req.json();
    const updatedOrder = {
      ...existingOrder,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`order:${id}`, updatedOrder);
    await kv.set(`order:user:${updatedOrder.userId}:${id}`, updatedOrder);

    return c.json({ message: "Order updated successfully", order: updatedOrder });
  } catch (err) {
    console.error("Error updating order:", err);
    return c.json({ error: "Failed to update order" }, 500);
  }
});

// ============================================
// 🏥 HEALTH CHECK
// ============================================

registerAnalytics(app, requireAdmin);

app.get("/make-server-496a46c9/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);