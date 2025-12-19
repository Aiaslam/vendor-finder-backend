import { Types } from "mongoose";
import { IVendorAvailability } from "./interfaces/IVendorAvailability";
// import { IAvailabilitySlot } from "../../DB/schema/VendorAvailability.model";
import { IAvailabilitySlot } from "./interfaces/IVendorAvailability";
export class VendorAvailability implements IVendorAvailability {
  id: string | null;
  vendorId: Types.ObjectId;
  slots:IAvailabilitySlot[];
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string | null = null,
    vendorId: Types.ObjectId,
    slots: IAvailabilitySlot[] , // Default empty slots
    createdAt: Date = new Date(), // Default to current date
    updatedAt: Date = new Date() // Default to current date
  ) {
    this.id = id;
    this.vendorId = vendorId;
    this.slots = slots;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
