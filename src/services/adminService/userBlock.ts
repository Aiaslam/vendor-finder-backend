import IvendorRepository from "../../repositories/repoInterfaces/IvendorRepository";
import IUserRepository from "../../repositories/repoInterfaces/IuserRepository";
class UpdateUserBlockService {
  userRepository:IUserRepository
    constructor(userRepository:IUserRepository) {
      this.userRepository = userRepository;
    }
  
    async execute(userId:string) {
      const user = await this.userRepository.getUserById(userId);
      if (!user) {
        throw new Error('user not found');
      }
      user.isBlocked=!user.isBlocked;
      await this.userRepository.updateBlock(userId,user.isBlocked);
      return user;
    }
  }
  
  export default UpdateUserBlockService;
  