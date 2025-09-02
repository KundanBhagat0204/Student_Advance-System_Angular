import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class LoginServiceService {
  url = 'https://vcq8df4r-9000.inc1.devtunnels.ms/login';
  constructor(private http: HttpClient) {}

  checkUser(email: string, password: string): Observable<any> {
    return this.http.post<{ token: string }>(`${this.url}`, {
      email,
      password,
    });
  }
}
