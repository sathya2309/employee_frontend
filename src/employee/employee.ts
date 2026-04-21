import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../app/services/employee.service';
import { CommonModule } from '@angular/common';
import { debounceTime } from 'rxjs';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, ReactiveFormsModule, MatPaginatorModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class EmployeeList implements OnInit {

  employees: any[] = [];
  loading = false;

  page = 1;
  limit = 5;
  totalitems = 0;

  search = new FormControl('');
  sortBy = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadEmployees();

    this.search.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => {
        this.page = 1;
        this.loadEmployees(value || '');
      });
  }

  loadEmployees(search: string = '') {
    this.loading = true;

    this.service.getEmployees(this.page, this.limit, search, this.sortBy, this.sortOrder)
      .subscribe({
        next: (res: any) => {
          this.employees = res.data;
          this.totalitems = res.total;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading employees:', err);
          this.loading = false;
          this.toastr.error('Failed to load employees', 'Error');
        }
      });
  }

  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    this.loadEmployees(this.search.value || '');
  }

  sort(column: string) {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.page = 1;
    this.loadEmployees(this.search.value || '');
  }

  add() {
    this.router.navigate(['/add']);
  }

  edit(emp: any) {
    this.router.navigate(['/edit', emp._id]);
  }

  delete(id: any) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.loading = true;
      this.service.deleteEmployee(id).subscribe({
        next: () => {
          this.toastr.success('Employee deleted successfully!', 'Deleted');
          this.loadEmployees(this.search.value || '');
        },
        error: (err) => {
          console.error('Error deleting employee:', err);
          this.loading = false;
          this.toastr.error('Failed to delete employee', 'Error');
        }
      });
    }
  }
}
