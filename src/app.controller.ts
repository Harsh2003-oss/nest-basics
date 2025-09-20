import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { createContactDto } from './contact.dto';


@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('about')
  getAbout(): string {
    return 'this is my about page';
  }

  @Get('user/:id')
  getUser(@Param('id') userId: string) {
    return `Getting user with ID: ${userId}`;
  }

  @Post('user')
  createUser(@Body() userData) {
    return `creating user : ${userData.name}`;
  }

  @Post('contact')
  submitContact(@Body() contactData: createContactDto) {
    return {};
  }

}
