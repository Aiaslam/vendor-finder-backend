// import {VendorAvailability,IVendorAvailability} from "../DB/schema/VendorAvailability.model";

// export default class VendorAvailabilityRepository {
//     async getAvailability(vendorId: string): Promise<IVendorAvailability | null> {

//         return VendorAvailability.findOne({ vendorId });
//     }

//     async updateAvailability(vendorId: string, slots: any): Promise<IVendorAvailability | null> {
//         console.log(`data availability from repository layer${vendorId }`)
//         console.log(`data availability from repository layer${slots }`)
//         // const{date,isAvailable,eventDetails}
//         console.log(slots[0].date,slots[0].isAvailable,slots[0].eventDetails)
      
//      const createdSlots= new VendorAvailability( { vendorId },
//          {slots} )
     
//      console.log('this is the created slot  on the updateAvailability repository and sending before saving',createdSlots)

//      const createdone=await createdSlots.save()
//         console.log('this is the created slot  on the updateAvailability repository and sending after saving ',createdone)
//      return  createdSlots;

//         // return VendorAvailability.findOneAndUpdate(
//         //     { vendorId },
//         //     { slots },
//         //     { new: true, upsert: true }
//         // );
//     }
// }





import { IVendorAvailability } from "../models/interfaces/IVendorAvailability";
import  VendorAvailability  from  "../DB/schema/VendorAvailability.model";
import { IAvailabilitySlot } from "../models/interfaces/IVendorAvailability";
import { IVendorAvailabilityRepository } from "./repoInterfaces/IvendorAvailabilityRepo";







export default class VendorAvailabilityRepository implements IVendorAvailabilityRepository {
  async getByVendorId(vendorId: string): Promise<IVendorAvailability | null> {
    try {
      return await VendorAvailability.findOne({ vendorId });
    } catch (error) {
      console.error('Error getting vendor availability:', error);
      throw error instanceof Error ? error : new Error('Error getting vendor availability');
    }
  }

  async addOrUpdateSlot(vendorId: string, slot: IAvailabilitySlot): Promise<IVendorAvailability> {
    try {
      let availability = await VendorAvailability.findOne({ vendorId });

      if (!availability) {
        availability = new VendorAvailability({ vendorId, slots: [slot] });
      } else {
        const existingSlotIndex = availability.slots.findIndex(s => s.date === slot.date);
        if (existingSlotIndex !== -1) {
          availability.slots[existingSlotIndex] = slot; // Update existing slot
        } else {
          availability.slots.push(slot); // Add new slot
        }
      }

      return await availability.save();
    } catch (error) {
      console.error('Error adding or updating slot:', error);
      throw error instanceof Error ? error : new Error('Error adding or updating slot');
    }
  }

  async deleteSlot(vendorId: string, date: string): Promise<IVendorAvailability | null> {
    try {
      const availability = await VendorAvailability.findOne({ vendorId });
      if (!availability) return null;

      availability.slots = availability.slots.filter(s => s.date !== date);
      return await availability.save();
    } catch (error) {
      console.error('Error deleting slot:', error);
      throw error instanceof Error ? error : new Error('Error deleting slot');
    }
  }
}

