```typescript
import { Component, viewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-individual-column-filtering',
  templateUrl: './individual-column-filtering.component.html',
  imports: [DataTablesModule]
})
export class IndividualColumnFilteringComponent {
  private readonly table = viewChild.required(DataTableDirective);

  readonly filters = ['Search ID', 'Search first name', 'Search last name'];

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };

  searchColumn(index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.table().dtInstance.then(dtInstance => {
      const column = dtInstance.column(index);
      if (column.search() !== value) {
        column.search(value).draw();
      }
    });
  }
}
```
