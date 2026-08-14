import { Controller, Get, Res } from '@nestjs/common';
import { Public } from '@common/decorators/public.decorator';
import { Response } from 'express';
import { getLandingPageHtml } from './app.view';

@Controller()
export class AppController {
  @Public()
  @Get()
  getLandingPage(@Res() res: Response) {
    res.type('html').send(getLandingPageHtml());
  }
}
