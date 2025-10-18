import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface CrudItem {
  id: number;
  [key: string]: any;
}

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css',
})
export class CrudComponent {
  @Input() items: CrudItem[] = [];
  @Input() itemType: string = 'Item';
  @Input() fields: { key: string; label: string; type: string }[] = [];
  @Input() showCreate: boolean = true;
  @Input() showUpdate: boolean = true;
  @Input() showDelete: boolean = true;
  @Input() showRead: boolean = true;

  @Output() onCreate = new EventEmitter<CrudItem>();
  @Output() onUpdate = new EventEmitter<CrudItem>();
  @Output() onDelete = new EventEmitter<number>();
  @Output() onRead = new EventEmitter<CrudItem>();

  isCreating = false;
  isEditing = false;
  editingItem: CrudItem | null = null;
  newItem: any = {};

  startCreate() {
    this.isCreating = true;
    this.isEditing = false;
    this.editingItem = null;
    this.newItem = {};
  }

  startEdit(item: CrudItem) {
    this.isEditing = true;
    this.isCreating = false;
    this.editingItem = { ...item };
    this.newItem = { ...item };
  }

  cancel() {
    this.isCreating = false;
    this.isEditing = false;
    this.editingItem = null;
    this.newItem = {};
  }

  save() {
    if (this.isCreating) {
      const newId = Math.max(...this.items.map((i) => i.id), 0) + 1;
      const itemToCreate = { ...this.newItem, id: newId };
      this.onCreate.emit(itemToCreate);
    } else if (this.isEditing && this.editingItem) {
      const itemToUpdate = { ...this.newItem, id: this.editingItem.id };
      this.onUpdate.emit(itemToUpdate);
    }
    this.cancel();
  }

  deleteItem(id: number) {
    if (confirm(`Are you sure you want to delete this ${this.itemType.toLowerCase()}?`)) {
      this.onDelete.emit(id);
    }
  }

  viewItem(item: CrudItem) {
    this.onRead.emit(item);
  }
}
