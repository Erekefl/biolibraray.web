import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { SideBarConstants } from './sidebar.constants';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Output() visibilityChange = new EventEmitter<boolean>();

  sidebarVisible = true;
  appVersion: string = '1.0.0';
  items = signal<MenuItem[]>([]);

  ngOnInit(): void {
    this.items.set(SideBarConstants.getMenuItems());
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
