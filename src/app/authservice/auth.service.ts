import { Injectable } from '@angular/core';
import { LoginServiceService } from '../service/login-service.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private sessionKey = 'sessionId';

  constructor(
    private loginservice: LoginServiceService,
    private router: Router
  ) {}

  login(email: string, password: string) {
    return this.loginservice.checkUser(email, password);
  }

  setToken(sessionId: string) {
    localStorage.setItem(this.sessionKey, sessionId);
  }
  // getToken(): string | null {
  //   return "{'sid':localStorage.getItem(this.tokenKey)}";
  // }

  getToken(): string | null {
    return localStorage.getItem(this.sessionKey);
    // return sid ? { sid } : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
  removeToken() {
    localStorage.removeItem(this.sessionKey);
    // return { sid: 'logout' };
  }
  logout() {
    localStorage.removeItem(this.sessionKey);
    this.router.navigate(['/login']);
  }
}
