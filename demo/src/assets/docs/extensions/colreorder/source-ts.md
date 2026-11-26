```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import 'datatables.net-colreorder';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-colreorder-extension',
  templateUrl: './colreorder-extension.component.html',
  imports: [DataTablesModule]
})
export class ColreorderExtensionComponent {
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'No move me!', data: 'id' },
      { title: 'Try to move me!', data: 'firstName' },
      { title: 'You cannot move me! *evil laugh*', data: 'lastName' }
    ],
    dom: 'Rt',
    // Use this attribute to enable colreorder
    colReorder: {
      columns: ':nth-child(2)'
    }
  };
}
```
