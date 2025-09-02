import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { LoginServiceService } from './service/login-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Student';
  constructor(private router: Router) {}

  // ngOnInit() {
  //   this.http.userInfo().subscribe((data) => {
  //     console.log(data);
  //   });
  // }
}
