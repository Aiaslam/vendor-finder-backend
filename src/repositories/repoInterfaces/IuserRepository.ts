import { User } from '../../models/user';
interface IUserRepository {
  getUserById(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  // getUserByPhone(phone: string): Promise<User | null>;
  createUser(user: User): Promise<User>;
  updateBlock(vendorId:string,isBlocked:Boolean): Promise<User | null>

  updateUser(id: string, userData: Partial<User>): Promise<User | null>;
  findUserByGoogleId(googleId: string): Promise<User | null>;
}

export default IUserRepository;
