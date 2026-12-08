import { createClient } from "jsr:@supabase/supabase-js@2";

/**
 * Authentication utilities for the Anubhav Raval author website
 * Handles JWT authentication and user verification
 */

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

/**
 * Verify JWT token and return user data
 */
export async function verifyToken(token: string | null) {
  if (!token) {
    return { user: null, error: "No token provided" };
  }

  try {
    const { data, error } = await supabase.auth.getUser(token);
    
    if (error || !data.user) {
      return { user: null, error: "Invalid token" };
    }

    return { user: data.user, error: null };
  } catch (err) {
    console.error("Token verification error:", err);
    return { user: null, error: "Token verification failed" };
  }
}

/**
 * Check if user has admin role
 */
export async function isAdmin(userId: string) {
  try {
    const userDataResult = await kv.get(`user:${userId}`);
    if (!userDataResult) return false;
    
    return userDataResult.role === "admin";
  } catch (err) {
    console.error("Admin check error:", err);
    return false;
  }
}

/**
 * Middleware to verify authentication
 */
export async function requireAuth(authHeader: string | null) {
  const token = authHeader?.replace("Bearer ", "");
  const { user, error } = await verifyToken(token);
  
  if (error || !user) {
    return { authorized: false, user: null, error };
  }
  
  return { authorized: true, user, error: null };
}

/**
 * Middleware to verify admin access
 */
export async function requireAdmin(authHeader: string | null) {
  const token = authHeader?.replace("Bearer ", "");
  const { user, error } = await verifyToken(token);
  
  if (error || !user) {
    return { authorized: false, user: null, error };
  }
  
  const adminStatus = await isAdmin(user.id);
  if (!adminStatus) {
    return { authorized: false, user: null, error: "Admin access required" };
  }
  
  return { authorized: true, user, error: null };
}

// Note: kv import is added below to avoid circular dependency
import * as kv from "./kv_store.tsx";
