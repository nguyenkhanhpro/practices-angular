import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {

  @Input() task: any = null;

  @Output() saveTask = new EventEmitter<any>();

  @Output() searchChange = new EventEmitter<string>();

  title = '';
  description = '';

  searchControl = new FormControl('');

  submitForm() {
    const taskData = {
      title: this.title,
      description: this.description
    };

    this.saveTask.emit(taskData);

    this.title = '';
    this.description = '';
  }

  ngOnInit() {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(keyword => {
      this.searchChange.emit(keyword ?? '');
    });
  }
}
