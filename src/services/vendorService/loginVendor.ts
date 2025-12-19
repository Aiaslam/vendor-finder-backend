import { IVendor } from "../../models/interfaces/Ivendor";
import { IAuthService } from "../authService/IvendorAuth";
class LoginVendorService {
  private authService:IAuthService
    
  constructor(authService : IAuthService) {
      this.authService =authService;
    }
  
    async execute(email:string, password:string):Promise<{ vendor: IVendor; token: string; }> {
      return await this.authService.login(email, password);
    }
  }
  
  export default LoginVendorService;
  

       