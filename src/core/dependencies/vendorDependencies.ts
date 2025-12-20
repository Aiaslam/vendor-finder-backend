// import VendorRepositoryMongo from '../../database/repositories/vendorRepositories';
// import VendorRepositoryImpl from '../../../presentation/gateways/vendorRepositoryImp';
// import AuthService from '../../../application/interfaces/AuthService/VendorAuthService';
// import OtpService from '../../../application/interfaces/emailService/Otpservice';
// import {upload} from "../../services/S3UploadService"
import { upload } from "../../services/otherServices/s3UploadService"
import VendorRepositoryMongo from '../../repositories/vendorRepoMongo';
import VendorAvailabilityRepo from '../../repositories/vendorAvailabilityRepository';

import AuthService from '../../services/authService/vendorAuthService';
import OtpService from '../../services/emailService/otpService';
import { PostRepoMongo } from "../../repositories/postRepository";
import { CompleteProfileService } from "../../services/vendorService/completeProfile";
// import CreateVendorService from "../../services/vendorService/createVendor";
import EditVendorService from "../../services/vendorService/editVendor";
import GetVendorByIdService from "../../services/vendorService/getVendorById";
import LoginVendorService from "../../services/vendorService/loginVendor";
import SendOtpService from "../../services/vendorService/sendOtp";
import UpdateVendorService from "../../services/vendorService/updateVendor";
import UpdateVendorStatusService from "../../services/vendorService/updateVendorStatus";
import VerifyOtpService from "../../services/vendorService/verifyOtp";
import GetVendorAvailabilityService from "../../services/vendorService/getVendorAvailability";
import EditVendorAvailabilityService from "../../services/vendorService/EditVendorAvailabilityService";
import DeleteSlotService from "../../services/vendorService/deleteSlot";
// const userRepository = new UserRepositoryImpl(userRepositoryMongo);
import AddReviewToVendor from "../../services/vendorService/addReview";
import VendorController from "../../controllers/vendorController";

// const vendorRepository = new VendorRepositoryMongo();
// const postRepository= new PostRepoMongo()
// // Instantiate the vendor repository implementation
// // const vendorRepository = new VendorRepositoryImpl(vendorRepositoryMongo);

// // Instantiate the authentication service
// const authService = new AuthService(vendorRepository);

// // Instantiate the OTP service
// const otpService = new OtpService();

// // Export the services
// export {
//   vendorRepository,
//   postRepository,
//   authService,
//   otpService,
//   upload
// };




















class DIVendorContainer {
  private instances: Map<string, any>;

  constructor() {
    this.instances = new Map();
  }

  setup() {
    // Repositories - set first
    const vendorRepository = new VendorRepositoryMongo();
    const vendorAvailabilityRepo = new VendorAvailabilityRepo();
    this.instances.set('vendorRepository', vendorRepository);
    this.instances.set('vendorAvailabilityRepo', vendorAvailabilityRepo);

    // Services - set after repositories
    const otpService = new OtpService();
    const authService = new AuthService(vendorRepository);
    this.instances.set('OtpService', otpService);
    this.instances.set('AuthService', authService);

    const completeProfileService = new CompleteProfileService(vendorRepository);
    const editVendorService = new EditVendorService(vendorRepository);
    const getVendorByIdService = new GetVendorByIdService(vendorRepository);
    const sendOtpService = new SendOtpService(vendorRepository, otpService);
    const loginVendorService = new LoginVendorService(authService);
    const verifyOtpService = new VerifyOtpService(vendorRepository, otpService);
    const updateVendorService = new UpdateVendorService(vendorRepository);
    const updateVendorStatusService = new UpdateVendorStatusService(vendorRepository);
    const getVendorAvailabilityService = new GetVendorAvailabilityService(vendorAvailabilityRepo);
    const editVendorAvailabilityService = new EditVendorAvailabilityService(vendorAvailabilityRepo);
    const deleteSlotService = new DeleteSlotService(vendorAvailabilityRepo);
        const addReviewToVendor = new AddReviewToVendor(vendorRepository);

    this.instances.set('CompleteProfileService', completeProfileService);
    this.instances.set('EditVendorService', editVendorService);
    this.instances.set('GetVendorByIdService', getVendorByIdService);
    this.instances.set('SendOtpService', sendOtpService);
    this.instances.set('LoginVendorService', loginVendorService);
    this.instances.set('VerifyOtpService', verifyOtpService);
    this.instances.set('UpdateVendorService', updateVendorService);
    this.instances.set('UpdateVendorStatusService', updateVendorStatusService);
    this.instances.set('GetVendorAvailabilityService', getVendorAvailabilityService);
    this.instances.set('EditVendorAvailabilityService', editVendorAvailabilityService);
    this.instances.set('DeleteSlotService', deleteSlotService);
    this.instances.set('AddReviewToVendor', addReviewToVendor);

    // Controller - set after all services
    this.instances.set('VendorController', new VendorController(
      sendOtpService,
      verifyOtpService,
      loginVendorService,
      updateVendorService,
      editVendorService,
      getVendorByIdService,
      updateVendorStatusService,
      completeProfileService,
      otpService,
      authService,
      getVendorAvailabilityService,
      editVendorAvailabilityService,
      deleteSlotService,
      addReviewToVendor
    ));
  }

  get<T>(name: string): T {
    return this.instances.get(name);
  }
}

export default DIVendorContainer;
