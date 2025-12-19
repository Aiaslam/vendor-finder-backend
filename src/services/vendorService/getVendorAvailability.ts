// import IVendorAvailabilityRepository from "../../repositories/repoInterfaces/IVendorAvailabilityRepository";
// import VendorAvailability from "../../models/vendorAvailability";
// import IVendorAvailabilityRepository from "../../repositories/repoInterfaces/IvendorAvailabilityRepo";
import { IVendorAvailabilityRepository } from "../../repositories/repoInterfaces/IvendorAvailabilityRepo";
import { VendorAvailability } from "../../models/vendorAvailability";
class GetVendorAvailabilityService {
    private vendorAvailabilityRepository: IVendorAvailabilityRepository;

    constructor(vendorAvailabilityRepository: IVendorAvailabilityRepository) {
        this.vendorAvailabilityRepository = vendorAvailabilityRepository;
    }

    async execute(vendorId: string): Promise<VendorAvailability | null> {
        // console.log('vendor id from GetVendorAvailabilityService',vendorId)
        return await this.vendorAvailabilityRepository.getByVendorId(vendorId);
    }
}

export default GetVendorAvailabilityService;
