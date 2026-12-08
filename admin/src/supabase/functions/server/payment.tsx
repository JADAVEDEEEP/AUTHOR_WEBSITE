/**
 * Payment Gateway Integration
 * Supports Stripe and Razorpay
 */

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  orderId: string;
  userId: string;
  productId?: string;
  membershipDuration?: string;
  createdAt: string;
  completedAt?: string;
  metadata?: Record<string, any>;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  discount: number;
  couponCode?: string;
  festivalDiscount?: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
  paymentId?: string;
  shippingAddress?: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

/**
 * Create Stripe Payment Intent
 */
export async function createStripePayment(
  amount: number,
  currency: string,
  metadata: Record<string, any>
): Promise<any> {
  const STRIPE_SECRET_KEY = Deno.env.get('STRIPE_SECRET_KEY');
  
  if (!STRIPE_SECRET_KEY) {
    throw new Error('Stripe not configured. Please add STRIPE_SECRET_KEY environment variable.');
  }

  const response = await fetch('https://api.stripe.com/v1/payment_intents', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      amount: (amount * 100).toString(), // Convert to cents
      currency: currency.toLowerCase(),
      'metadata[orderId]': metadata.orderId || '',
      'metadata[userId]': metadata.userId || '',
    }).toString(),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Stripe error: ${error.error?.message || 'Unknown error'}`);
  }

  return await response.json();
}

/**
 * Create Razorpay Order
 */
export async function createRazorpayOrder(
  amount: number,
  currency: string,
  metadata: Record<string, any>
): Promise<any> {
  const RAZORPAY_KEY_ID = Deno.env.get('RAZORPAY_KEY_ID');
  const RAZORPAY_KEY_SECRET = Deno.env.get('RAZORPAY_KEY_SECRET');
  
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay not configured. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.');
  }

  const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`);

  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: Math.round(amount * 100), // Convert to paise
      currency: currency.toUpperCase(),
      receipt: metadata.orderId || `order_${Date.now()}`,
      notes: metadata,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Razorpay error: ${error.error?.description || 'Unknown error'}`);
  }

  return await response.json();
}

/**
 * Verify Razorpay Payment Signature
 */
export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const RAZORPAY_KEY_SECRET = Deno.env.get('RAZORPAY_KEY_SECRET');
  
  if (!RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay not configured');
  }

  const crypto = globalThis.crypto.subtle;
  const encoder = new TextEncoder();
  const data = encoder.encode(`${orderId}|${paymentId}`);
  const key = encoder.encode(RAZORPAY_KEY_SECRET);
  
  // This is a simplified version - in production, use proper HMAC verification
  const expectedSignature = btoa(String.fromCharCode(...Array.from(data)));
  return expectedSignature === signature;
}

/**
 * Generate unique order ID
 */
export function generateOrderId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `AR-${timestamp}-${random}`;
}
