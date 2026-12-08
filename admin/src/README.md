> LEGACY FIGMA EXPORT DOCUMENTATION. Some routes and configuration are superseded by the root README.md. Do not deploy from these older instructions.

# Anubhav Raval – The Alchemist of Stories
## Complete Admin System & Backend

A full-stack author website management system with authentication, membership codes, content management, and e-commerce capabilities.

---

## 🎯 Overview

This is a complete backend and admin dashboard system for an author website. It includes:

- **User Authentication** - JWT-based login/registration with Supabase
- **Role-Based Access Control** - Admin vs regular user permissions
- **Membership Code System** - Generate and redeem codes for premium access
- **Books Management** - CRUD operations for published books
- **Stories/Blog System** - Public and premium content with rich text
- **Shop/Products** - E-commerce inventory management
- **User Management** - View and manage all registered users
- **Dashboard Analytics** - Real-time stats and insights

---

## 🏗️ Architecture

### **Backend Stack**
- **Server**: Deno + Hono (lightweight web framework)
- **Database**: Supabase PostgreSQL with KV store
- **Authentication**: Supabase Auth with JWT tokens
- **Storage**: Key-value store for all data

### **Frontend Stack**
- **Framework**: React 18 + TypeScript
- **Routing**: React Router v6
- **UI Components**: Shadcn/ui + Tailwind CSS
- **State Management**: React Context API
- **Notifications**: Sonner toast library

---

## 📁 Project Structure

```
/
├── supabase/functions/server/
│   ├── index.tsx              # Main server with all API routes
│   ├── auth.tsx               # Authentication utilities
│   ├── utils.tsx              # Helper functions
│   └── kv_store.tsx           # Database wrapper (protected)
│
├── components/
│   ├── admin/
│   │   ├── AdminLayout.tsx    # Admin navigation & layout
│   │   ├── Dashboard.tsx      # Dashboard with stats
│   │   ├── BooksManager.tsx   # Books CRUD interface
│   │   ├── StoriesManager.tsx # Stories/blog manager
│   │   ├── ProductsManager.tsx# Shop products manager
│   │   ├── CodesManager.tsx   # Membership code generator
│   │   ├── MembersManager.tsx # User management
│   │   └── Settings.tsx       # Account settings
│   ├── ui/                    # Shadcn UI components
│   └── ProtectedRoute.tsx     # Route authentication guard
│
├── pages/
│   ├── Login.tsx              # Login page
│   ├── Register.tsx           # Registration page
│   └── AdminDashboard.tsx     # Main admin interface
│
├── contexts/
│   └── AuthContext.tsx        # Authentication context
│
├── utils/
│   ├── api.ts                 # API client functions
│   └── supabase/
│       └── info.tsx           # Supabase configuration
│
└── App.tsx                    # Main app with routing
```

---

## 🔐 Authentication System

### **How It Works**

1. **Registration** - Users create account via `/auth/register` endpoint
2. **Login** - Users authenticate via `/auth/login` and receive JWT token
3. **Session** - JWT token stored and sent with each request
4. **Authorization** - Middleware verifies token and role for protected routes

### **User Roles**
- **user** - Default role, limited access
- **admin** - Full access to admin dashboard and all features

---

## 🎟️ Membership Code System

### **How It Works**

1. **Admin generates codes** in the Codes Manager
2. **Code format**: `AR-XXXXX-WORD` (e.g., `AR-9X72K-DREAM`)
3. **User redeems code** in their account
4. **System activates membership** with calculated expiry date
5. **User gains access** to premium stories and exclusive content

### **Code Durations**
- 30 days
- 6 months  
- 1 year
- Lifetime

### **Code Tracking**
- Status (unused/used)
- Assigned user
- Creation date
- Redemption date

---

## 📡 API Endpoints

### **Authentication**
```
POST   /auth/register       - Create new user account
POST   /auth/login          - Authenticate user
GET    /auth/me             - Get current user info
```

### **Books**
```
GET    /books               - List all books
GET    /books/:id           - Get single book
POST   /admin/books         - Create book (admin)
PUT    /admin/books/:id     - Update book (admin)
DELETE /admin/books/:id     - Delete book (admin)
```

### **Stories**
```
GET    /stories             - List stories (filtered by membership)
GET    /stories/:id         - Get single story (membership check)
POST   /admin/stories       - Create story (admin)
PUT    /admin/stories/:id   - Update story (admin)
DELETE /admin/stories/:id   - Delete story (admin)
```

### **Shop/Products**
```
GET    /shop                - List all products
GET    /shop/:id            - Get single product
POST   /admin/shop          - Create product (admin)
PUT    /admin/shop/:id      - Update product (admin)
DELETE /admin/shop/:id      - Delete product (admin)
```

### **Membership Codes**
```
POST   /admin/membership/generate    - Generate codes (admin)
GET    /admin/membership/codes       - List all codes (admin)
POST   /membership/redeem            - Redeem code (authenticated)
GET    /membership/status            - Get membership status (authenticated)
```

### **Users**
```
GET    /admin/users                  - List all users (admin)
PUT    /admin/users/:id              - Update user (admin)
POST   /admin/users/:id/membership   - Manually activate membership (admin)
```

### **Dashboard**
```
GET    /admin/stats          - Get dashboard statistics (admin)
```

---

## 🗄️ Database Schema

All data is stored in Supabase KV store with the following key patterns:

