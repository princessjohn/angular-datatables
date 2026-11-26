```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-with-options',
  templateUrl: './with-options.component.html',
  imports: [DataTablesModule]
})
export class WithOptionsComponent {
  readonly dtOptions: Config = {
    pagingType: 'full_numbers'
  };
}
```
