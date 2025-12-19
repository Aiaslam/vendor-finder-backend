import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../../models/user';
import IUserRepository from '../../repositories/repoInterfaces/IuserRepository';
interface UserData {
  name: string;
  email: string;
  password: string;
}

class UserAuthService {
  private userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  async signUp(userData: UserData): Promise<{ newUser: User; token: string }> {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = new User(null, userData.name, userData.email, hashedPassword, 'user');
    const newUser = await this.userRepository.createUser(user);
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    return { newUser, token };
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const user = await this.userRepository.getUserByEmail(email);

    if (!user) {
      throw new Error('User not found');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('wrong password inside auth service');
      throw new Error('Invalid password');
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    console.log(user, token, 'user, token ');
    return { user, token };
  }

  async invalidateToken(token:string,blacklistToken:(token:string)=>void){
  
    try {
      console.log('token from the userauthservice',token);
      console.log('blacklistToken from the userauthservice',blacklistToken);

      jwt.verify(token, process.env.JWT_SECRET as string);
      blacklistToken(token);
    } catch (err) {
      throw new Error('Invalid token');
    }
  }
  
  
}

export default UserAuthService;


