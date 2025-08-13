import {NgModule} from "@angular/core";
import {RouterModule, Routes} from "@angular/router";
import {UserListComponent} from "@/pages/user/feature/user-list/user-list.component";
import {CardModule} from "primeng/card";
import {TableModule} from "primeng/table";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {InputSwitchModule} from "primeng/inputswitch";
import {Button} from "primeng/button";
import {TreeTableModule} from "primeng/treetable";
import {TooltipModule} from "primeng/tooltip";
import {UserFormComponent} from "@/pages/user/feature/user-form/user-form.component";
import {InputTextModule} from "primeng/inputtext";
import {NgClass, NgIf} from "@angular/common";
import {FileUploadComponent} from "@/shared/ui/file-uploader/file-upload.component";

const routes: Routes = [
    {
        path: '',
        component: UserListComponent,
    },
    {
        path: 'edit/:id',
        component: UserFormComponent,
    },
    {
        path: 'add',
        component: UserFormComponent,
    }
]

@NgModule({
    declarations: [
        UserListComponent,
        UserFormComponent,
    ],
    imports: [
        RouterModule.forChild(routes),
        CardModule,
        TableModule,
        FormsModule,
        InputSwitchModule,
        Button,
        TreeTableModule,
        TooltipModule,
        ReactiveFormsModule,
        InputTextModule,
        NgClass,
        NgIf,
        FileUploadComponent
    ]
})
export class UserModule { }