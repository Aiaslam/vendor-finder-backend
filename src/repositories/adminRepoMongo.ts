// import { IAdmin } from '../../../domain/interfaces/Iadmin';
import { IAdmin } from '../models/interfaces/Iadmin';
// import AdminModel from '../models/adminModel';
import AdminModel from '../DB/schema/admin.model';
import { IAdminRepository } from './repoInterfaces/IadminRepository';
// import { AdminRepository } from '../../../domain/repositories/AdminRepository';
import { Vendor } from "../DB/schema/vendor.model";

import User from '../DB/schema/user.model';
export class AdminRepoMongo implements IAdminRepository {
  
  // Find admin by ID
  async getAdminById(id: string): Promise<IAdmin | null> {
    try {
      const admin = await AdminModel.findById(id).exec();
      return admin ? (admin.toObject() as IAdmin) : null;
    } catch (error) {
      console.error('Error fetching admin by ID:', error);
      throw error;
    }
  }

  // Find admin by email
  async getAdminByEmail(email: string): Promise<IAdmin | null> {
    try {
      const admin = await AdminModel.findOne({ email }).exec();
      return admin ? (admin.toObject() as IAdmin) : null;
    } catch (error) {
      console.error('Error fetching admin by email:', error);
      throw error;
    }
  }

  // Create new admin
  async createAdmin(admin: IAdmin): Promise<void> {
    try {
      const newAdmin = new AdminModel(admin);
      await newAdmin.save();
    } catch (error) {
      console.error('Error creating new admin:', error);
      throw error;
    }
  }
  async getAllUsers(): Promise<any | null> {
    try {
      const user = await User.find().exec();
      return user ;
    } catch (error) {
      console.error('Error fetching admin by ID:', error);
      throw error;
    }
  }
  async getAllVendors(): Promise<any | null> {
    try {
      const vendor = await Vendor.find().exec();
      return vendor ;
    } catch (error) {
      console.error('Error fetching admin by ID:', error);
      throw error;
    }
  }
}
