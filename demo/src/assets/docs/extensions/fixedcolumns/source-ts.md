```typescript
import { Component } from '@angular/core';
import 'datatables.net-fixedcolumns-dt';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-fixed-columns-extension',
  templateUrl: './fixed-columns-extension.component.html',
  imports: [DataTablesModule]
})
export class FixedColumnsExtensionComponent {
  // `any` because the FixedColumns typings do not cover these options.
  readonly dtOptions: any = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      // Repeated so the table is wide enough to scroll.
      ...Array.from({ length: 16 }, () => ({ title: 'Last name', data: 'lastName' }))
    ],
    // FixedColumns needs horizontal scrolling.
    scrollX: true,
    fixedColumns: {
      left: 3,
      right: 0
    }
  };
}
```
