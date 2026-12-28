import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { IS_PUBLIC_KEY } from '../../constands/auth.constand.js';

@Injectable()
export class AuthentecationGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const meta = this.reflector.get(IS_PUBLIC_KEY, context.getHandler());
    console.log('meta -> ', meta);
    return true;
  }
}
