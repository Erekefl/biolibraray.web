import {NgModule} from "@angular/core";
import {RouterModule, Routes} from "@angular/router";
import {UserListComponent} from "@/pages/user/feature/user-list/user-list.component";
import {CardModule} from "primeng/card";
import {TableModule} from "primeng/table";
import {FormsModule} from "@angular/forms";
import {InputSwitchModule} from "primeng/inputswitch";
import {Button} from "primeng/button";
import {TreeTableModule} from "primeng/treetable";
import {TooltipModule} from "primeng/tooltip";

const routes: Routes = [
    {
        path: '',
        component: UserListComponent,
    }
]

@NgModule({
    declarations: [UserListComponent],
    imports: [
        RouterModule.forChild(routes),
        CardModule,
        TableModule,
        FormsModule,
        InputSwitchModule,
        Button,
        TreeTableModule,
        TooltipModule
    ]
})
export class UserModule { }