import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Response, NextFunction } from 'express';
import { TExtendedRequest } from 'src/types';

@Injectable()
export class JwtVerifyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // verify token exists
    // const auth: string | undefined = req.headers['authorization'];
    // if (!auth) {
    //   next(UnauthorizedException);
    // }
    // const token = auth!.split(' ')[1];

    // verify token authenticity
    console.log('middleware');
    next();
  }
}
