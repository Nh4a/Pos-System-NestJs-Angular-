import { SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../../constands/auth.constand.js';

export const IsPublic = SetMetadata(IS_PUBLIC_KEY, true);
