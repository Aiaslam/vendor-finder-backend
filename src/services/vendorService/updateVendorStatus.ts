import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";

class UpdateVendorStatusService {
  vendorRepository:IvendorRepository
    constructor(vendorRepository:IvendorRepository) {
      this.vendorRepository = vendorRepository;
    }
  
    async execute(vendorId:string, status:string) {
      const vendor = await this.vendorRepository.getVendorById(vendorId);
      if (!vendor) {
        throw new Error('Vendor not found');
      }
      vendor.status = status;
      await this.vendorRepository.updateVendorStatus(vendorId, status);
      return vendor;
    }
  }
  
  export default UpdateVendorStatusService;
  