import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../authservice/auth.service';
import { Router } from '@angular/router';
import { LoginServiceService } from '../service/login-service.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  constructor(
    private router: Router,
    private service: AuthService,
    private login: LoginServiceService,
    private msg: NzMessageService
  ) {}
  studentDetails = {
    email: '',
    password: '',
  };

  // ngOnInit() {
  //   this.loadUser();
  // }

  loadUser() {
    this.login
      .checkUser(this.studentDetails.email, this.studentDetails.password)
      .subscribe(
        (data: any) => {
          if (data.token) {
            this.service.setToken(data.token);
            this.msg.success('login successful !');
            this.router.navigate(['/home']);
          } else {
            this.msg.error('invalid email and password');
            console.log('Invalid Email or Password');
          }
        },
        (err) => {
          this.msg.error(err.error.message);
          console.log('Login error: ', err);
        }
      );
  }
  // Login(item: NgForm) {
  //   this.service
  //     .login(this.studentDetails.email, this.studentDetails.password)
  //     .subscribe({
  //       next: (res: any) => {
  //         console.log('backend Response', res);
  //         if (res.status === true || res.sid) {
  //           this.service.setToken(res.sid);
  //           this.router.navigate(['/home']);
  //           this.loadUser();
  //           console.log(item);
  //         } else {
  //           console.log('Invalid Email or Password');
  //         }
  //       },
  //       error: (err) => {
  //         console.log('Login error: ', err);
  //       },
  //     });
  // }
  Login(item: NgForm) {
    console.log('Login called', this.studentDetails);
    this.login
      .checkUser(this.studentDetails.email, this.studentDetails.password)
      .subscribe({
        next: (res: any) => {
          if (res.sessionId) {
            this.service.setToken(res.sessionId);
            this.msg.success('login successful !');
            this.router.navigate(['/home']);
          } else {
            this.msg.error('invalid email and password');
            console.log('Invalid Email or Password');
          }
        },
        error: (err) => {
          let errorMessage =
            'An Unexpected error occurred.Please Try again later';

          if (err.status === 0 || err.statusText === 'Unknown Error ') {
            errorMessage =
              'Unable to Connect to Server.Please check Internet Connection !';
          } else if (err.status === 401) {
            errorMessage = 'Unauthorized : Invalid Email and Password !';
          } else if (err.status === 500) {
            errorMessage = 'Server error. Please try again later';
          } else if (err.error?.message) {
            errorMessage = err.error.message;
          }

          this.msg.error(errorMessage);
          console.log('Login error: ', err);
        },
      });
  }

  passwordVisible = false;
}
