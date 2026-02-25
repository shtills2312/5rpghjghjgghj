import { Body, Controller, Get, HttpCode, Post, Req, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register') @Throttle({ default: { limit: 10, ttl: 60000 } })
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: Response) {
    const tokens = await this.auth.register(dto);
    this.setRefresh(res, tokens.refreshToken);
    return { accessToken: tokens.accessToken };
  }

  @Post('login') @HttpCode(200) @Throttle({ default: { limit: 10, ttl: 60000 } })
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const tokens = await this.auth.login(dto);
    this.setRefresh(res, tokens.refreshToken);
    return { accessToken: tokens.accessToken };
  }

  @Post('refresh') @HttpCode(200)
  async refresh(@Req() req: any, @Res({ passthrough: true }) res: Response) {
    const token = req.cookies?.refreshToken;
    if (!token) throw new UnauthorizedException();
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
    const tokens = await this.auth.refresh(payload.sub, token);
    this.setRefresh(res, tokens.refreshToken);
    return { accessToken: tokens.accessToken };
  }

  @Post('logout') @HttpCode(200) @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  logout(@Req() req: any) { return this.auth.logout(req.user.sub); }

  @Get('me') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  async me(@Req() req: any) { return req.user; }

  private setRefresh(res: Response, token: string) {
    res.cookie('refreshToken', token, { httpOnly: true, sameSite: 'lax', secure: false, path: '/auth' });
  }
}
