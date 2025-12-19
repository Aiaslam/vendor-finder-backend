// import UserRepoMongo from '../database/repositories/UserRepoMongo';
// import OtpService from '../../application/interfaces/emailService/Otpservice';
// import AuthService from '../../application/interfaces/AuthService/UserAuthService';
// import UserRepositoryImpl from '../../presentation/gateways/UserRepositoryImpl';
import UserRepoMongo from '../../repositories/userRepoMongo';
import AuthService from '../../services/authService/userAuthService';
import OtpService from '../../services/emailService/otpService';
// import CreateUserService from '../../services/userServices/createUser';
import GetUserByIdService from '../../services/userServices/getUserById';
import LoginUserService from '../../services/userServices/loginUser';
import LogOutService from '../../services/userServices/logOutUser';
import SendOtpService from '../../services/userServices/sendOtp';
import UpdateUserService from '../../services/userServices/updateUser';
import VerifyOtpService from '../../services/userServices/verifyOtp';

import UserController from '../../controllers/userController';

// const userRepository = new UserRepoMongo();
// // const userRepository = new UserRepositoryImpl(userRepositoryMongo);

// const authService = new AuthService(userRepository);
// const otpService = new OtpService();

// export {
//   userRepository,
//   authService,
//   otpService
// };


// // class DIUserContainer {
//   private instances: Map<string, any>;

//   constructor() {
//       this.instances = new Map();
//   }

//   async setup() {

//       this.instances.set('userRepository',  new UserRepoMongo());


//       this.instances.set('OtpService',  new OtpService());
//       this.instances.set('AuthService',  new AuthService(this.get('userRepository')));

//       this.instances.set('CreateUserService', new CreateUserService(this.get('userRepository')));
//       this.instances.set('GetUserByIdService', new GetUserByIdService(this.get('userRepository')));
//       this.instances.set('LoginUserService', new LoginUserService(this.get('AuthService')));
//       this.instances.set('LogOutService', new LogOutService(this.get('AuthService')));
//       this.instances.set('SendOtpService', new SendOtpService(this.get('userRepository'),this.get('OtpService')));

//       this.instances.set('updateUserService', new updateUserService(this.get('userRepository')));
//       this.instances.set('VerifyOtpService', new VerifyOtpService(this.get('userRepository'),this.get('OtpService')));


//       this.instances.set('userController', new UserController(this.get('userService')));
//   }

//   get(name:string) {
//       return this.instances.get(name);
//   }
// }

// module.exports = DIUserContainer;




class DIUserContainer {
  private instances: Map<string, any>;

  constructor() {
    this.instances = new Map();
  }

  setup() {
    // Repositories - set first
    const userRepository = new UserRepoMongo();
    this.instances.set('userRepository', userRepository);

    // Services - set after repositories
    const otpService = new OtpService();
    const authService = new AuthService(userRepository);
    this.instances.set('OtpService', otpService);
    this.instances.set('AuthService', authService);

    const getUserByIdService = new GetUserByIdService(userRepository);
    const loginUserService = new LoginUserService(authService);
    const logOutService = new LogOutService(authService);
    const sendOtpService = new SendOtpService(userRepository, otpService);
    const updateUserService = new UpdateUserService(userRepository);
    const verifyOtpService = new VerifyOtpService(userRepository, otpService);

    this.instances.set('GetUserByIdService', getUserByIdService);
    this.instances.set('LoginUserService', loginUserService);
    this.instances.set('LogOutService', logOutService);
    this.instances.set('SendOtpService', sendOtpService);
    this.instances.set('UpdateUserService', updateUserService);
    this.instances.set('VerifyOtpService', verifyOtpService);

    // Controller - set after all services
    this.instances.set('UserController', new UserController(
      sendOtpService,
      verifyOtpService,
      loginUserService,
      updateUserService,
      getUserByIdService,
      logOutService,
      otpService
    ));
  }

  get<T>(name: string): T {
    return this.instances.get(name);
  }
}

export default DIUserContainer;
