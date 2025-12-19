interface IOtpService {
    generateOtp(): string;
    sendOtp(email: string, otp: string): Promise<void>;
    verifyOtp(email: string, otp: string): boolean;
    invalidateOtp(email: string): Promise<boolean>;
  }
  
  export default IOtpService;
  