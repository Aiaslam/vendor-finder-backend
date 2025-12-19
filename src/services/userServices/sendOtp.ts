import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
import OtpService from "../emailService/otpService";
class SendOtpService {
   
  private userRepository: IUserRepository;
  private otpService: OtpService;

  constructor(userRepository: IUserRepository, otpService: OtpService) {
      this.userRepository = userRepository;
      this.otpService = otpService;
  }

  async execute(email: string): Promise<string> {
   
      const user = await this.userRepository.getUserByEmail(email);
      if (user) {
          throw new Error('User with the same email already exists');
      }
      const otp = this.otpService.generateOtp();
     
      await this.otpService.sendOtp(email,otp);
      return otp;
  }
}


export default SendOtpService;