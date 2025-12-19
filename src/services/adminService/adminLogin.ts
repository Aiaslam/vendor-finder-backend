
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import AuthService from '../authService/adminAuthService';
import { IAdmin } from '../../models/interfaces/Iadmin';
export class AdminLoginService {
  constructor(private adminRepository: IAdminRepository, private authService: AuthService) {}

  async execute(email: string, password: string): Promise<{ admin: IAdmin; token: string }> {
    const admin = await this.adminRepository.getAdminByEmail(email);
    console.log('this issssssssss adin details',admin)
    if (!admin || admin.role !== 'admin') {
          console.log('inside !admin || admin.role !== and gonna trough errordddddddddddddd ',)

      throw new Error('Invalid credentials'); 
    }

    const isPassword = await this.authService.comparePassword(password, admin.password);
    console.log('is this password22222222222222222222222222222222222111111111111111111',password!=admin.password)
    if (password!=admin.password) {
      throw new Error('Invalid credentials');
    }

    return {
      admin,
      token: this.authService.generateToken(admin),
    };
  }
}
