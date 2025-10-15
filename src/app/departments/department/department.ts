import { Component, Input, OnInit } from '@angular/core';
import { Department } from '../../_models/department';
import { DepartmentService } from '../../_services/department';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-department',
  imports: [CardModule],
  templateUrl: './department.html',
  styleUrl: './department.css'
})
export class DepartmentComponent implements OnInit{
  @Input() id!: number;
  department?: Department;
  constructor(public departmentService: DepartmentService){}

  ngOnInit() {
    this.department = this.departmentService.getById(this.id);
    
  }
}
