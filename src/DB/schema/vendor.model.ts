import mongoose, { Document, Schema } from 'mongoose';
import { IVendor,Ratings,Review,PriceRange } from '../../models/interfaces/Ivendor';


// export interface IVendor extends Document {
//   businessName: string;  // Updated from 'name' to 'businessName'
//   vendorName: string;    // Added 'vendorName' as per previous details
//   email: string;
//   phoneNumber: string;   // Added 'phoneNumber'
//   businessType: string;  // Added 'businessType'
//   password: string;
//   status: string;
//   isProfileComplete: boolean;  
//   profilePhoto?: string | null;
//   description?: string;
//   isBlocked: Boolean;

//   location?:string;   // Updated from 'status' to 'isApproved'
//   createdAt: Date;       // Added 'createdAt'
//   updatedAt: Date;       // Added 'updatedAt'
//   role: string;
// }



const vendorSchema: Schema = new Schema({
  businessName: { type: String, required: true }, // Updated from 'name'
  vendorName: { type: String, required: true },   // Added 'vendorName'
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },   // Added 'phoneNumber'
  businessType: { type: String, required: true },  // Added 'businessType'
  priceRange: {
    type: {
      min: { type: Number, required: true },
      max: { type: Number, required: true }
    },
    required: true
  },
ratings: {
    average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    count: {
        type: Number,
        default: 0,
    },
},
reviews: [
    {
        userId: {
            type: String,
            ref: 'User',
            required: true,
        },
        comment: {
            type: String,
            required: true,
            trim: true,
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
],
  password: { type: String, required: true },
  status:  { type: String, required: true }, 
  isProfileComplete: { type: Boolean },
  profilePhoto: { type: String  },      
  description: { type: String },
  isBlocked: { type: Boolean, default: false },

  location:{ type: String},   // Updated from 'status'
  createdAt: { type: Date, default: Date.now },     // Added 'createdAt'
  updatedAt: { type: Date, default: Date.now },     // Added 'updatedAt'
  role: { type: String, required: true },           // Added 'role'
});

// Create and export the Vendor model
const Vendor = mongoose.model<IVendor>('Vendor', vendorSchema);

export { Vendor };