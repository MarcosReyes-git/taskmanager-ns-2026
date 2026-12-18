
import { Injectable } from '@angular/core';

export interface Task {
    title: string;
    completed: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class TasksService {

    private tasks: Task[] = [
        { title: 'Estudiar NativeScript', completed: false },
        { title: 'Practicar Angular', completed: true },
        { title: 'Revisar proyecto de GitHub', completed: false }
    ];

    getTasks(): Task[] {
        return this.tasks;
    }

    addTask(title: string): void {
        this.tasks.push({
            title: title,
            completed: false
        });
    }
}