### **Users** (`user:{userId}`)
```typescript
{
  id: string
  email: string
  name: string
  role: "user" | "admin"
  membershipActive: boolean
  membershipExpiry: string | null
  redeemedCodes: string[]
  createdAt: string
}
```

### **Books** (`book:{bookId}`)
```typescript
{
  id: string
  title: string
  tagline: string
  description: string
  coverImage: string
  categories: string[]
  buyLinks: { platform: string; url: string }[]
  releaseDate: string
  createdAt: string
  updatedAt: string
}
```

### **Stories** (`story:{storyId}`)
```typescript
{
  id: string
  title: string
  hook: string
  content: string
  tags: string[]
  visibility: "public" | "premium"
  published: boolean
  createdAt: string
  updatedAt: string
}
```

### **Products** (`product:{productId}`)
```typescript
{
  id: string
  title: string
  price: number
  description: string
  image: string
  inventory: number
  category: string
  createdAt: string
  updatedAt: string
}
```

### **Membership Codes** (`code:{codeString}`)
```typescript
{
  code: string
  duration: "30days" | "6months" | "1year" | "lifetime"
  status: "unused" | "used"
  assignedTo: string | null
  createdBy: string
  createdAt: string
  redeemedAt?: string
}
```

---

## 🚀 Getting Started

### **Step 1: Create Admin Account**

1. Go to `/register`
2. Create your account
3. **Important**: Manually set your role to "admin" in the database

### **Step 2: Access Admin Dashboard**

1. Login at `/login`
2. You'll be redirected to `/admin`
3. Navigate through different sections using the sidebar

### **Step 3: Start Creating Content**

1. **Add Books** - Upload your published works
2. **Write Stories** - Create blog posts (public or premium)
3. **Add Products** - List items in your shop
4. **Generate Codes** - Create membership access codes
5. **Manage Users** - View and manage all registered users

---

## 🎨 Features Guide

### **Dashboard**
- Real-time statistics
- Quick action cards
- Overview of all content

### **Books Manager**
- Add/edit/delete books
- Upload cover images
- Add buy links (Amazon, etc.)
- Categorize books
- Set release dates

### **Stories Manager**
- Rich text editor for content
- Public vs Premium visibility
- Tagging system
- Draft/Published status
- Hook/excerpt field for previews

### **Products Manager**
- Product catalog management
- Inventory tracking
- Price management
- Category organization
- Image uploads

### **Codes Manager**
- Bulk code generation
- Duration selection
- Usage tracking
- Copy-to-clipboard functionality
- Used vs unused filtering

### **Members Manager**
- View all users
- Check membership status
- Manual membership activation
- View redeemed codes
- Filter by active/inactive

### **Settings**
- View account information
- Check membership status
- See admin privileges

---

## 🔒 Security Features

- ✅ JWT authentication on all protected routes
- ✅ Role-based access control
- ✅ Admin-only endpoints for sensitive operations
- ✅ Input sanitization
- ✅ Email validation
- ✅ Password strength requirements
- ✅ Secure token storage

---

## 📝 Usage Examples

### **Generating Membership Codes**

1. Navigate to "Codes" in admin sidebar
2. Click "Generate Codes"
3. Select duration (30 days, 6 months, 1 year, lifetime)
4. Enter quantity (1-100)
5. Click "Generate"
6. Copy codes and share with users

### **Creating Premium Content**

1. Go to "Stories" section
2. Click "Add Story"
3. Write your content
4. Select "Premium (Members Only)" visibility
5. Click "Create Story"
6. Only users with active membership can view

### **Managing User Access**

1. Go to "Members" section
2. Find the user
3. Click "Activate" or "Deactivate"
4. Select duration if activating
5. User access updated immediately

---

## ⚠️ Important Notes

### **First-Time Setup**
- The first registered user should be manually promoted to admin role
- Update the user record in the database: set `role: "admin"`

### **Membership System**
- Codes can only be used once
- Expiry dates are automatically calculated
- Premium content is automatically gated by membership status

### **Data Persistence**
- All data stored in Supabase KV store
- No SQL migrations needed
- Flexible schema for rapid prototyping

---

## 🛠️ API Integration Guide

### **Frontend Usage Example**

```typescript
import { books, stories, membership } from './utils/api';

// Fetch all books
const { books } = await books.getAll();

// Create a new story
await stories.create({
  title: "My Story",
  content: "...",
  visibility: "premium"
});

// Redeem membership code
await membership.redeemCode("AR-9X72K-DREAM");
```

### **Authentication Example**

```typescript
import { auth } from './utils/api';

// Register
await auth.register("email@example.com", "password", "Name");

// Login
const { accessToken, user } = await auth.login("email", "password");

// Token is automatically stored and used for subsequent requests
```

---

## 🎯 Next Steps

1. **Customize the UI** - Match your brand colors and style
2. **Add payment integration** - Connect Stripe/Razorpay for shop
3. **Email notifications** - Send membership codes via email
4. **Analytics** - Track user engagement and sales
5. **Public frontend** - Build the user-facing website
6. **Content scheduling** - Schedule story publication
7. **Image uploads** - Integrate Cloudinary or Supabase Storage

---

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Hono Documentation](https://hono.dev)
- [Shadcn/ui Components](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)

---

## ✨ Built For

**Anubhav Raval – The Alchemist of Stories**

A complete, production-ready backend and admin system for author website management.
