// import Vendor from "../../../domain/entities/Vendor";

import { IVendor } from "../../models/interfaces/Ivendor";
import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
class GetVendorByIdService {
      vendorRepository :  IvendorRepository
    constructor(vendorRepository:IvendorRepository) {
      this.vendorRepository = vendorRepository;
    }
  
    async execute(id:string):Promise<IVendor | null> {
      return await this.vendorRepository.getVendorById(id);
    }
  }
  
  export default GetVendorByIdService;
  