// import AuthService from '../authService/adminAuthService';
// import { IAdmin } from '../../../domain/interfaces/Iadmin';
// import VendorRepository from '../../../domain/repositories/VendorRepository';
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';

import { IMailService } from '../emailService/ImailService';
export class VendorRejectService {
  constructor(private VendorRepository: IVendorRepository, private Mailservice:IMailService) {}

  async execute(vendorId:string): Promise<boolean> {
    const vendor = await this.VendorRepository.getVendorById(vendorId);
    if (!vendor) {
      throw new Error('Vendor not found');
    }
    
    vendor.status = 'rejected';
    await this.VendorRepository.updateVendor( vendor);
     await this.Mailservice.sendRejectionEmail(vendor.email,vendor.vendorName)
    return true;
  }

  }

