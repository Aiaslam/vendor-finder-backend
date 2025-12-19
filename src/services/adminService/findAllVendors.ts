
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import AuthService from '../authService/adminAuthService';
export class FindAllVendorsService {
  constructor(private adminRepository: IAdminRepository) {}

  async execute(): Promise<any> {

    const vendors = await this.adminRepository.getAllVendors();
        
if(vendors){
    return vendors
}else{
    return []
}

  }
}
