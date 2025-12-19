// import IvendorRepository from "../../../domain/interfaces/IVendorRepository";
import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";

class SendOtpService {
  vendorRepository:IvendorRepository
  otpService:any
  constructor(vendorRepository:IvendorRepository, otpService:any) {
    this.vendorRepository = vendorRepository;
    this.otpService = otpService;
  }

  async execute(email:string) {
    const vendor = await this.vendorRepository.getVendorByEmail(email);
    if (vendor) {
      throw new Error('Vendor with this email already exists');
    }

    const otp = this.otpService.generateOtp();
    await this.otpService.sendOtp(email, otp);
    return otp;
  }
}

export default SendOtpService;
