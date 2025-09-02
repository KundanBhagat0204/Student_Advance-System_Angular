import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  constructor(private http: HttpClient) {}

  signupUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/signup';
  signupPost(SignupForm: any): Observable<any> {
    catchError(this.handleError);
    return this.http.post(this.signupUrl, SignupForm);
  }
  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      console.error('client side error: ', error.error.message);
    } else {
      console.error(
        `Server returned code ${error.status}, body was:`,
        error.error
      );
    }
    return throwError(
      () => new Error('Something went wrong; please try again later.')
    );
  }
}
