import { Component, OnInit } from '@angular/core';
import { TaskService } from '../service/task.service';
@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TaskComponent implements OnInit {
  title: string = 'Arabi';
  count: number = 0;
  listTasks={};
  constructor(private taskService: TaskService) {}

  incrementCount() {
    this.count++;
  }
  re
  getTaskData() {
    return this.taskService.getTasks().subscribe((data) => {
      this.listTasks=data;
    });
  }
  ngOnInit(): void {}
}
