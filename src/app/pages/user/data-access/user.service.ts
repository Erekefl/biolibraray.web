import {Injectable} from "@angular/core";
import {BaseService} from "@/shared/services/base.service";
import {User} from "@/shared/interfaces/user";

@Injectable({
    providedIn: 'root'
})
export class UserService extends BaseService {
    apiUrl = 'api/user'

    getUsers() {
        return this.get<User[]>(`${this.apiUrl}`);
    }

    getUser(id: string) {
        return this.get<User>(`${this.apiUrl}/${id}`);
    }

    getCurrentUser() {
        return this.get<User>(`${this.apiUrl}/me`);
    }
}