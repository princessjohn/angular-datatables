```typescript
import { AfterViewInit, Component, signal, viewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-dt-instance',
  templateUrl: './dt-instance.component.html',
  imports: [DataTablesModule]
})
export class DtInstanceComponent implements AfterViewInit {
  private readonly table = viewChild.required(DataTableDirective);

  readonly tableId = signal('');
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };

  ngAfterViewInit(): void {
    this.table().dtInstance.then(dtInstance => this.tableId.set(dtInstance.table().node().id));
  }

  displayToConsole(): void {
    this.table().dtInstance.then(dtInstance => console.log(dtInstance));
  }
}
```
