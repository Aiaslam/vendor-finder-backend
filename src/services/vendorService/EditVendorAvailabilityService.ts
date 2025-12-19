import { IVendorAvailabilityRepository } from "../../repositories/repoInterfaces/IvendorAvailabilityRepo";
import { VendorAvailability } from "../../models/vendorAvailability";
import { IAvailabilitySlot } from "../../models/interfaces/IVendorAvailability";

class EditVendorAvailabilityService {
    private vendorAvailabilityRepository: IVendorAvailabilityRepository;

    constructor(vendorAvailabilityRepository: IVendorAvailabilityRepository) {
        this.vendorAvailabilityRepository = vendorAvailabilityRepository;
    }

    async execute(vendorId: string, slot: IAvailabilitySlot): Promise<VendorAvailability | null> {
        const createdSlot =await this.vendorAvailabilityRepository.addOrUpdateSlot(vendorId, slot);
         console.log('this is the availability that rreach at service layer and i am going to send tocontrroller%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% ',createdSlot)
        return createdSlot
    }
}

export default EditVendorAvailabilityService;
