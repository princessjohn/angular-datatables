```typescript
import { Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Config } from 'datatables.net';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-custom-range-search',
  templateUrl: './custom-range-search.component.html',
  imports: [DataTablesModule, FormField]
})
export class CustomRangeSearchComponent implements OnInit, OnDestroy {
  private readonly table = viewChild.required(DataTableDirective);

  private readonly range = signal({ min: null as number | null, max: null as number | null });
  readonly rangeForm = form(this.range);

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };

  // Keeps a row when its ID, the first column, is inside the range.
  private readonly filterByRange = (_settings: unknown, row: string[]): boolean => {
    const { min, max } = this.range();
    const id = Number(row[0]);
    const open = (bound: number | null): bound is null => bound === null || Number.isNaN(bound);
    return (open(min) || id >= min) && (open(max) || id <= max);
  };

  ngOnInit(): void {
    // DataTables typings do not declare the global `ext` property.
    $.fn['dataTable'].ext.search.push(this.filterByRange);
  }

  ngOnDestroy(): void {
    // The search list is global, so remove exactly the function added above.
    const filters: unknown[] = $.fn['dataTable'].ext.search;
    filters.splice(filters.indexOf(this.filterByRange), 1);
  }

  filterById(event: Event): void {
    event.preventDefault();
    this.table().dtInstance.then(dtInstance => dtInstance.draw());
  }
}
```
