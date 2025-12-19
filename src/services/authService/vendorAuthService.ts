import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
// import { IAuthService } from './IvendorAuth';
import { IAuthService } from './IvendorAuth';
import { IVendor } from '../../models/interfaces/Ivendor';
import IvendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import dotenv from 'dotenv';
 interface VendorData{
  id: string | null ;
  name:string;
  email:string;
  category:string;
  password:string;
  role: string | null;
}

class VendorAuthService implements IAuthService {
  private vendorRepository: IvendorRepository;

  constructor(vendorRepository: IvendorRepository) {
    this.vendorRepository = vendorRepository;

  }
  
  async hashPassword(password:string) {
    return await bcrypt.hash(password, 10);
  }

  async verifyPassword(password:string, hashedPassword:string) {
    return await bcrypt.compare(password, hashedPassword);
  }
  async login(email:string,password:string): Promise<{ vendor: IVendor; token: string }>{
    const vendor= await this.vendorRepository.getVendorByEmail(email);
    if (!vendor) {
      console.log('email not found @@@@')
      throw new Error('User not found');
    }

    const isPasswordValid = await bcrypt.compare(password, vendor.password);
    if (!isPasswordValid) {
      console.log('wrong password inside auth service');
      throw new Error('Invalid password');
    }

    const token = jwt.sign({ id: vendor.id, role: vendor.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    console.log(vendor, token, 'user, token ');
    return { vendor, token };
  }
  
  generateToken(vendor:IVendor) {
    return jwt.sign({ id: vendor.id, role: vendor.role }, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });
  }
}

export default VendorAuthService;
