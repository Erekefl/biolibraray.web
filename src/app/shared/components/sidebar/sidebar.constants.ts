import { MenuItem } from 'primeng/api';

export class SideBarConstants {
  static getMenuItems(): MenuItem[] {
    return [
      {
        label: 'Home',
        icon: 'pi pi-home',
        routerLink: ['/home']
      },
      {
        label: 'Users',
        icon: 'pi pi-users',
        routerLink: ['/user']
      }
    ];
  }
}
