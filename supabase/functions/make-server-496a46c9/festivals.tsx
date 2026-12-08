/**
 * Festival and Seasonal Offers System
 */

export interface Festival {
  id: string;
  name: string;
  description: string;
  discountPercentage: number;
  startDate: string;
  endDate: string;
  active: boolean;
  applicableCategories?: string[]; // If empty, applies to all
  minPurchaseAmount?: number;
  createdAt: string;
}

/**
 * Predefined festivals with auto-activation dates
 */
export const INDIAN_FESTIVALS = [
  {
    name: 'Diwali Sale',
    description: 'Festival of Lights - Special discount on all products!',
    discountPercentage: 30,
    monthDay: '11-01', // November (approximate)
    duration: 7, // days
    categories: []
  },
  {
    name: 'Holi Celebration',
    description: 'Colors of Joy - Vibrant offers!',
    discountPercentage: 25,
    monthDay: '03-15', // March (approximate)
    duration: 5,
    categories: []
  },
  {
    name: 'Independence Day',
    description: 'Celebrate Freedom with Freedom from High Prices!',
    discountPercentage: 15,
    monthDay: '08-15',
    duration: 3,
    categories: []
  },
  {
    name: 'Republic Day',
    description: 'National Pride Sale',
    discountPercentage: 26,
    monthDay: '01-26',
    duration: 3,
    categories: []
  },
  {
    name: 'Raksha Bandhan',
    description: 'Bond of Love - Special gift prices!',
    discountPercentage: 20,
    monthDay: '08-20', // August (approximate)
    duration: 5,
    categories: []
  },
  {
    name: 'New Year Sale',
    description: 'Start the year with amazing deals!',
    discountPercentage: 35,
    monthDay: '01-01',
    duration: 7,
    categories: []
  },
  {
    name: 'Christmas Special',
    description: 'Festive season offers!',
    discountPercentage: 25,
    monthDay: '12-25',
    duration: 5,
    categories: []
  },
];

/**
 * Check if there's an active festival today
 */
export function getActiveFestival(festivals: Festival[]): Festival | null {
  const today = new Date();
  
  for (const festival of festivals) {
    if (!festival.active) continue;
    
    const startDate = new Date(festival.startDate);
    const endDate = new Date(festival.endDate);
    
    if (today >= startDate && today <= endDate) {
      return festival;
    }
  }
  
  return null;
}

/**
 * Check if auto-festival should be active based on current date
 */
export function getAutoActiveFestival(): { name: string; discountPercentage: number } | null {
  const today = new Date();
  const month = today.getMonth() + 1; // 1-12
  const day = today.getDate();
  const currentMonthDay = `${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  
  for (const festival of INDIAN_FESTIVALS) {
    const festivalDate = new Date(today.getFullYear(), parseInt(festival.monthDay.split('-')[0]) - 1, parseInt(festival.monthDay.split('-')[1]));
    const endDate = new Date(festivalDate);
    endDate.setDate(endDate.getDate() + festival.duration);
    
    if (today >= festivalDate && today <= endDate) {
      return {
        name: festival.name,
        discountPercentage: festival.discountPercentage
      };
    }
  }
  
  return null;
}

/**
 * Calculate discount for a purchase
 */
export function calculateFestivalDiscount(
  amount: number,
  festival: Festival | null
): { discountAmount: number; discountPercentage: number; finalAmount: number } {
  if (!festival || !festival.active) {
    return {
      discountAmount: 0,
      discountPercentage: 0,
      finalAmount: amount
    };
  }
  
  // Check minimum purchase amount
  if (festival.minPurchaseAmount && amount < festival.minPurchaseAmount) {
    return {
      discountAmount: 0,
      discountPercentage: 0,
      finalAmount: amount
    };
  }
  
  const discountAmount = (amount * festival.discountPercentage) / 100;
  const finalAmount = amount - discountAmount;
  
  return {
    discountAmount,
    discountPercentage: festival.discountPercentage,
    finalAmount
  };
}

/**
 * Get upcoming festivals (next 90 days)
 */
export function getUpcomingFestivals(festivals: Festival[]): Festival[] {
  const today = new Date();
  const ninetyDaysLater = new Date();
  ninetyDaysLater.setDate(ninetyDaysLater.getDate() + 90);
  
  return festivals.filter(festival => {
    const startDate = new Date(festival.startDate);
    return startDate >= today && startDate <= ninetyDaysLater;
  }).sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
}
