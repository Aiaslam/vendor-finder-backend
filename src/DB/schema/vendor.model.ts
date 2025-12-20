import mongoose, { Document, Schema } from 'mongoose';
import { IVendor,Ratings,PriceRange } from '../../models/interfaces/Ivendor';




interface Review {
    userId: string;
    userName:string;
    comment: string;
    createdAt: Date;
}

const vendorSchema: Schema = new Schema({
  businessName: { type: String, required: true }, 
  vendorName: { type: String, required: true },   
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },  
  businessType: { type: String, required: true },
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
         userName: {
                    type: String,
                    default: 'Anonymous',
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

  location:{ type: String},   
  createdAt: { type: Date, default: Date.now },  
  updatedAt: { type: Date, default: Date.now },    
  role: { type: String, required: true },          
});

// Create and export the Vendor model
const Vendor = mongoose.model<IVendor>('Vendor', vendorSchema);

export { Vendor };