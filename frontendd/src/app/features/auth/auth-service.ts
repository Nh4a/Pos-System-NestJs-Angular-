import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);
  private router = inject(Router);
  public userProfile = signal<string>('');
  private API_URL = 'http://localhost:3000/api/auth';
  public signInError = signal<string>('');

  public isAuthenticated = computed(() => {
    return !!this.userProfile();
  });

  public signIn(gmail: string, password: string) {
    this.httpClient
      .post<{ userName: string }>(
        this.API_URL + '/sign-in',
        { gmail, password },
        { withCredentials: true },
      )
      .subscribe({
        next: (res) => {
          this.userProfile.set(res.userName);
          this.router.navigate(['dashboard']);
        },
        error: (res) => {
          console.log(res);
          this.signInError.set('Invalid username or password!');
        },
      });
  }

  public fetchMe() {
    return this.httpClient.get<{ userName: string }>(this.API_URL + '/me').pipe(
      tap((res) => {
        console.log('auth service', res);
      }),
    );
  }
}
