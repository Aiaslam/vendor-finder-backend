"use strict";
// import { IVendor,Ratings,Review,PriceRange} from "./interfaces/Ivendor";
// class Vendor implements IVendor {
//   id: string | null;
//   businessName: string;
//   vendorName: string;
//   email: string;
//   phoneNumber: string;
//   businessType: string;
//   priceRange:PriceRange;
//   ratings:Ratings;
//   reviews: Review[];
//   password: string;
//   status: string;
//   isProfileComplete: boolean;  
//   isBlocked: boolean; // Added isBlocked field
//   profilePhoto?: string;      
//   description?: string;
//   location?:string;
//   createdAt: Date;
//   updatedAt: Date;
//   role: string;
Object.defineProperty(exports, "__esModule", { value: true });
class Vendor {
    constructor(id, businessName, vendorName, email, phoneNumber, businessType, priceRange, ratings, reviews, password, status, role, // move required param here before optional ones
    isProfileComplete = false, isBlocked = false, createdAt = new Date(), updatedAt = new Date()) {
        this.id = id;
        this.businessName = businessName;
        this.vendorName = vendorName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.businessType = businessType;
        this.priceRange = priceRange;
        this.ratings = ratings;
        this.reviews = reviews;
        this.password = password;
        this.status = status;
        this.role = role;
        this.isProfileComplete = isProfileComplete;
        this.isBlocked = isBlocked;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}
exports.default = Vendor;
