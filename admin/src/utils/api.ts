/**
 * API utility functions for the Anubhav Raval author website
 * Handles all backend communication
 */

import { apiBase, publicAnonKey } from './supabase/info';

const API_BASE = apiBase;

/**
 * Get authorization header
 */
function getAuthHeader(token?: string | null): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'apikey': publicAnonKey,
  };

  const authToken = token || localStorage.getItem('accessToken') || publicAnonKey;
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
}

/**
 * Handle API response
 */
async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    console.error('API Error:', {
      status: response.status,
      statusText: response.statusText,
      url: response.url,
      error
    });
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }
  return response.json();
}

// ============================================
// 🔐 AUTHENTICATION
// ============================================

export const auth = {
  register: async (email: string, password: string, name: string) => {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ email, password, name }),
    });
    return handleResponse(response);
  },

  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse(response);
    
    if (data.accessToken) {
      localStorage.setItem('accessToken', data.accessToken);
    }
    
    return data;
  },

  logout: () => {
    localStorage.removeItem('accessToken');
  },

  getCurrentUser: async () => {
    const response = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};

// ============================================
// 📚 BOOKS
// ============================================

export const books = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/admin/books`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  getOne: async (id: string) => {
    const response = await fetch(`${API_BASE}/books/${id}`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  create: async (bookData: any) => {
    const response = await fetch(`${API_BASE}/admin/books`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(bookData),
    });
    return handleResponse(response);
  },

  update: async (id: string, bookData: any) => {
    const response = await fetch(`${API_BASE}/admin/books/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(bookData),
    });
    return handleResponse(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE}/admin/books/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};

// ============================================
// 📖 STORIES
// ============================================

export const stories = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/stories`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  getOne: async (id: string) => {
    const response = await fetch(`${API_BASE}/stories/${id}`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  create: async (storyData: any) => {
    const response = await fetch(`${API_BASE}/admin/stories`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(storyData),
    });
    return handleResponse(response);
  },

  update: async (id: string, storyData: any) => {
    const response = await fetch(`${API_BASE}/admin/stories/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(storyData),
    });
    return handleResponse(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE}/admin/stories/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};

// ============================================
// 🛍️ SHOP/PRODUCTS
// ============================================

export const shop = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/shop`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  getOne: async (id: string) => {
    const response = await fetch(`${API_BASE}/shop/${id}`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  create: async (productData: any) => {
    const response = await fetch(`${API_BASE}/admin/shop`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  update: async (id: string, productData: any) => {
    const response = await fetch(`${API_BASE}/admin/shop/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  delete: async (id: string) => {
    const response = await fetch(`${API_BASE}/admin/shop/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};

// ============================================
// 🎟️ MEMBERSHIP
// ============================================

export const membership = {
  generateCodes: async (duration: string, quantity: number = 1) => {
    const response = await fetch(`${API_BASE}/admin/membership/generate`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ duration, quantity }),
    });
    return handleResponse(response);
  },

  getAllCodes: async () => {
    const response = await fetch(`${API_BASE}/admin/membership/codes`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  redeemCode: async (code: string) => {
    const response = await fetch(`${API_BASE}/membership/redeem`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ code }),
    });
    return handleResponse(response);
  },

  getStatus: async () => {
    const response = await fetch(`${API_BASE}/membership/status`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};

// ============================================
// 👥 USERS
// ============================================

export const users = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/admin/users`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },

  update: async (id: string, userData: any) => {
    const response = await fetch(`${API_BASE}/admin/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeader(),
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  updateMembership: async (id: string, active: boolean, duration: string = '1year') => {
    const response = await fetch(`${API_BASE}/admin/users/${id}/membership`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ active, duration }),
    });
    return handleResponse(response);
  },
};

// ============================================
// 📊 ADMIN STATS
// ============================================

export const admin = {
  getStats: async () => {
    const response = await fetch(`${API_BASE}/admin/stats`, {
      headers: getAuthHeader(),
    });
    return handleResponse(response);
  },
};
export const authorProfile = {
 get:async()=>handleResponse(await fetch(`${API_BASE}/profile`,{headers:getAuthHeader()})),
 save:async(profile:any)=>handleResponse(await fetch(`${API_BASE}/admin/profile`,{method:'PUT',headers:getAuthHeader(),body:JSON.stringify(profile)})),
};
export const analytics = {
 get: async (days: 7 | 30 | 90) => handleResponse(await fetch(`${API_BASE}/admin/analytics?days=${days}`, { headers: getAuthHeader() })),
};
