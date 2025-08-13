import {Component, EventEmitter, inject, OnInit, Output, signal} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { SideBarConstants } from './sidebar.constants';
import {UserService} from "@/pages/user/data-access/user.service";
import {Role} from "@/shared/interfaces/user";

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Output() visibilityChange = new EventEmitter<boolean>();
  readonly userService = inject(UserService);
  sidebarVisible = true;
  appVersion: string = '1.0.0';
  items = signal<MenuItem[]>([]);

    ngOnInit(): void {
        let roles: Role[] = [];

        this.userService.getCurrentUser().subscribe(user => {
            if (user) {
                roles = user.roles || [];
            }
            this.items.set(SideBarConstants.getMenuItems(roles));
        });
    }


  showSidebar(): void {
    this.sidebarVisible = true;
    this.visibilityChange.emit(this.sidebarVisible);
  }

  hideSidebar(): void {
    this.sidebarVisible = false;
    this.visibilityChange.emit(this.sidebarVisible);
  }

  emitVisibilityChange(visible: boolean) {
    this.sidebarVisible = visible;
    this.visibilityChange.emit(this.sidebarVisible);
  }
}
