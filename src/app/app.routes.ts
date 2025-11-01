import { Routes } from '@angular/router';
import { DataBinding } from './Components/data-binding/data-binding';
import { Directive } from './Components/directive/directive';
import { AtributeDirective } from './Components/atribute-directive/atribute-directive';
import { EmployeeList } from './Components/employee-list/employee-list';
import { Pipe } from './Components/pipe/pipe';
import { Forms } from './Components/forms/forms';
import { ReactiveForms } from './Components/reactive-forms/reactive-forms';
import { GetApi } from './ApiIntegration/get-api/get-api';
import { PostApi } from './ApiIntegration/post-api/post-api';

export const routes: Routes = [

    {
        path: "emp-list",
        component: EmployeeList
    },
    {
        path: "data-binding",
        component: DataBinding
    },
    {
        path: "structural-directive",
        component: Directive
    },
    {
        path: "atribute-directive",
        component: AtributeDirective
    },
    {
        path: "pipe",
        component: Pipe
    },
    {
        path: "form",
        component: Forms
    },
    {
        path: "reactive-form",
        component: ReactiveForms
    },
    {
        path: "get-api",
        component: GetApi
    },
    {
        path: "post-api",
        component: PostApi
    }
];
