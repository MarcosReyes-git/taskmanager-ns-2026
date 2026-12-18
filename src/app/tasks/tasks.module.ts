
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
    NativeScriptCommonModule,
    NativeScriptFormsModule
} from '@nativescript/angular';

import { TasksRoutingModule } from './tasks-routing.module';
import { TasksComponent } from './task-list/tasks.component';
import { TaskFormComponent } from './task-form/task-form.component';

@NgModule({
    declarations: [
        TasksComponent,
        TaskFormComponent
    ],
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule,
        TasksRoutingModule
    ],
    schemas: [NO_ERRORS_SCHEMA]
})
export class TasksModule { }
