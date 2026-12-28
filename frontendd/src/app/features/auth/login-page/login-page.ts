import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  protected email: string = '';
  protected password: string = '';
  public authService = inject(AuthService);

  protected login() {
    this.authService.signIn(this.email, this.password);
  }
}
