// import { VendorAvailability } from "../../models/vendorAvailability";

// interface IVendorAvailabilityRepository {
//     getAvailability(vendorId: string): Promise<VendorAvailability | null>;
//   updateAvailability(vendorId: string, slots: { date: string; isAvailable: boolean; eventDetails?: string }[]): Promise<VendorAvailability | null>;
// }

// export default IVendorAvailabilityRepository;



import { IVendorAvailability } from "../../models/interfaces/IVendorAvailability";
import { IAvailabilitySlot } from "../../models/interfaces/IVendorAvailability";

export interface IVendorAvailabilityRepository {
  getByVendorId(vendorId: string): Promise<IVendorAvailability | null>;
  addOrUpdateSlot(vendorId: string, slot: IAvailabilitySlot): Promise<IVendorAvailability>;
  deleteSlot(vendorId: string, date: string): Promise<IVendorAvailability | null>;
}
