import { Component } from '@angular/core';
import { ResetPasswordService } from '../service/reset-password.service';
import { NgForm } from '@angular/forms';
import { AuthService } from '../authservice/auth.service';
import { Route, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css'],
})
export class ForgetPasswordComponent {
  ForgetPassword = {
    username: '',
  };
  passwordVisible = false;
  passwordV = false;
  step: 'sendOtp' | 'resetOtp' | 'newPassword' = 'sendOtp';
  resetOtp: boolean = true;
  moveToNext(event: any, nextFieldId: string) {
    const input = event.target as HTMLInputElement;
    if (input.value.length === 1) {
      const nextField = document.getElementById(
        nextFieldId
      ) as HTMLInputElement;
      if (nextField) {
        nextField.focus();
      }
    }
  }
  constructor(
    private reset: ResetPasswordService,
    private auth: AuthService,
    private router: Router,
    private msg: NzMessageService
  ) {}

  sendreset() {
    this.reset.sendForgetPassword(this.ForgetPassword).subscribe({
      next: (data) => {
        console.log('reset request : ', data);
        this.msg.success('otp is send to email!');
        this.step = 'resetOtp';
      },
    });
  }
  firstDigit: string = '';
  secondDigit: string = '';
  thirdDigit: string = '';
  fourthDigit: string = '';
  fifthDigit: string = '';
  sixthDigit: string = '';

  otp: string = '';
  Add() {
    this.otp = [
      this.firstDigit,
      this.secondDigit,
      this.thirdDigit,
      this.fourthDigit,
      this.fifthDigit,
      this.sixthDigit,
    ].join('');
  }

  sendVerifyOtp() {
    this.Add();
    const OtpSet = {
      otp: this.otp,
    };
    console.log('otp :', OtpSet.otp);
    this.reset.verifyOtp(OtpSet.otp).subscribe({
      next: (res) => {
        console.log('otp :', res);
        console.log('session:', res.sessionId);
        this.step = 'newPassword';
        this.auth.setToken(res.sessionId);
        this.msg.success('Otp is Correct, Now Change Password !');
      },
      error: (err) => {
        console.log('server error: ', err);
        this.msg.error('invalid otp !');
      },
    });
  }
  back() {
    if (this.step === 'resetOtp') {
      this.step = 'sendOtp';
    } else if ((this.step = 'newPassword')) {
      this.step = 'resetOtp';
    }
  }

  password: string = '';
  resetpassword: string = '';

  SendResetPassword() {
    console.log(
      'firstpassword:',
      this.password,
      'resetpassword',
      this.resetpassword
    );
    if (this.password === this.resetpassword) {
      this.msg.success('both password are same');
      console.log('passed');

      const resetSessionId = this.auth.getToken();
      const payload = {
        sid: resetSessionId,
        password: this.resetpassword,
        newPassword: this.resetpassword,
      };

      this.reset.resetPassword(payload).subscribe({
        next: (res) => {
          this.msg.success('password is updated now login!');
          console.log('res', res);
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.msg.error('Password Must be Greater then 6 !');
          console.log('error: ', err);
        },
      });
    } else {
      console.log('no');
      this.msg.error('both password must be same !');
      this.step = 'newPassword';
    }
  }
}
