```typescript
import { Component, viewChildren } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-multiple-tables',
  templateUrl: './multiple-tables.component.html',
  imports: [DataTablesModule]
})
export class MultipleTablesComponent {
  private readonly tables = viewChildren(DataTableDirective);

  readonly firstOptions = this.buildOptions('data/data.json');
  readonly secondOptions = this.buildOptions('data/data1.json');

  displayToConsole(): void {
    this.tables().forEach((table, index) => {
      table.dtInstance.then(dtInstance => {
        console.log(`The DataTable ${index} instance ID is: ${dtInstance.table().node().id}`);
      });
    });
  }

  private buildOptions(url: string): Config {
    return {
      ajax: url,
      columns: [
        { title: 'ID', data: 'id' },
        { title: 'First name', data: 'firstName' },
        { title: 'Last name', data: 'lastName' }
      ]
    };
  }
}
```
