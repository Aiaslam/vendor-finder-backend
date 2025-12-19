import UserAuthService from "../authService/userAuthService";
class LoginUserService {
    private authService: UserAuthService;

    constructor(authService: UserAuthService) {
        this.authService = authService;
    }

    async execute(email: string, password: string): Promise<{ user: any, token: string }> {
        return await this.authService.login(email, password);
    }
}

export default LoginUserService;
