import {Role} from "@/shared/interfaces/user";

export class RoleUtils {

    static isUser(roles: Role[]): boolean {
        return this.checkForRole('USER', roles);
    }

    static isAdmin(roles: Role[]): boolean {
        return this.checkForRole('ADMIN', roles);
    }

    private static checkForRole(roleName: string, roles: Role[]): boolean {
        if (roles == null) return false;
        return roles.map(i => i.name).includes(roleName);
    }
}