import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from '../authservice/auth.service';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  constructor(private http: HttpClient, private auth: AuthService) {}
  studentUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/home';

  userInfo(): Observable<any> {
    return this.http.get(this.studentUrl);
  }

  StudentSearchUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/search-student';

  searchStudent(data: {
    sid: string;
    column: string;
    value: string;
  }): Observable<any> {
    return this.http.post<any>(`${this.StudentSearchUrl}`, data);
  }

  StudentPostUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/student-reg';
  AddStudent(StudentForm: any): Observable<any> {
    const addSessionId = this.auth.getToken();
    const payload = {
      sid: addSessionId,
      ...StudentForm,
    };

    return this.http
      .post(this.StudentPostUrl, payload)
      .pipe(catchError(this.handleError));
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
  filterPostUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/filter-data';

  filterStudent(filters: {
    sn: string;
    c: string;
    m: string;
  }): Observable<any> {
    const sessionIdForFilter = this.auth.getToken();
    console.log('sessionid being send', sessionIdForFilter);
    const payload = {
      sid: sessionIdForFilter,
      filters: {
        sn: filters.sn || '',
        c: filters.c || '',
        m: filters.m || '',
      },
    };
    console.log('payload', payload);
    return this.http.post<any>(this.filterPostUrl, payload);
  }

  sortStudentUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/sort-data';

  sortStudents(sort?: any): Observable<any> {
    const sortSessionId = this.auth.getToken();
    console.log('sort session id', sortSessionId);
    const payload = {
      sid: sortSessionId,
      column: sort?.column ?? null,
      order: sort?.order ?? null,
    };
    console.log('sending payload', payload);
    return this.http.post<any>(this.sortStudentUrl, payload);
  }

  deleteStudentUrl = 'https://vcq8df4r-9000.inc1.devtunnels.ms/delete-student';

  deleteStudent(studentId: number): Observable<any> {
    const sessionId = this.auth.getToken();
    return this.http.post<any>(this.deleteStudentUrl, {
      sid: sessionId,
      sid2: studentId,
    });
  }
}
