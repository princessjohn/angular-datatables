```typescript
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Config } from 'datatables.net';
import { firstValueFrom } from 'rxjs';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-load-dt-options-with-promise',
  templateUrl: './load-dt-options-with-promise.component.html',
  imports: [DataTablesModule]
})
export class LoadDtOptionsWithPromiseComponent {
  // The `datatable` directive waits for this promise before it builds the table.
  readonly dtOptions: Promise<Config> = firstValueFrom(
    inject(HttpClient).get<Config>('data/dtOptions.json')
  );
}
```
