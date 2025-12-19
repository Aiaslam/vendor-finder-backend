// // import mongoose, { Schema, Document } from "mongoose";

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










import mongoose, { Schema, Document } from "mongoose";
import { IVendorAvailability } from "../../models/interfaces/IVendorAvailability";


// ✅ FIX: Extend Document
// export interface IVendorAvailability extends Document {
//   vendorId: Schema.Types.ObjectId;
//   slots: IAvailabilitySlot[];
//   createdAt: Date;
//   updatedAt: Date;
// }

// ✅ FIX: Ensure timestamps & correct Mongoose type
const VendorAvailabilitySchema = new Schema<IVendorAvailability>(
  {
    vendorId: { type: Schema.Types.ObjectId, ref: "Vendor", required: true },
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
  },
  { timestamps: true }
);

export default mongoose.model<IVendorAvailability>("VendorAvailability", VendorAvailabilitySchema);
