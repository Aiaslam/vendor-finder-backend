import UserAuthService from "../authService/userAuthService";
class LogOutService{
    private authService: UserAuthService;
    constructor(authService: UserAuthService){
        this.authService=authService
    }
    async execute(token: string,blacklistToken:(token:string)=>void): Promise<void>{
        console.log("token from logout:",token);
        
        await this.authService.invalidateToken(token,blacklistToken)    }
}

export default LogOutService;