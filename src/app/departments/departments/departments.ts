import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../_services/department';
import { Department } from '../../_models/department';
import { CreateDepartment } from "../create-department/create-department";
import { DepartmentComponent } from "../department/department";

@Component({
  selector: 'app-departments',
  imports: [CreateDepartment, DepartmentComponent],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
  providers: [DepartmentService]
})
export class Departments implements OnInit{
  departments: Department[] = []
    constructor(private departmentService: DepartmentService){}
  
    ngOnInit(): void {
      this.departments = this.departmentService.getAll();
    }
}
