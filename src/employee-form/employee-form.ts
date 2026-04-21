import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../app/services/employee.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  form!: FormGroup;
  isEdit = false;
  id: any;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name:        ['', Validators.required],
      email:       ['', [Validators.required, Validators.email]],
      role:        ['', Validators.required],
      joiningDate: ['', Validators.required],
    });

    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.isEdit = true;
      this.loading = true;

      this.service.getById(this.id).subscribe({
        next: (emp: any) => {
          if (emp.joiningDate) {
            emp.joiningDate = new Date(emp.joiningDate).toISOString().split('T')[0];
          }
          this.form.patchValue(emp);
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading employee:', err);
          this.loading = false;
          this.toastr.error('Failed to load employee data', 'Error');
        },
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    if (this.isEdit) {
      this.service.updateEmployee(this.id, this.form.value).subscribe({
        next: () => {
          this.loading = false;
          this.toastr.success('Employee updated successfully!', 'Updated');
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          console.error('Error updating employee:', err);
          this.loading = false;
          this.toastr.error('Failed to update employee', 'Error');
        },
      });
    } else {
      this.service.addEmployees(this.form.value).subscribe({
        next: () => {
          this.loading = false;
          this.toastr.success('Employee added successfully!', 'Added');
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          console.error('Error adding employee:', err);
          this.loading = false;
          this.toastr.error('Failed to add employee', 'Error');
        },
      });
    }
  }

  goBack() {
    this.router.navigate(['/employees']);
  }
}
