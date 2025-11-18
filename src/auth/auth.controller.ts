import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { registerUserDto } from './dto/registerUser.dto';
import { loginUserDto } from './dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @Post('register')
  async register(@Body() registerUserData: registerUserDto) {
    try {
      const result = await this.authService.registerUser(registerUserData);
      if (!result) {
        return { message: 'Registration failed' };
      }

      // Check if the registration was successful
      if (!result.success) {
        return { message: result.message };
      }

      return result;
    } catch (error) {
      console.log(error);
      return { message: 'Error registering user', error };
    }
  }

  @Post('login')
  async login(@Body() loginUserData: loginUserDto) {
    try {
      const result = await this.authService.loginUser(loginUserData);
      if (!result) {
        return { message: 'Login failed' };
      }

      if (!result.success) {
        return { message: result.message };
      }

      return result;
    } catch (error) {
      console.log(error);
      return { message: 'Error logging in user', error };
    }
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const userId = req.user.sub;

    const user = await this.userService.getUserById(userId);
    return user;
  }
}
