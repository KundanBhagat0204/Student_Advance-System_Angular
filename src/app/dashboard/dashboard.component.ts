import { Component } from '@angular/core';
import { StudentService } from '../service/student.service';
import { NgForm } from '@angular/forms';
import { NzTableSortOrder, NzTableSortFn } from 'ng-zorro-antd/table';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../authservice/auth.service';

interface Student {
  sid: number;
  sn: string;
  c: string;
  m: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  constructor(
    private serve: StudentService,
    private msgService: NzMessageService,
    private auth: AuthService
  ) {}
  tableData: Student[] = [];
  filteredList: any[] = [];
  isSpin = false;
  ngOnInit() {
    this.loadStudent();
  }
  loadStudent(sort?: any) {
    this.isSpin = true;
    const requst$ = sort
      ? this.serve.sortStudents(sort)
      : this.serve.userInfo();
    setTimeout(() => {
      requst$.subscribe((Studentdata) => {
        this.tableData = Studentdata.data;
        this.filteredList = [...this.tableData];
        console.log(Studentdata);
        this.isSpin = false;
        console.log('Sample user object:', this.tableData[0]);
      });
    }, 200);
  }

  // sortId = (a: any, b: any) => a.sid - b.sid;

  // sortName = (a: any, b: any) => a.sn.localeCompare(b.sn);

  // sortClass = (a: string | any, b: any) => a.c.localeCompare(b.c);

  // sortMarks = (a: any, b: any) => a.m - b.m;

  // onSort(sort: { key: string; value: NzTableSortOrder | null }): void {
  //   if (sort.value) {
  //     const backSort = {
  //       column: sort.key,
  //       order: sort.value === 'ascend' ? 'ASC' : 'DESC',
  //     };
  //     console.log('Sorting Json:', backSort);
  //     this.loadStudent(backSort);
  //   } else {
  //     this.loadStudent();
  //   }
  // }

  // ngOnInit() {
  //   this.loadStudent();
  // }

  // loadStudent(sort?: any) {
  //   // this.isSpin = true;

  //   const request$ = sort
  //     ? this.serve.sortStudents(sort)
  //     : this.serve.userInfo();

  //   request$.subscribe({
  //     next: (Studentdata: any) => {
  //       this.tableData = Studentdata.data;
  //       this.filteredList = [...this.tableData];
  //       console.log('Full student data:', this.tableData);
  //       console.log('Sample student:', this.tableData[0]);
  //       this.isSpin = false;
  //     },
  //     error: (err) => {
  //       console.error('Error fetching students:', err);
  //       this.isSpin = false;
  //     },
  //   });
  // }

  onSortAuto(sortOrder: NzTableSortOrder | null, columnKey: string) {
    if (sortOrder) {
      this.loadStudent({
        sid: this.auth.getToken(),
        column: columnKey,
        order: sortOrder === 'ascend' ? 'ASC' : 'DESC',
      });
    } else {
      this.loadStudent();
    }
  }

  isVisible = false;
  showDrawer() {
    this.isVisible = true;
  }
  closeDrawer() {
    this.isVisible = false;
  }

  StudentFormDetails = {
    studentName: '',
    studentClass: '',
    marks: '',
  };
  AddStudents() {
    this.serve.AddStudent(this.StudentFormDetails).subscribe((data: any) => {
      console.log('student added successfully', data);
    });
    console.log('pass');
  }
  showAlert: boolean = false;
  NotFoundAlert: boolean = false;
  searchColumn: 'sid' | 'sn' | 'c' | 'm' = 'sn';
  SearchStudent() {
    const searchSessionId = this.auth.getToken();
    if (!searchSessionId) {
      console.error('Session ID is missing!');
      this.showAlert = true;
      return;
    }
    const searchValue = this.SearchData?.name?.trim();
    if (!searchValue) {
      this.showAlert = true;
      this.filteredList = [...this.tableData];
      console.warn('search value is empty');
      return;
    }
    this.showAlert = false;
    const body = {
      sid: searchSessionId,
      column: this.searchColumn,
      value: searchValue,
    };
    console.log('sending body', body);
    this.serve.searchStudent(body).subscribe({
      next: (res: any) => {
        if (res.success && Array.isArray(res.data)) {
          this.tableData = res.data.map((student: any) => ({
            sid: student.sid,
            sn: student.sn,
            c: student.c,
            m: student.m,
          }));
          console.log('api success', res);
          this.NotFoundAlert = this.tableData.length === 0;
        } else {
          this.tableData = [];
          this.NotFoundAlert = true;
        }
        // console.log('api success', res);
        // this.filteredList = Array.isArray(res.data) ? res.data : [];
        // this.NotFoundAlert = this.filteredList.length === 0;
        // console.log(res);
        // if (studentName.error) {
        //   this.filteredList = [];
        //   this.NotFoundAlert = true;
        // } else {
        //   this.NotFoundAlert = false;
        // }
      },
      error: (err) => {
        console.error('Api Error', err);

        this.filteredList = [];
        this.NotFoundAlert = true;
      },
    });
    console.log('name');
  }

  Add(item: NgForm) {
    if (item.valid) {
      this.StudentFormDetails = item.value;
      console.log('Form Data:', this.StudentFormDetails);
      console.log(item);
      // console.log(this.StudentFormDetails);
      this.AddStudents();
      item.resetForm();
      this.closeDrawer();
      this.serve.userInfo().subscribe((data) => {
        this.tableData = data.data;
        console.log(data);
      });
    }
  }

  SearchData = {
    name: '',
  };

  // filterUsers() {}

  showForm: boolean = false;

  showFilterForm() {
    this.showForm = !this.showForm;
  }

  FilterForm = {
    sn: '',
    c: '',
    m: '',
  };

  // student: any[] = [];

  onSubmit() {
    const filters = {
      sn: this.FilterForm.sn || '',
      c: this.FilterForm.c || '',
      m: this.FilterForm.m || '',
    };

    // if (this.FilterForm.sn) {
    //   filters = { column: 'sn', value: this.FilterForm.sn };
    // } else if (this.FilterForm.c) {
    //   filter = { column: 'c', value: this.FilterForm.c };
    // } else if (this.FilterForm.m) {
    //   filter = { column: 'm', value: this.FilterForm.m };
    // }

    // if (filter) {
    this.serve.filterStudent(filters).subscribe((res) => {
      if (res.success && res.data) {
        this.tableData = res.data.map((student: any) => ({
          sid: student.sid,
          sn: student.sn,
          c: student.c,
          m: student.m,
        }));
        console.log('filter Data', this.tableData);
      } else {
        this.tableData = [];
        console.log('No Filter Selected');
      }
    });
    // } else {

    // }
  }

  Delete(studentId: number) {
    this.serve.deleteStudent(studentId).subscribe({
      next: () => {
        this.msgService.success('Student deleted SuccessFully!');
        this.loadStudent();
        this.tableData = this.tableData.filter(
          (students) => students.sid !== studentId
        );
      },
      error: () => {
        this.msgService.error('failed to delete student');
      },
    });
  }
}
