import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { WishlistService } from './wishlist.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Wishlist')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}
  @Get() get(@CurrentUser('id') userId: string) {
    return this.wishlistService.get(userId);
  }
  @Post('toggle') toggle(
    @CurrentUser('id') userId: string,
    @Body() body: { productId: string },
  ) {
    return this.wishlistService.toggle(userId, body.productId);
  }
}
