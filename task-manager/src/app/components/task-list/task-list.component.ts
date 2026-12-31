import { Component } from '@angular/core';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {

  tasks: any[] = [];

  constructor(private taskService: TaskService) {}

  onSearch(keyword: string) {
    console.log('Từ khóa nhận được:', keyword);

    this.taskService.searchTasks(keyword).subscribe(result => {
      console.log('Kết quả API:', result);
      this.tasks = result;
    });
  }
}
