import { Routes } from '@angular/router';
import { App } from './app';
import { Students } from './students/students/students';
import { StudentComponent } from './students/student/student';
import { CreateStudent } from './students/create-student/create-student';
import { Courses } from './courses/courses/courses';
import { CourseComponent } from './courses/course/course';
import { Departments } from './departments/departments/departments';
import { DepartmentComponent } from './departments/department/department';
import { HomeComponent } from './home/home';
import { ContactComponent } from './contact/contact';
import { NotFoundComponent } from './not-found/not-found';
import { CrudComponent } from './crud/crud';

import { Student } from './_models/student';
import { Course } from './_models/course';
import { Department } from './_models/department';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us' },

  { path: 'students', component: Students, title: 'Students List' },
  { path: 'students/details/:id', component: StudentComponent, title: 'Student Details' },
  { path: 'students/add', component: CreateStudent, title: 'Add Student' },
  { path: 'students/edit/:id', component: StudentComponent, title: 'Edit Student' },
  { path: 'courses', component: Courses, title: 'Courses List' },
  { path: 'courses/details/:id', component: CourseComponent, title: 'Course Details' },
  { path: 'courses/add', component: Courses, title: 'Add Course' },
  { path: 'courses/edit/:id', component: CourseComponent, title: 'Edit Course' },
  { path: 'departments', component: Departments, title: 'Departments List' },
  { path: 'departments/details/:id', component: DepartmentComponent, title: 'Department Details' },
  { path: 'departments/add', component: Departments, title: 'Add Department' },
  { path: 'departments/edit/:id', component: DepartmentComponent, title: 'Edit Department' },
  { path: 'legacy', component: App, title: 'Legacy App' },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found' },
];
