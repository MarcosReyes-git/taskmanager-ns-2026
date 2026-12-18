
import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { isAndroid } from '@nativescript/core';
import { TasksService, Task } from '../tasks.service';

@Component({
    selector: 'ns-tasks',
    standalone: false,
    templateUrl: './tasks.component.html',
    styleUrls: ['./tasks.component.css']
})
export class TasksComponent {

    tasks: Task[];
    platformMessage = '';

    constructor(
        private router: RouterExtensions,
        private tasksService: TasksService
    ) {
        this.tasks = this.tasksService.getTasks();

        // Asignación exclusiva para Android
        if (isAndroid) {
            this.platformMessage = 'Aplicación ejecutándose en Android';
        }
    }

    openForm() {
        this.router.navigate(['/tasks/new']);
    }
}
