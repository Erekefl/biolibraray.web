import { Component } from '@angular/core';

@Component({
  selector: 'app-qr-demo',
  templateUrl: './qr-demo.component.html',
  styleUrls: ['./qr-demo.component.scss']
})
export class QrDemoComponent {
  activeTabIndex = 0;

  onTabChange(event: any): void {
    this.activeTabIndex = event.index;
  }
}
