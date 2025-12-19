"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vendor = void 0;
const mongoose_1 = __importStar(require("mongoose"));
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
const vendorSchema = new mongoose_1.Schema({
    businessName: { type: String, required: true }, // Updated from 'name'
    vendorName: { type: String, required: true }, // Added 'vendorName'
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true }, // Added 'phoneNumber'
    businessType: { type: String, required: true }, // Added 'businessType'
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
    status: { type: String, required: true },
    isProfileComplete: { type: Boolean },
    profilePhoto: { type: String },
    description: { type: String },
    isBlocked: { type: Boolean, default: false },
    location: { type: String }, // Updated from 'status'
    createdAt: { type: Date, default: Date.now }, // Added 'createdAt'
    updatedAt: { type: Date, default: Date.now }, // Added 'updatedAt'
    role: { type: String, required: true }, // Added 'role'
});
// Create and export the Vendor model
const Vendor = mongoose_1.default.model('Vendor', vendorSchema);
exports.Vendor = Vendor;
