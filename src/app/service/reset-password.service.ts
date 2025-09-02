import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../authservice/auth.service';

@Injectable({
  providedIn: 'root',
})
export class ResetPasswordService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  forgetUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/forgot-password';

  sendForgetPassword(username: any): Observable<any> {
    return this.http.post<any>(this.forgetUrl, username);
  }

  verifyOtpUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/verify-otp';
  verifyOtp(otp: any): Observable<any> {
    return this.http.post<any>(this.verifyOtpUrl, { otp });
  }

  resetPasswordUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/reset-password';

  resetPassword(payload: any): Observable<any> {
    // const resetSessionId = this.auth.getToken();

    return this.http.post<any>(this.resetPasswordUrl, payload);
  }
}
