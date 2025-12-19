import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
import OtpService from "../emailService/otpService";
import { User } from '../../models/user';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { error, log } from 'console';
import { assertStrongPassword } from '../../core/utils/validators/passwordStrength';


interface UserData {
    name: string;
    email: string;
    password: string;
  }
  
class VerifyOtpService {

    private userRepository: IUserRepository;
  private otpService: OtpService;

    constructor(userRepository: IUserRepository, otpService: OtpService) {
        this.userRepository = userRepository; 
        this.otpService = otpService;       
    }

    async execute(userData: UserData, otp: string): Promise<{ userDetail: UserData | null; token: string }> {
        console.log('inside verify otp 222');
        
        
            const isValidOtp = await this.otpService.verifyOtp(userData.email, otp);
            console.log("!isValidOtp",!isValidOtp)

            console.log("this is the otp result from service layer",isValidOtp);

            console.log("isValidOtp==false",isValidOtp==false)

            if (isValidOtp==false) {
              
              throw new Error('invalid Otp');

            }else{
              console.log('entered the else block')
            assertStrongPassword(userData.password); // Enforce stronger credentials before hashing.
            const hashedPassword = await bcrypt.hash(userData.password, 10); // Ensure stored password is always hashed.
            console.log('hashedPassword',hashedPassword);

            const user = new User(null,userData.name,userData.email, hashedPassword,'user',false);

            console.log('user',user);

            const newUser= await this.userRepository.createUser(user);
            console.log('newUser',newUser);
            
            const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
            console.log('token',token);

            const userDetail = await this.userRepository.getUserByEmail(userData.email);

              console.log('userDetail',userDetail);
            return { userDetail,token };
            }
        // } catch (error) {
        //     console.error('Error in VerifyOtp:', error);
        //     throw error; 
        // }
    }
}


export default VerifyOtpService
