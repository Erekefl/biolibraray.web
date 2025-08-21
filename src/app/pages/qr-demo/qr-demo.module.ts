import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { QrDemoComponent } from './qr-demo.component';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TabViewModule } from 'primeng/tabview';
import { QrKioskComponent } from '../../shared/components/qr-kiosk/qr-kiosk.component';
import { QrScannerComponent } from '../../shared/components/qr-scanner/qr-scanner.component';

const routes: Routes = [
  {
    path: '',
    component: QrDemoComponent
  }
];

@NgModule({
  declarations: [QrDemoComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    CardModule,
    ButtonModule,
    TabViewModule,
    QrKioskComponent,
    QrScannerComponent
  ]
})
export class QrDemoModule {}
