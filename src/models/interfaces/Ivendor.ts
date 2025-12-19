
export interface PriceRange {
    min: number;
    max: number;
  }
  
  export interface Ratings {
    average: number;
    count: number;
  }
  
  export interface Review {
    userId: string;
    userName: string;
    comment: string;
    rating: number;
    createdAt: Date;
  }
  
  export interface IVendorData {
    priceRange: PriceRange;
    ratings: Ratings;
    reviews: Review[];
  }
  

export interface IVendor {
    id: string | null;
    businessName: string;
    vendorName: string;
    email: string;
    phoneNumber: string;
    businessType: string;
    priceRange:PriceRange;
    ratings:Ratings;
    reviews: Review[];
    password: string;
    status: string;
    isProfileComplete: boolean;
    isBlocked: boolean;
    profilePhoto?: string |null;
    description?: string;
    location?: string;
    createdAt: Date;
    updatedAt: Date;
    role: string
}

 