import { MenuItem } from 'primeng/api';
import {RoleUtils} from "@/shared/utils/role-utils";
import {Role} from "@/shared/interfaces/user";

export class SideBarConstants {
  public static getMenuItems(roles: Role[] = []): MenuItem[]{
    return [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: ['/home']
      },
      {
        label: 'Users',
        icon: 'pi pi-users',
        routerLink: ['/user'],
      },
      {
        label: 'QR Demo',
        icon: 'pi pi-qrcode',
        routerLink: ['/qr-demo'],
      }
    ];
  }
}
