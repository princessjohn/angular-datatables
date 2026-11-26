```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import 'datatables.net-select';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-select-extension',
  templateUrl: './select-extension.component.html',
  imports: [DataTablesModule]
})
export class SelectExtensionComponent {
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ],
    // Use this attribute to enable the select extension
    select: true
  };
}
```
