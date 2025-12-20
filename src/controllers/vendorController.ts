import { Request, Response } from 'express';
import SendOtp from '../services/vendorService/sendOtp';
// import SendOtp from '../../application/useCases/vendor/sendOtp';
import VerifyOtp from '../services/vendorService/verifyOtp';
// import VerifyOtp from '../../application/useCases/vendor/verifyOtp';
import LoginVendor from '../services/vendorService/loginVendor';
// import LoginVendor from '../../application/useCases/vendor/LoginVendor';
import UpdateVendor from '../services/vendorService/updateVendor';
import UpdateVendorService from '../services/vendorService/updateVendor';
import EditVendor from '../services/vendorService/editVendor';
// import UpdateVendor from '../../application/useCases/vendor/UpdateVendor';
import GetVendorById from '../services/vendorService/getVendorById';
// import GetVendorById from '../../application/useCases/vendor/getVendorById';
import IVendorRepository from '../repositories/repoInterfaces/IvendorRepository';
// import IVendorRepository from '../../domain/interfaces/IVendorRepository';
// import IOtpService from '../../application/interfaces/emailService/IotpService';
import OtpService from '../services/emailService/otpService';
// import OtpService from '../../application/interfaces/emailService/Otpservice';
// import { IAuthService } from '../../application/interfaces/AuthService/IvendorAuth';
import { IAuthService } from '../services/authService/IvendorAuth';
// import { IVendor } from '../../domain/interfaces/Ivendor';
// import UpdateVendorStatus from '../../application/useCases/vendor/updateVendorStatus';
import UpdateVendorStatus from '../services/vendorService/updateVendorStatus';
import GetVendorAvailabilityService from "../services/vendorService/getVendorAvailability";
import EditVendorAvailabilityService from "../services/vendorService/EditVendorAvailabilityService";
// import { CustomFile } from '../core/utils/interfaces/customFile';
// import { CustomFile } from '../../utils/Interfaces/customFile';
// import { CompleteProfile } from '../services/vendorService/completeProfile';
import { CompleteProfileService } from '../services/vendorService/completeProfile';
import DeleteSlotService from '../services/vendorService/deleteSlot';
// import { CompleteProfile } from '../../application/useCases/vendor/completeProfile';
import { CustomRequest } from '../core/shared/types/vendor/vendor';
// import { CustomRequest } from '../../shared/types/vendor/vendor';
import { CustomFile } from '../core/utils/interfaces/customFile';
import AddReviewToVendor from '../services/vendorService/addReview';
// class VendorController {


class VendorController {
  private sendOtpService: SendOtp;
  private verifyOtpService: VerifyOtp;
  private loginVendorService: LoginVendor;
  private updateVendorService: UpdateVendorService;
  private editVendorService: EditVendor;
  private getVendorByIdService: GetVendorById;
  private updateVendorStatusService: UpdateVendorStatus;
  private completeProfileService: CompleteProfileService;
  private otpService: OtpService;
  private authService: IAuthService;
  private getVendorAvailabilityService:GetVendorAvailabilityService;
  private editVendorAvailabilityService:EditVendorAvailabilityService;
  private deleteSlotService:DeleteSlotService;
   private addReviewToVendor: AddReviewToVendor;

  constructor(
    sendOtpService: SendOtp,
    verifyOtpService: VerifyOtp,
    loginVendorService: LoginVendor,
    updateVendorService: UpdateVendorService,
    editVendorService: EditVendor,
    getVendorByIdService: GetVendorById,
    updateVendorStatusService: UpdateVendorStatus,
    completeProfileService: CompleteProfileService,
    otpService: OtpService,
    authService: IAuthService,
    getVendorAvailabilityService:GetVendorAvailabilityService,
    editVendorAvailabilityService:EditVendorAvailabilityService,
    deleteSlotService:DeleteSlotService,
     addReviewToVendor: AddReviewToVendor


  ) {
    this.sendOtpService = sendOtpService;
    this.verifyOtpService = verifyOtpService;
    this.loginVendorService = loginVendorService;
    this.updateVendorService = updateVendorService;
    this.editVendorService = editVendorService;
    this.getVendorByIdService = getVendorByIdService;
    this.updateVendorStatusService = updateVendorStatusService;
    this.completeProfileService = completeProfileService;
    this.otpService = otpService;
    this.authService = authService;
    this.getVendorAvailabilityService=getVendorAvailabilityService;
    this.editVendorAvailabilityService=editVendorAvailabilityService,
    this.deleteSlotService=deleteSlotService
       this.addReviewToVendor= addReviewToVendor;


  }

