import { Component } from '@angular/core';
import { DepartmentService } from '../../_services/department';
import { Department } from '../../_models/department';
import { FormsModule } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-create-department',
  imports: [FormsModule, InputTextModule, ButtonModule],
  templateUrl: './create-department.html',
  styleUrl: './create-department.css'
})
export class CreateDepartment {
  department: Department = {id: 0, name: ""};
  
    constructor(private departmentService: DepartmentService){}
  
    onSubmit() {
      if(this.department.name !== ""){
        this.departmentService.add({
          id: this.departmentService.getDepartmentsCounts() + 1,
          name: this.department.name
        }); 
  
        this.department.name = "";
      }
    }
}
