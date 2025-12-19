import { Admin } from '../../models/admin';
export interface IAdminRepository {
  getAdminById(id: string): Promise<Admin | null>;
  getAdminByEmail(email: string): Promise<Admin | null>;
  createAdmin(admin: Admin): Promise<void>;
  getAllUsers(): Promise<any | null> 
  getAllVendors(): Promise<any | null> 

}
