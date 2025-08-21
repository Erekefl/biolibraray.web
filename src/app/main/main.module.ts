import { HeaderModule } from '@/shared/components/header/header.module';
import { SidebarModule } from '@/shared/components/sidebar/sidebar.module';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main.component';


const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: 'home',
        loadChildren: () =>
          import('../pages/home/home.module').then(m => m.HomeModule)
      },
      {
        path: 'user',
        loadChildren: () => import('../pages/user/user.module').then(m => m.UserModule)
      },
      {
        path: 'qr-demo',
        loadChildren: () => import('../pages/qr-demo/qr-demo.module').then(m => m.QrDemoModule)
      }
    ]
  }
];

@NgModule({
  declarations: [MainComponent],
  imports: [
    SidebarModule,
    CommonModule,
    HeaderModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class MainModule {}
