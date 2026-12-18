
import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { TasksComponent } from './task-list/tasks.component';
import { TaskFormComponent } from './task-form/task-form.component';

const routes: Routes = [
    {
        path: '',
        component: TasksComponent
    },
    {
        path: 'new',
        component: TaskFormComponent
    }
];

@NgModule({
    imports: [NativeScriptRouterModule.forChild(routes)],
    exports: [NativeScriptRouterModule]
})
export class TasksRoutingModule { }
