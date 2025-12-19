import { IVendorAvailabilityRepository } from "../../repositories/repoInterfaces/IvendorAvailabilityRepo";
import { VendorAvailability } from "../../models/vendorAvailability";
import { IAvailabilitySlot } from "../../models/interfaces/IVendorAvailability";

class DeleteSlotService {
    private vendorAvailabilityRepository: IVendorAvailabilityRepository;

    constructor(vendorAvailabilityRepository: IVendorAvailabilityRepository) {
        this.vendorAvailabilityRepository = vendorAvailabilityRepository;
    }

    async execute(vendorId: string, date: string): Promise<VendorAvailability | null> {
return await this.vendorAvailabilityRepository.deleteSlot(vendorId, date);

       
    }
}

export default DeleteSlotService;
