import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";

class UpdateVendorBlockService {
  vendorRepository:IvendorRepository
    constructor(vendorRepository:IvendorRepository) {
      this.vendorRepository = vendorRepository;
    }
  
    async execute(vendorId:string) {
      const vendor = await this.vendorRepository.getVendorById(vendorId);
      if (!vendor) {
        throw new Error('Vendor not found');
      }
      vendor.isBlocked=!vendor.isBlocked;
      await this.vendorRepository.updateBlock(vendorId,vendor.isBlocked);
      return vendor;
    }
  }
  
  export default UpdateVendorBlockService;
  