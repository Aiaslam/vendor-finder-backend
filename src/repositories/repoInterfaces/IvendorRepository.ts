import { IVendor } from "../../models/interfaces/Ivendor";

interface IvendorRepository{
    getVendorById(id:string): Promise<IVendor | null> 
    getVendorByEmail(email:string): Promise<IVendor | null> 
    createVendor(vendor:any): Promise<IVendor>
    updateVendor(vendorData:Partial<IVendor>): Promise<IVendor | null>
    editVendor(vendorId:string,vendorData:Partial<IVendor>): Promise<IVendor | null>
    updateBlock(vendorId:string,isBlocked:Boolean): Promise<IVendor | null>
    updateVendorStatus(id:string,status:string): Promise<IVendor | null>
    getVendorsAwaitingApproval(): Promise<any>; 

}
export default IvendorRepository