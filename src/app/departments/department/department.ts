import { Component, Input, OnInit } from '@angular/core';
import { DepartmentService } from '../../_services/department';
import { Department } from '../../_models/department';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department',
  imports: [FormsModule],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class DepartmentComponent implements OnInit {
  @Input() id!: number;
  department?: Department;
  isEditMode = false;

  constructor(
    public departmentService: DepartmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.id || +this.route.snapshot.paramMap.get('id')!;
    this.department = this.departmentService.getById(id);
  }

  save() {
    if (this.department) {
      if (this.isEditMode) {
        this.departmentService.update(this.department);
        this.router.navigate(['/departments']);
      }
    }
  }

  cancel() {
    this.router.navigate(['/departments']);
  }
}
