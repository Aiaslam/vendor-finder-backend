import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
// import Vendor from "../../../domain/entities/Vendor";
import Vendor from "../../models/vendor";
class EditVendorService {
      vendorRepository:IvendorRepository
    constructor(vendorRepository:IvendorRepository) {
      this.vendorRepository = vendorRepository;
    }
  
    async execute(vendorId:string,vendorData: Partial<Vendor>) {
      return await this.vendorRepository.editVendor(vendorId,vendorData);
    }
  }
  
  export default  EditVendorService;
  