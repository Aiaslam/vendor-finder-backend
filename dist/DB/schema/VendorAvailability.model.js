"use strict";
// // import mongoose, { Schema, Document } from "mongoose";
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
// // export interface IVendorAvailability {
// //     vendorId: string;
// //     slots: {
// //         date: string; // YYYY-MM-DD
// //         isAvailable: boolean;
// //         eventDetails?: string;
// //     }[];
// // }
// // const VendorAvailabilitySchema: Schema = new Schema({
// //     vendorId: { type: String, required: true, unique: true },
// //     slots: [
// //         {
// //             date: { type: String, required: true },
// //             isAvailable: { type: Boolean, default: false },
// //             eventDetails: { type: String, default: null },
// //         },
// //     ],
// // });
// // const  VendorAvailability=mongoose.model<IVendorAvailability>("VendorAvailability", VendorAvailabilitySchema);
// // // const Vendor = mongoose.model<IVendor>('Vendor', vendorSchema);
// // export { VendorAvailability };
// import mongoose, { Schema, Document } from "mongoose";
// export interface IAvailabilitySlot {
//   date: string;
//   isAvailable: boolean;
//   eventDetails: {
//     title: string;
//     venue: string;
//     description: string;
//   };
// }
// export interface IVendorAvailability {
//   vendorId: string;
//   slots: IAvailabilitySlot[];
//   createdAt: Date;
//   updatedAt: Date;
// }
// const VendorAvailabilitySchema = new Schema<IVendorAvailability>({
//   vendorId: { type: String, ref: "Vendor", required: true },
//   slots: [
//     {
//       date: { type: String, required: true },
//       isAvailable: { type: Boolean, default: true },
//       eventDetails: {
//         title: { type: String, required: true },
//         venue: { type: String, required: true },
//         description: { type: String, required: true }
//       }
//     }
//   ]
// }, { timestamps: true });
// export default mongoose.model<IVendorAvailability>("VendorAvailability", VendorAvailabilitySchema);
const mongoose_1 = __importStar(require("mongoose"));
// ✅ FIX: Extend Document
// export interface IVendorAvailability extends Document {
//   vendorId: Schema.Types.ObjectId;
//   slots: IAvailabilitySlot[];
//   createdAt: Date;
//   updatedAt: Date;
// }
// ✅ FIX: Ensure timestamps & correct Mongoose type
const VendorAvailabilitySchema = new mongoose_1.Schema({
    vendorId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Vendor", required: true },
    slots: [
        {
            date: { type: String, required: true },
            isAvailable: { type: Boolean, default: true },
            eventDetails: {
                title: { type: String, required: true },
                venue: { type: String, required: true },
                description: { type: String, required: true }
            }
        }
    ]
}, { timestamps: true });
exports.default = mongoose_1.default.model("VendorAvailability", VendorAvailabilitySchema);
