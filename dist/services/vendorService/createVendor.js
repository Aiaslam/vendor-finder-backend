"use strict";
// import { IVendor } from "../../models/interfaces/Ivendor";
// import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
// import Vendor from "../../models/vendor";
// class CreateVendorService {
//     vendorRepository:IvendorRepository
//     constructor(vendorRepository:IvendorRepository) {
//       this.vendorRepository = vendorRepository;//isProfileComplete
//     }
//     async execute(vendorData:IVendor): Promise<IVendor | null> {
//       const vendor = new Vendor(
//         vendorData.id,
//         vendorData.businessName,
//         vendorData.vendorName,
//         vendorData.email,
//         vendorData.phoneNumber,
//         vendorData.businessType,
//         vendorData.password,
//         vendorData.role,
//         vendorData.status,
//         vendorData.profilePhoto,
//         vendorData.description,
//         vendorData.location,
//         vendorData.createdAt,
//         vendorData.updatedAt 
//       );  
//           return await this.vendorRepository.createVendor(vendor);
//     }
//   }
//   export default CreateVendorService;
