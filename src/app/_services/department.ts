import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Department } from '../_models/department';

const STORAGE_KEY = 'app_departments_v1';

function readFromStorage(): Department[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Department[];
  } catch (e) {
    console.warn('Failed to read departments from storage', e);
    return null;
  }
}

function writeToStorage(items: Department[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to write departments to storage', e);
  }
}

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private _departments: Department[] = [
    { id: 1, name: 'IT' },
    { id: 2, name: 'HR' },
    { id: 3, name: 'M' },
  ];

  private departmentsSubject = new BehaviorSubject<Department[]>(
    readFromStorage() ?? [...this._departments]
  );
  departments$: Observable<Department[]> = this.departmentsSubject.asObservable();

  getAll(): Department[] {
    return [...this.departmentsSubject.getValue()];
  }

  getDepartmentsCounts(): number {
    return this.departmentsSubject.getValue().length;
  }

  getById(id: number): Department | undefined {
    return this.departmentsSubject.getValue().find((x) => x.id === id);
  }

  add(department: Department) {
    const items = this.departmentsSubject.getValue();
    const maxId = items.length ? Math.max(...items.map((d) => d.id)) : 0;
    const id = (department as any).id ? department.id : maxId + 1;
    const toAdd: Department = { id, name: department.name };
    const next = [...items, toAdd];
    writeToStorage(next);
    this.departmentsSubject.next(next);
    return toAdd;
  }

  update(department: Department) {
    const items = this.departmentsSubject.getValue();
    const index = items.findIndex((d) => d.id === department.id);
    if (index !== -1) {
      const next = [...items];
      next[index] = department;
      writeToStorage(next);
      this.departmentsSubject.next(next);
    }
  }

  delete(id: number) {
    const next = this.departmentsSubject.getValue().filter((d) => d.id !== id);
    writeToStorage(next);
    this.departmentsSubject.next(next);
  }
}