  async sendOtp(req: Request, res: Response): Promise<void> {
    try {
      const otp = await this.sendOtpService.execute(req.body.email);
      res.status(200).json({ otp });
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async verifyOtp(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.verifyOtpService.execute(req.body.userData, req.body.otp);
      res.status(200).json(result);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.loginVendorService.execute(req.body.email, req.body.password);
      res.status(200).json(result);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async update(req: CustomRequest, res: Response): Promise<void> {
    try {
      if (!req.vendor) {
        res.status(401).json({ error: 'Vendor not authenticated' });
        return;
      }

      const vendorPayload = { ...req.body, id: req.vendor.id }; // Force updates to use the authenticated vendor id to maintain boundary.
      const vendor = await this.updateVendorService.execute(vendorPayload);
      res.status(200).json(vendor);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async getVendorById(req: Request, res: Response): Promise<void> {
    try {
      const vendor = await this.getVendorByIdService.execute(req.params.id);
      res.status(200).json(vendor);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async updateVendorStatus(vendorId: string, status: string): Promise<any> {
    try {
      const vendor = await this.updateVendorStatusService.execute(vendorId, status);
      return vendor;
    } catch (error) {
      console.error('Vendor status update error:', error);
      throw new Error(error instanceof Error ? error.message : 'Unknown error occurred');
    }
  }

  async completeProfile(req: CustomRequest, res: Response): Promise<any> {
    try {
      if (!req.vendor || !req.vendor.id) {
        return res.status(400).json({ error: 'Vendor ID is missing or unauthorized' });
      }
      const vendorId = req.vendor.id;
      const profilePhotoUrl = req.file ? (req.file as CustomFile).location || null : null;
      const vendorProfileData = {
        id: vendorId,
        description: req.body.description,
        location: req.body.location,
        profilePhoto: profilePhotoUrl,
        isProfileComplete: true,
      };
      const updatedVendor = await this.completeProfileService.exicute(vendorProfileData);
      res.json({ message: 'Profile updated successfully', vendor: updatedVendor });
    } catch (error) {
      console.error('Error updating vendor profile:', error);
      res.status(500).json({ error: 'Error updating profile' });
    }
  }

  async invalidateOtp(req: Request, res: Response): Promise<void> {
    try {
      const email = req.body.email;
      await this.otpService.invalidateOtp(email);
      res.status(200).send({ message: 'OTP invalidated' });
    } catch (error) {
      res.status(401).send({ message: 'Invalid email' });
    }
  }

  private handleError(res: Response, error: any): void {
    console.error('Error:', error);
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(400).json({ error: 'Unknown error occurred' });
    }
  }
  
  async getAvailability(req: Request, res: Response) {
    try {
        const { vendorId } = req.params;
        // console.log('vendor id from get availability controller',vendorId)
        const data = await this.getVendorAvailabilityService.execute(vendorId);
        // console.log('this is the data  going to send to user side from getAvailability',data)

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
}

async updateAvailability(req: CustomRequest, res: Response) {
  try {
    if (!req.vendor) {
      res.status(401).json({ error: 'Vendor not authenticated' });
      return;
    }
    const { vendorId } = req.params;
    if (vendorId && vendorId !== req.vendor.id) {
      res.status(403).json({ error: 'Cannot modify another vendor availability' }); // Prevent cross-tenant updates.
      return;
    }
    const { date, title, venue, description } = req.body;

    const slot = {
      date,
      isAvailable: false, // Mark as booked
      eventDetails: { title, venue, description }
    };
      console.log(' vendorId, slots this is the data that got from the clint side on availability', vendorId, slot)
      const updatedAvailability = await this.editVendorAvailabilityService.execute(vendorId, slot);
      console.log('this is the updated availability going to send to user side from updateAvailability@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@2',updatedAvailability)
      res.status(200).json(updatedAvailability);
  } catch (error) {
    console.log('this is the error message from creating the availability',error);
    
      res.status(500).json({ error: "Internal Server Error" });
  }
}
async deleteSlot(req: CustomRequest, res: Response) {
  try {
    if (!req.vendor) {
      res.status(401).json({ error: 'Vendor not authenticated' });
      return;
    }
    const { vendorId, date } = req.params;
    if (vendorId !== req.vendor.id) {
      res.status(403).json({ error: 'Cannot modify another vendor availability' }); // Enforce vendor boundary on deletions.
      return;
    }
    const updatedAvailability = await this.deleteSlotService.execute(vendorId, date);
    res.json(updatedAvailability?.slots || []);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete slot" });
  }
}
 async addReview(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { userId, comment, userName, rating } = req.body;

      // Validation
      if (!id) {
        res.status(400).json({ success: false, error: { message: 'vendor ID is required', code: 'MISSING_POST_ID' } });
        return;
      }

      if (!userId || !comment || !rating) {
        res.status(400).json({ success: false, error: { message: 'userId, comment, and rating are required', code: 'MISSING_FIELDS' } });
        return;
      }

      if (typeof rating !== 'number' || rating < 1 || rating > 5) {
        res.status(400).json({ success: false, error: { message: 'Rating must be a number between 1 and 5', code: 'INVALID_RATING' } });
        return;
      }

      const updatedVendor = await this.addReviewToVendor.execute(id, userId, userName || 'Anonymous', comment, rating);
      
      if (!updatedVendor) {
        res.status(404).json({ success: false, error: { message: 'Post not found', code: 'POST_NOT_FOUND' } });
        return;
      }

      res.status(201).json({ success: true, post: updatedVendor });
    } catch (error) {
       this.handleError(res, error)
    }
  }

}

export default VendorController;