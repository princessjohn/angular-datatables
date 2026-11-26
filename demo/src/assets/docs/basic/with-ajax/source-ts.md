```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-with-ajax',
  templateUrl: './with-ajax.component.html',
  imports: [DataTablesModule]
})
export class WithAjaxComponent {
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };
}
```
