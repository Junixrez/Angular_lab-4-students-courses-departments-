import { Component, OnInit, OnDestroy } from '@angular/core';
import { CreateDepartment } from '../create-department/create-department';
import { DepartmentService } from '../../_services/department';
import { Department } from '../../_models/department';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-departments',
  imports: [CreateDepartment],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments implements OnInit, OnDestroy {
  departments: Department[] = [];
  private sub?: Subscription;

  constructor(private departmentService: DepartmentService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.departmentService.departments$.subscribe((list) => (this.departments = list));
  }

  deleteDepartment(id: number) {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departmentService.delete(id);
    }
  }

  viewDetails(id: number) {
    this.router.navigate(['/departments/details', id]);
  }

  editDepartment(id: number) {
    this.router.navigate(['/departments/edit', id]);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
