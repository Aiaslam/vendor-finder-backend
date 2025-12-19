import { Document, Types } from "mongoose";

export interface IAvailabilitySlot {
    date: string;
    isAvailable: boolean;
    eventDetails: {
      title: string;
      venue: string;
      description: string;
    };
  }
export interface IVendorAvailability  {
  id: string | null;
  vendorId: Types.ObjectId;
  slots: IAvailabilitySlot[];
  createdAt: Date;
  updatedAt: Date;
}
