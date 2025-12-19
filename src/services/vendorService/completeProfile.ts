import { IVendor } from "../../models/interfaces/Ivendor";
import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
export class CompleteProfileService{
    constructor(private vendorRepo:IvendorRepository){
        
    }
   async exicute(vendorData:Partial<IVendor>){
    console.log('inside the complete profile service of vendor sevice');

    const updatedResult=await this.vendorRepo.updateVendor(vendorData);
    console.log('this is updatedResult inside the coplete profile service and it is what goin to return');
    
    
        return updatedResult
    }
}