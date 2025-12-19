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

//   constructor(
//     id: string | null,
//     businessName: string,
//     vendorName: string,
//     email: string,
//     phoneNumber: string,
//     businessType: string,
//     priceRange:PriceRange,
//   ratings:Ratings,
//   reviews: Review[],
//     password: string,
//     status: string,
//     profilePhoto?: string,     
//     description?: string, 
//     location?:string,
//     createdAt: Date = new Date(),
//     updatedAt: Date = new Date(),
//     role: string

//   ) {
//     this.id = id;
//     this.businessName = businessName;
//     this.vendorName = vendorName;
//     this.email = email;
//     this.phoneNumber = phoneNumber;
//     this.businessType = businessType;
//     this.priceRange=priceRange;
//     this.ratings=ratings;
//     this.reviews=reviews;
//     this.password = password;
//     this.role = role;
//     this.status = status;
//     this.isProfileComplete = false;
//     this.isBlocked = isBlocked; 
//     this.profilePhoto = profilePhoto;
//     this.location = location;
//     this.description = description;
//     this.createdAt = createdAt;
//     this.updatedAt = updatedAt;
//   }
// }

// export default Vendor;




import { IVendor, Ratings, Review, PriceRange } from "./interfaces/Ivendor";

class Vendor implements IVendor {
  id: string | null;
  businessName: string;
  vendorName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  priceRange: PriceRange;
  ratings: Ratings;
  reviews: Review[];
  password: string;
  status: string;
  isProfileComplete: boolean;
  profilePhoto?: string;
  description?: string;
  isBlocked: boolean;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
  role: string;

  constructor(
    id: string | null,
    businessName: string,
    vendorName: string,
    email: string,
    phoneNumber: string,
    businessType: string,
    priceRange: PriceRange,
    ratings: Ratings,
    reviews: Review[],
    password: string,
    status: string,
    role: string, // move required param here before optional ones
    isProfileComplete: boolean = false,
    isBlocked: boolean = false,
    
    createdAt: Date = new Date(),
    updatedAt: Date = new Date()
  ) {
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

export default Vendor;




