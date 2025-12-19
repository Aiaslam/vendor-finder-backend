// import Vendor from '../../../domain/entities/Vendor';
import { IVendor } from '../../models/interfaces/Ivendor';
export interface IAuthService {
  hashPassword(password: string): Promise<string>;
  verifyPassword(password: string, hashedPassword: string): Promise<boolean>;
  login(email:string,password:string): Promise<{ vendor: IVendor; token: string }>
  generateToken(vendor: IVendor): string;
}
