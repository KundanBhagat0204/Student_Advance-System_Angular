import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../authservice/auth.service';
@Injectable({
  providedIn: 'root',
})
export class LogoutService {
  logoutUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/logout';
  constructor(private http: HttpClient, private auth: AuthService) {}
  // loginoutDetails(sid: string): Observable<any> {
  //   const token = this.auth.getToken();
  //   console.log(token);
  //   const headers = new HttpHeaders().set('Authorization', sid);
  //   console.log('Sending SID in header:', sid);
  //   return this.http.post<any>(this.logoutUrl, {}, { headers });
  // }
  loginoutDetails(sid: string): Observable<any> {
    const body = { sid }; // request body
    return this.http.post<any>(this.logoutUrl, body);
  }
}
