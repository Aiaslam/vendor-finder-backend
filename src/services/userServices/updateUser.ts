
import { User } from '../../models/user';
import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
import bcrypt from 'bcryptjs';
import { assertStrongPassword } from '../../core/utils/validators/passwordStrength';
interface UserData {
  name?: string;
  email?: string;
  password?: string;
}


class UpdateUserService{
    private userRepository: IUserRepository;
    constructor(userRepository: IUserRepository){
         this.userRepository=userRepository
    }

    async execute(userId: string, userData: UserData): Promise<User|null>{
      const updatePayload: UserData = { ...userData };
      if (userData.password) {
        assertStrongPassword(userData.password); // Block weak passwords on profile edits as well.
        updatePayload.password = await bcrypt.hash(userData.password, 10); // Re-hash incoming passwords before persistence.
      }
      return await this.userRepository.updateUser(userId, updatePayload);
    }
}


export default UpdateUserService;