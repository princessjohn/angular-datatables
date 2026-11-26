```typescript
import { AfterViewInit, Component, OnDestroy, viewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

// The options type that the `datatable` directive accepts.
type ADTSettings = DataTableDirective['dtOptions'];

@Component({
  selector: 'app-rerender',
  templateUrl: './rerender.component.html',
  imports: [DataTablesModule]
})
export class RerenderComponent implements AfterViewInit, OnDestroy {
  private readonly table = viewChild.required(DataTableDirective);

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };
  readonly dtTrigger = new Subject<ADTSettings>();

  ngAfterViewInit(): void {
    this.dtTrigger.next(this.dtOptions);
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  rerender(): void {
    this.table().dtInstance.then(dtInstance => {
      // Destroy the table first, then trigger a new render.
      dtInstance.destroy();
      this.dtTrigger.next(this.dtOptions);
    });
  }
}
```
