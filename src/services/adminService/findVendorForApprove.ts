
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import AuthService from '../authService/adminAuthService';
export class FindVendorforApproveService {
  constructor(private vendorRepository: IVendorRepository) {}

  async execute(): Promise<any> {

    const vendors = await this.vendorRepository.getVendorsAwaitingApproval();
        
if(vendors){
    return vendors
}else{
    return []
}

  }
}
