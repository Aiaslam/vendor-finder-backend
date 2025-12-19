



import { Request, Response } from 'express';
import { CustomRequest } from '../core/shared/types/custom';
import { isErrorWithMessage } from '../core/utils/errorUtl/errorutls';

// Injected Services
import SendOtpService from '../services/userServices/sendOtp';
import VerifyOtpService from '../services/userServices/verifyOtp';
import LoginUserService from '../services/userServices/loginUser';
import UpdateUserService from '../services/userServices/updateUser';
import GetUserByIdService from '../services/userServices/getUserById';
import LogOutService from '../services/userServices/logOutUser';
import OtpService from '../services/emailService/otpService';

// Helper Functions
import { addToBlacklist } from '../core/shared/auth/blackList';
import { extractBearerToken } from '../core/shared/auth/extractBearerToken';

class UserController {
  private sendOtpService: SendOtpService;
  private verifyOtpService: VerifyOtpService;
  private loginUserService: LoginUserService;
  private updateUserService: UpdateUserService;
  private getUserByIdService: GetUserByIdService;
  private logOutService: LogOutService;
  private otpService: OtpService;

  constructor(
    sendOtpService: SendOtpService,
    verifyOtpService: VerifyOtpService,
    loginUserService: LoginUserService,
    updateUserService: UpdateUserService,
    getUserByIdService: GetUserByIdService,
    logOutService: LogOutService,
    otpService: OtpService
  ) {
    this.sendOtpService = sendOtpService;
    this.verifyOtpService = verifyOtpService;
    this.loginUserService = loginUserService;
    this.updateUserService = updateUserService;
    this.getUserByIdService = getUserByIdService;
    this.logOutService = logOutService;
    this.otpService = otpService;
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
      console.log('inside the login start')
      const result = await this.loginUserService.execute(req.body.email, req.body.password);
      console.log(result,'this is the result from login in user controller')
      res.status(200).json(result);
    } catch (error) {
            console.log('inside the login err')

      this.handleError(res, error);
    }
  }

  async update(req: CustomRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'User not authenticated' });
        return;
      }
      const user = await this.updateUserService.execute(req.user.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.getUserByIdService.execute(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async logout(req: Request, res: Response): Promise<void> {
    try {
      const token = extractBearerToken(req.headers.authorization || req.headers.Authorization); // Keep controller thin by delegating parsing.
      await this.logOutService.execute(token, addToBlacklist); // Service already validates and blacklists, so controller just delegates.
      res.status(200).send({ message: 'Successfully logged out' });
    } catch (error) {
      res.status(401).send({ error: error instanceof Error ? error.message : 'Invalid token' });
    }
  }

  async invalidate_Otp(req: Request, res: Response): Promise<void> {
    try {
      const email = req.body.email;
      await this.otpService.invalidateOtp(email);
      res.status(200).send({ message: 'OTP invalidated' });
    } catch (error) {
      res.status(401).send({ message: 'Invalid email' });
    }
  }

  private handleError(res: Response, error: any): void {
          console.log('inside the login handle error')

    if (isErrorWithMessage(error)) {
                console.log('inside the login handle error if',error.message )

      res.status(400).json({ error: error.message });
    } else {
                console.log('inside the login handle error else')

      res.status(400).json({ error: 'An unknown error occurred' });
    }
  }
}

export default UserController;
