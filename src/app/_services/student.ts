import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../_models/student';

const STORAGE_KEY = 'app_students_v1';

function readFromStorage(): Student[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Student[];
  } catch (e) {
    console.warn('Failed to read students from storage', e);
    return null;
  }
}

function writeToStorage(items: Student[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to write students to storage', e);
  }
}

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private _students: Student[] = [
    { id: 1, name: 'Moaz' },
    { id: 2, name: 'Elsayed' },
    { id: 3, name: 'Ali' },
  ];

  private studentsSubject = new BehaviorSubject<Student[]>(
    readFromStorage() ?? [...this._students]
  );
  students$: Observable<Student[]> = this.studentsSubject.asObservable();

  getAll(): Student[] {
    return [...this.studentsSubject.getValue()];
  }

  getStudentsCounts(): number {
    return this.studentsSubject.getValue().length;
  }

  getById(id: number): Student | undefined {
    return this.studentsSubject.getValue().find((x) => x.id === id);
  }

  add(student: Student) {
    const items = this.studentsSubject.getValue();
    const maxId = items.length ? Math.max(...items.map((s) => s.id)) : 0;
    const id = (student as any).id ? student.id : maxId + 1;
    const toAdd: Student = { id, name: student.name };
    const next = [...items, toAdd];
    writeToStorage(next);
    this.studentsSubject.next(next);
    return toAdd;
  }

  update(student: Student) {
    const items = this.studentsSubject.getValue();
    const index = items.findIndex((s) => s.id === student.id);
    if (index !== -1) {
      const next = [...items];
      next[index] = student;
      writeToStorage(next);
      this.studentsSubject.next(next);
    }
  }

  delete(id: number) {
    const next = this.studentsSubject.getValue().filter((s) => s.id !== id);
    writeToStorage(next);
    this.studentsSubject.next(next);
  }
}
