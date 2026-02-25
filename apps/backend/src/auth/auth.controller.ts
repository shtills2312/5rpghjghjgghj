import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Response } from 'express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthDto } from './dto';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register') @Throttle({ default: { limit: 10, ttl: 60000 } })
  async register(@Body() dto: AuthDto, @Res({ passthrough: true }) res: Response) { return this.setTokens(await this.auth.register(dto), res); }

  @Post('login') @Throttle({ default: { limit: 10, ttl: 60000 } })
  @HttpCode(200)
  async login(@Body() dto: AuthDto, @Res({ passthrough: true }) res: Response) { return this.setTokens(await this.auth.login(dto), res); }

  @Post('refresh')
  refresh(@Req() req: any, @Res({ passthrough: true }) res: Response) { return this.setTokens(this.auth.refresh(req.cookies.refreshToken), res); }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) { res.clearCookie('refreshToken'); return { ok: true }; }

  @Get('me') @UseGuards(JwtAuthGuard) @ApiBearerAuth()
  me(@CurrentUser() user: any) { return this.auth.me(user.sub); }

  private setTokens(tokens: { accessToken: string; refreshToken: string }, res: Response) {
    res.cookie('refreshToken', tokens.refreshToken, { httpOnly: true, sameSite: 'lax', secure: false });
    return { accessToken: tokens.accessToken };
  }
}
