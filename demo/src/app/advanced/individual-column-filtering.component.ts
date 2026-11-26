import { Component, viewChild } from '@angular/core';
import { Config } from 'datatables.net';

import { DataTableDirective } from '../../../../lib';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-individual-column-filtering',
  templateUrl: './individual-column-filtering.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class IndividualColumnFilteringComponent {
  readonly pageTitle = 'Individual column searching';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/indi-col-filter/intro.md',
    html: 'assets/docs/advanced/indi-col-filter/source-html.md',
    ts: 'assets/docs/advanced/indi-col-filter/source-ts.md',
    tsV1: 'assets/docs/advanced/indi-col-filter/source-ts-dtv1.md'
  };

  private readonly table = viewChild.required(DataTableDirective);

  protected readonly filters = [
    { name: 'search-id', label: 'Search ID' },
    { name: 'search-first-name', label: 'Search first name' },
    { name: 'search-last-name', label: 'Search last name' }
  ];

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns()
  };

  protected searchColumn(index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.table().dtInstance.then(dtInstance => {
      const column = dtInstance.column(index);
      if (column.search() !== value) {
        column.search(value).draw();
      }
    });
  }
}
