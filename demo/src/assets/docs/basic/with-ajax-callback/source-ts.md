```typescript
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

interface DataTablesResponse {
  data: unknown[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

@Component({
  selector: 'app-with-ajax-callback',
  templateUrl: './with-ajax-callback.component.html',
  imports: [DataTablesModule]
})
export class WithAjaxCallbackComponent {
  private readonly http = inject(HttpClient);

  readonly dtOptions: Config = {
    ajax: (parameters: object, callback) => {
      this.http
        .post<DataTablesResponse>('https://example.com/api/data', parameters)
        .subscribe(response => callback(response));
    },
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };
}
```
