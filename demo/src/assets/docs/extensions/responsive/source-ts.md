```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net-dt';
import 'datatables.net-responsive';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-responsive-extension',
  templateUrl: './responsive-extension.component.html',
  imports: [DataTablesModule]
})
export class ResponsiveExtensionComponent {
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName', className: 'none' }
    ],
    // Use this attribute to enable the responsive extension
    responsive: true
  };
}
```
