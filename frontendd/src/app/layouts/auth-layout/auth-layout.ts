import { Component } from '@angular/core';
import { LoginPage } from '../../features/auth/login-page/login-page';

@Component({
  selector: 'app-auth-layout',
  imports: [LoginPage],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {}
