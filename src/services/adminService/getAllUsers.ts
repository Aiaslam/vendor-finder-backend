
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import AuthService from '../authService/adminAuthService';
export class FindAllUsersService {
  constructor(private adminRepository: IAdminRepository) {}

  async execute(): Promise<any> {

    const users = await this.adminRepository.getAllUsers();
        
if(users){
    return users
}else{
    return []
}

  }
}
