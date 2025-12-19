import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
// import Vendor from "../../../domain/entities/Vendor";
import Vendor from "../../models/vendor";
class UpdateVendorService {
      vendorRepository:IvendorRepository
    constructor(vendorRepository:IvendorRepository) {
      this.vendorRepository = vendorRepository;
    }
  
    async execute(vendorData: Partial<Vendor>) {
      return await this.vendorRepository.updateVendor(vendorData);
    }
  }
  
  export default  UpdateVendorService;
  