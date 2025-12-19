// src/application/useCases/VerifyOtp.ts
// import IVendorRepository from '../../../domain/interfaces/IVendorRepository';
import IVendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
import Vendor from "../../models/vendor";
// import Vendor from '../../../domain/entities/Vendor';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { IVendor } from "../../models/interfaces/Ivendor";
dotenv.config();

interface VendorData {
  name: string;
  email: string;
  category: string;
  status: string;
  password: string;
  role: string
}

class VerifyOtpService {
  private vendorRepository: IVendorRepository;
  private otpService: any;
  private producer: any;

  constructor(vendorRepository: IVendorRepository, otpService: any) {
    this.vendorRepository = vendorRepository;
    this.otpService = otpService;
  }

  async execute(vendorData: IVendor, otp: string): Promise<{ newVendor: IVendor; token: string }> {
    console.log('otp from backend and email', vendorData.email, otp)
    const isValidOtp = await this.otpService.verifyOtp(vendorData.email, otp);
    console.log(isValidOtp, 'this is the result of isValidOtp');

    if (!isValidOtp) {
      throw new Error('Invalid OTP');
    }

    const hashedPassword = await bcrypt.hash(vendorData.password, 10);

    // id: string | null;

    // businessName: string;
    // vendorName: string;
    // email: string;
    // phoneNumber: string;
    // businessType: string;
    // password: string;
    // status: string;
    // createdAt: Date;
    // updatedAt: Date;
    // role: string;


    // postData.priceRange, 
    // { average: 0, count: 0 }, // Default ratings
    // [] 


    const vendor=   new Vendor(
      null,
      vendorData.businessName,
      vendorData.vendorName,
      vendorData.email,
      vendorData.phoneNumber,
      vendorData.businessType,
      vendorData.priceRange,
      { average: 0, count: 0 },
      [],
      hashedPassword,
      'pending',
      'Vendor',
      false,
      false,
      new Date(),
      new Date(),
    );


    //       const vendor = new Vendor(
    //         vendorData.id,
    //         vendorData.businessName,
    //         vendorData.vendorName,
    //         vendorData.email,
    //         vendorData.phoneNumber,
    //         vendorData.businessType,
    //         vendorData.password,
    //         vendorData.role,
    //         vendorData.status,
    //         vendorData.profilePhoto,
    //         vendorData.description,
    //         vendorData.location,
    //         vendorData.createdAt,
    //         vendorData.updatedAt 
    //       ); 

    const newVendor = await this.vendorRepository.createVendor(vendor);
    const token = jwt.sign({ id: newVendor?.id, role: newVendor?.role }, "_jwt_secretqwer", { expiresIn: '1h' });
    console.log(newVendor, 'newVendor this what created')
    //    const result= this.producer(newVendor,'Vendor-Signup','signup-vendor')

    //  console.log('result of the prducer after sending',result);

    // const producer = this.kafka.producer();
    // await producer.connect();
    // await producer.send({
    //   topic: 'vendor-signup',
    //   messages: [{ value: JSON.stringify(newVendor) }],
    // });
    // await producer.disconnect();
    console.log('just before sending the both vendor and token:', newVendor, token);

    return { newVendor: newVendor as IVendor, token };
  }
}

export default VerifyOtpService;
