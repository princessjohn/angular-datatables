```typescript
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

interface Person {
  id: number;
  firstName: string;
  lastName: string;
}

interface DataTablesResponse {
  data: Person[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

@Component({
  selector: 'app-server-side-angular-way',
  templateUrl: './server-side-angular-way.component.html',
  imports: [DataTablesModule]
})
export class ServerSideAngularWayComponent {
  private readonly http = inject(HttpClient);

  readonly persons = signal<Person[]>([]);

  readonly dtOptions: Config = {
    pagingType: 'full_numbers',
    pageLength: 2,
    serverSide: true,
    processing: true,
    ajax: (parameters: object, callback) => {
      this.http
        .post<DataTablesResponse>('https://example.com/api/data', parameters)
        .subscribe(response => {
          this.persons.set(response.data);
          // Angular renders the rows, so DataTables receives none.
          callback({ ...response, data: [] });
        });
    },
    columns: [{ data: 'id' }, { data: 'firstName' }, { data: 'lastName' }]
  };
}
```
