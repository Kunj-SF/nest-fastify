import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { registerUserDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { loginUserDto } from './dto/loginUser.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(registerUserData: registerUserDto) {
    try {
      const existUser = await this.userService.existUser(
        registerUserData.email,
      );
      if (existUser) {
        return { success: false, message: 'User already exists' };
      }

      const salt = 10;
      const hash = await bcrypt.hash(registerUserData.password, salt);

      const user = await this.userService.createUser({
        ...registerUserData,
        password: hash,
      });
      if (!user) {
        return { success: false, message: 'Error creating user' };
      }
      const payload = { sub: user.user._id, role: user.user.role };
      const token = await this.jwtService.signAsync(payload);
      if (!token) {
        return { success: false, message: 'Error generating token' };
      }
      return { success: true, token };
    } catch (error) {
      throw error;
    }
  }
  async loginUser(loginUserData: loginUserDto) {
    try {
      const existUser = await this.userService.existUser(loginUserData.email);
      if (!existUser) {
        return { success: false, message: 'Please register first' };
      }

      const isMatch = await bcrypt.compare(
        loginUserData.password,
        existUser.password,
      );
      if (!isMatch) {
        return { success: false, message: 'Invalid credentials' };
      }

      const payload = { sub: existUser._id, role: existUser.role };
      const token = await this.jwtService.signAsync(payload);
      if (!token) {
        return { success: false, message: 'Error generating token' };
      }
      return { success: true, message: 'Login successful', token };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
