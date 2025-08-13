import {Component, OnInit} from "@angular/core";
import {User} from "@/shared/interfaces/user";
import {UserService} from "@/pages/user/data-access/user.service";
import {Router} from "@angular/router";

@Component({
    selector: 'app-user-list',
    templateUrl: './user-list.component.html',
    styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
    users: User[] = [];

    constructor(
        private service: UserService,
        private router: Router
    ) {}

    ngOnInit() {
        this.service.getUsers().subscribe(users => {
            this.users = users;
        })
    }

    confirmUser(userId: string, event: any) {
        console.log(userId, event);
    }

    onCreate() {
        this.router.navigate(['user', 'add']);
    }

    onUpdate(userId: string) {
        this.router.navigate(['user/edit', userId]);
    }

    onDelete(userId: string) {
        this.service.deleteUser(userId).subscribe(() => {
            this.users = this.users.filter(user => user.id !== userId);
        })
    }
}