import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { registerUserDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async existUser(email: string) {
    const user = await this.userModel.findOne({ email });
    return user;
  }
  async createUser(registerUserData: registerUserDto) {
    const user = await this.userModel.create({
      name: registerUserData.name,
      email: registerUserData.email,
      password: registerUserData.password,
    });
    return { message: 'User created successfully', user };
  }

  async getUserById(userId: string) {
    const user = await this.userModel.findById(userId).select('-password');
    return user;
  }
}
