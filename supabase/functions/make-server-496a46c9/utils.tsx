/**
 * Utility functions for the Anubhav Raval author website backend
 */

/**
 * Generate a unique membership code
 * Format: AR-XXXXX-WORD
 * Example: AR-9X72K-DREAM
 */
export function generateMembershipCode(): string {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const words = [
    "DREAM", "STORY", "MAGIC", "QUEST", "LIGHT", "TRUTH", "HEART",
    "SOUL", "BRAVE", "SHINE", "WISDOM", "GRACE", "POWER", "PEACE"
  ];
  
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  const word = words[Math.floor(Math.random() * words.length)];
  
  return `AR-${code}-${word}`;
}

/**
 * Calculate membership expiry date based on duration
 */
export function calculateExpiry(duration: string): Date {
  const now = new Date();
  
  switch (duration) {
    case "30days":
      now.setDate(now.getDate() + 30);
      break;
    case "6months":
      now.setMonth(now.getMonth() + 6);
      break;
    case "1year":
      now.setFullYear(now.getFullYear() + 1);
      break;
    case "lifetime":
      now.setFullYear(now.getFullYear() + 100); // 100 years = lifetime
      break;
    default:
      now.setDate(now.getDate() + 30);
  }
  
  return now;
}

/**
 * Check if membership is still active
 */
export function isMembershipActive(expiryDate: string | null): boolean {
  if (!expiryDate) return false;
  
  const expiry = new Date(expiryDate);
  const now = new Date();
  
  return now < expiry;
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sanitize input to prevent injection attacks
 */
export function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, "");
}
