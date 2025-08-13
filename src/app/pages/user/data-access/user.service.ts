import {Injectable} from "@angular/core";
import {BaseService} from "@/shared/services/base.service";
import {User} from "@/shared/interfaces/user";

@Injectable({
    providedIn: 'root'
})
export class UserService extends BaseService {
    apiUrl = 'api/user'

    getUsers() {
        return this.http.get<User[]>(`${this.apiUrl}`);
    }

    getUser(id: string) {
        return this.get<User>(`${this.apiUrl}/${id}`);
    }

    getCurrentUser() {
        return this.get<User>(`${this.apiUrl}/me`);
    }

    createUser(user: Partial<User>) {
        return this.post<User>(`${this.apiUrl}`, user);
    }

    updateUser(id: string, user: Partial<Partial<User>>) {
        return this.put<User>(`${this.apiUrl}/${id}`, user);
    }

    deleteUser(id: string) {
        return this.delete<void>(`${this.apiUrl}/${id}`);
    }
}