
import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { TasksService } from '../tasks.service';

@Component({
    selector: 'ns-task-form',
    standalone: false,
    templateUrl: './task-form.component.html'
})
export class TaskFormComponent {

    taskTitle = '';

    constructor(
        private router: RouterExtensions,
        private tasksService: TasksService
    ) { }

    saveTask() {
        if (!this.taskTitle.trim()) {
            return;
        }

        this.tasksService.addTask(this.taskTitle.trim());

        this.router.back();
    }

    goBack() {
        this.router.back();
    }
}
