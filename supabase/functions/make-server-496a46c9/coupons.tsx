/**
 * Advanced Coupon System
 */

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchaseAmount?: number;
  maxDiscountAmount?: number;
  usageLimit?: number; // Total times it can be used
  usageCount: number;
  perUserLimit?: number; // Times each user can use it
  validFrom: string;
  validUntil: string;
  active: boolean;
  applicableCategories?: string[]; // If empty, applies to all
  applicableProducts?: string[]; // If empty, applies to all
  firstTimeUserOnly?: boolean;
  createdAt: string;
  createdBy: string;
}

export interface CouponUsage {
  id: string;
  couponId: string;
  couponCode: string;
  userId: string;
  orderId: string;
  discountAmount: number;
  usedAt: string;
}

/**
 * Validate coupon
 */
export function validateCoupon(
  coupon: Coupon,
  userId: string,
  cartTotal: number,
  userCouponUsages: CouponUsage[],
  isFirstTimeUser: boolean
): { valid: boolean; error?: string } {
  // Check if active
  if (!coupon.active) {
    return { valid: false, error: 'This coupon is not active' };
  }
  
  // Check date validity
  const now = new Date();
  const validFrom = new Date(coupon.validFrom);
  const validUntil = new Date(coupon.validUntil);
  
  if (now < validFrom) {
    return { valid: false, error: 'This coupon is not yet valid' };
  }
  
  if (now > validUntil) {
    return { valid: false, error: 'This coupon has expired' };
  }
  
  // Check usage limit
  if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
    return { valid: false, error: 'This coupon has reached its usage limit' };
  }
  
  // Check per-user limit
  if (coupon.perUserLimit) {
    const userUsageCount = userCouponUsages.filter(
      usage => usage.couponId === coupon.id
    ).length;
    
    if (userUsageCount >= coupon.perUserLimit) {
      return { valid: false, error: 'You have already used this coupon the maximum number of times' };
    }
  }
  
  // Check minimum purchase amount
  if (coupon.minPurchaseAmount && cartTotal < coupon.minPurchaseAmount) {
    return { 
      valid: false, 
      error: `Minimum purchase of ₹${coupon.minPurchaseAmount} required` 
    };
  }
  
  // Check first-time user only
  if (coupon.firstTimeUserOnly && !isFirstTimeUser) {
    return { valid: false, error: 'This coupon is only valid for first-time users' };
  }
  
  return { valid: true };
}

/**
 * Calculate coupon discount
 */
export function calculateCouponDiscount(
  coupon: Coupon,
  cartTotal: number
): number {
  if (coupon.discountType === 'fixed') {
    return Math.min(coupon.discountValue, cartTotal);
  } else {
    // Percentage discount
    let discount = (cartTotal * coupon.discountValue) / 100;
    
    // Apply max discount cap if specified
    if (coupon.maxDiscountAmount) {
      discount = Math.min(discount, coupon.maxDiscountAmount);
    }
    
    return discount;
  }
}

/**
 * Generate random coupon code
 */
export function generateCouponCode(prefix: string = 'AR'): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = prefix + '-';
  
  for (let i = 0; i < 8; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  return code;
}

/**
 * Check if product/category is applicable for coupon
 */
export function isCouponApplicableToCart(
  coupon: Coupon,
  cartItems: { productId: string; category: string }[]
): boolean {
  // If no restrictions, applies to all
  if (
    (!coupon.applicableCategories || coupon.applicableCategories.length === 0) &&
    (!coupon.applicableProducts || coupon.applicableProducts.length === 0)
  ) {
    return true;
  }
  
  // Check if any cart item matches the restrictions
  for (const item of cartItems) {
    if (coupon.applicableProducts && coupon.applicableProducts.includes(item.productId)) {
      return true;
    }
    
    if (coupon.applicableCategories && coupon.applicableCategories.includes(item.category)) {
      return true;
    }
  }
  
  return false;
}

/**
 * Predefined welcome coupons
 */
export function createWelcomeCoupon(userId: string): Coupon {
  const now = new Date();
  const validUntil = new Date();
  validUntil.setDate(validUntil.getDate() + 30);
  
  return {
    id: `welcome-${userId}`,
    code: generateCouponCode('WELCOME'),
    description: 'Welcome! Get 20% off on your first purchase',
    discountType: 'percentage',
    discountValue: 20,
    minPurchaseAmount: 500,
    maxDiscountAmount: 500,
    usageLimit: 1,
    usageCount: 0,
    perUserLimit: 1,
    validFrom: now.toISOString(),
    validUntil: validUntil.toISOString(),
    active: true,
    firstTimeUserOnly: true,
    createdAt: now.toISOString(),
    createdBy: 'system'
  };
}
