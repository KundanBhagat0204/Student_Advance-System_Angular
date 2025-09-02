import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../authservice/auth.service';
import { LoginServiceService } from '../service/login-service.service';
import { NgForm } from '@angular/forms';
import { SignupService } from '../service/signup.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  constructor(
    private router: Router,
    private service: AuthService,
    private signup: SignupService,
    private msg: NzMessageService
  ) {}
  signupDetails = {
    username: '',
    email: '',
    password: '',
  };

  // ngOnInit() {
  //   this.loadUser();
  // }

  isLoading = false;

  loadUser() {
    this.isLoading = true;
    this.signup.signupPost(this.signupDetails).subscribe({
      next: (data: any) => {
        this.isLoading = false;
        console.log('Signup success:', data);
        this.msg.success('Signup successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.isLoading = false;
        this.msg.error('Something went wrong. Please try again.');
        console.error('Signup error: ', err);
      },
    });
  }
  Login(form: NgForm) {
    if (form.invalid) {
      this.msg.error('Please fill in all required fields.');
      return;
    }
    console.log('Form data:', form.value);
    this.loadUser();
  }

  passwordVisible = false;
}
