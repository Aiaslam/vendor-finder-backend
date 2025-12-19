import IVendorRepository from '../../repositories/repoInterfaces/IvendorRepository';
import { IAdmin } from '../../models/interfaces/Iadmin';
import { IAdminRepository } from '../../repositories/repoInterfaces/IadminRepository';
import { Post } from '../../models/post';
import PostRepository from '../../repositories/repoInterfaces/IpostRepository';import AuthService from '../authService/adminAuthService';
export class DisplayPostService {
  constructor(private postRepository: PostRepository) {}

  async execute(page: number, limit: number) {
  console.log('as per the request from post controlller i had reached the display post service ')
    const posts = await this.postRepository.getPosts(page, limit);
    const totalPosts=await this.postRepository.countTotalPost();
    const totalPages = Math.ceil(totalPosts / limit);

    console.log('this is the posts going to send to displayPostservice:',posts);
    
        
if(posts){
    return  {
      posts,
      totalPages,
      currentPage: page,
  };
}else{   
  console.log('because of there is no post i am going to send a empty array from the sisplaypost sevice else side')
    return []
}

  }
}
