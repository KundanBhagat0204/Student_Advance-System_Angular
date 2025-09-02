import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LogoutService } from '../service/logout.service';
import { AuthService } from '../authservice/auth.service';
import { LoginServiceService } from '../service/login-service.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  isCollapsed = false;
  toggle() {
    this.isCollapsed = !this.isCollapsed;
  }
  isVisible = false;
  showModal() {
    this.isVisible = true;
    // this.loadUser();
  }

  constructor(
    private router: Router,
    private service: LogoutService,
    private Loginservice: LoginServiceService,
    private auth: AuthService
  ) {}
  authId = this.auth.getToken();
  loading = false;
  logOut() {
    this.loading = true;
    setTimeout(() => {
      console.log(this.authId);
      if (this.authId) {
        this.service.loginoutDetails(this.authId).subscribe({
          next: (res) => {
            console.log('Logout success:', res);
            this.auth.logout();
            this.router.navigate(['/login']);
            this.loading = false;
          },
          error: (err) => {
            console.log('logout failed: ', err);
            this.loading = false;
          },
        });
      }
    }, 2000);
  }

  cancelModal() {
    this.isVisible = false;
  }

  name: string = '';

  isDashBoard(): boolean {
    return this.router.url.startsWith('/dashboard');
  }

  currentYear = new Date().getFullYear();
}
