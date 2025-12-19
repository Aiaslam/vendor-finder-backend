
import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import { Post } from '../../models/post';
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';import AuthService from '../authService/adminAuthService';
export class GetVendorPostService {
  constructor(private postRepository: PostRepository) {}

  async execute(vendorId:string): Promise<any[]> {

    const vendorPosts = await this.postRepository.getPostsByVendorId(vendorId);
    console.log('this is the vendorPosts going to send to vendorPostservice:',vendorPosts);
    
        
if(vendorPosts){
    return vendorPosts
}else{
    return []
}

  }
}
