import { SharedModule } from '@/shared/shared.module';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PanelMenuModule } from 'primeng/panelmenu';
import { SidebarModule as PrimeSidebarModule } from 'primeng/sidebar';
import { SidebarComponent } from './sidebar.component';

@NgModule({
  declarations: [SidebarComponent],
  imports: [
    PrimeSidebarModule,
    CommonModule,
    RouterModule,
    ButtonModule,
    SharedModule,
    PanelMenuModule
  ],
  exports: [SidebarComponent]
})
export class SidebarModule {}
