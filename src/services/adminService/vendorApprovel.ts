import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import AuthService from '../authService/adminAuthService';
import { IMailService } from '../emailService/ImailService';
export class VendorApprovelService {
  constructor(private VendorRepository: IVendorRepository, private Mailservice:IMailService) {}

  async execute(vendorId:string): Promise<boolean> {
    const vendor = await this.VendorRepository.getVendorById(vendorId);
    if (!vendor) {
      throw new Error('Vendor not found');
    }
    
    vendor.status = 'approved';
    await this.VendorRepository.updateVendor( vendor);
     await this.Mailservice.sendApprovalEmail(vendor.email,vendor.vendorName)
    return true;
  }

  }

