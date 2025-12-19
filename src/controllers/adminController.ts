










import { Request, Response } from 'express';
import { AdminLoginService } from '../services/adminService/adminLogin';
import { FindAllVendorsService } from '../services/adminService/findAllVendors';
import { FindVendorforApproveService } from '../services/adminService/findVendorForApprove';
import { VendorApprovelService } from '../services/adminService/vendorApprovel';
import { VendorRejectService } from '../services/adminService/vendorReject';
import UpdateVendorBlockService from '../services/adminService/vendorBlock';
import UpdateUserBlockService from '../services/adminService/userBlock';
import { FindAllUsersService } from '../services/adminService/getAllUsers';
// import { IMailService } from '../services/emailService/IMailService';
// import { IMailService } from '../services/emailService/IMailService';
 import { IMailService } from '../services/emailService/ImailService';

export class AdminController {
  private adminLoginService: AdminLoginService;
  private findAllVendorsService: FindAllVendorsService;
  private findVendorForApproveService: FindVendorforApproveService;
  private vendorApprovelService: VendorApprovelService;
  private vendorRejectService: VendorRejectService;
  private updateVendorBlockService: UpdateVendorBlockService;
  private updateUserBlockService: UpdateUserBlockService;
  private findAllUsersService: FindAllUsersService;
  private mailService: IMailService;

  constructor(
    adminLoginService: AdminLoginService,
    findAllVendorsService: FindAllVendorsService,
    findVendorForApproveService: FindVendorforApproveService,
    vendorApprovelService: VendorApprovelService,
    vendorRejectService: VendorRejectService,
    updateVendorBlockService: UpdateVendorBlockService,
    updateUserBlockService: UpdateUserBlockService,
    findAllUsersService: FindAllUsersService,
    mailService: IMailService
  ) {
    this.adminLoginService = adminLoginService;
    this.findAllVendorsService = findAllVendorsService;
    this.findVendorForApproveService = findVendorForApproveService;
    this.vendorApprovelService = vendorApprovelService;
    this.vendorRejectService = vendorRejectService;
    this.updateVendorBlockService = updateVendorBlockService;
    this.updateUserBlockService = updateUserBlockService;
    this.findAllUsersService = findAllUsersService;
    this.mailService = mailService;
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      console.log('email, password from admin side!!!!!!!!!!!!!!!!!!!!!!!!!@@@@@@@@@@@@@#####################@@@@@@@@@@@@@@###########################@@@@@@@@@@@@@@################!!', email, password)
      const result = await this.adminLoginService.execute(email, password);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async getVendorsAwaitingApproval(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.findVendorForApproveService.execute();
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async approveVendor(req: Request, res: Response): Promise<void> {
    try {
      const { vendorId } = req.params;
      const result = await this.vendorApprovelService.execute(vendorId);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async rejectVendor(req: Request, res: Response): Promise<void> {
    try {
      const { vendorId } = req.params;
      const result = await this.vendorRejectService.execute(vendorId);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async vendorBlock(req: Request, res: Response): Promise<void> {
    try {
      const { vendorId } = req.params;
      const result = await this.updateVendorBlockService.execute(vendorId);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async userBlock(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const result = await this.updateUserBlockService.execute(userId);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async getAllVendors(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.findAllVendorsService.execute();
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }

  async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.findAllUsersService.execute();
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : 'Unknown error occurred' });
    }
  }
}
