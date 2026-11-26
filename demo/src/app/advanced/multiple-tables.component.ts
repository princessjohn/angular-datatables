import { Component, viewChildren } from '@angular/core';
import { Config } from 'datatables.net';

import { DataTableDirective } from '../../../../lib';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-multiple-tables',
  templateUrl: './multiple-tables.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class MultipleTablesComponent {
  readonly pageTitle = 'Multiple tables in the same page';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/multiple-tables/intro.md',
    html: 'assets/docs/advanced/multiple-tables/source-html.md',
    ts: 'assets/docs/advanced/multiple-tables/source-ts.md',
    tsV1: 'assets/docs/advanced/multiple-tables/source-ts-dtv1.md'
  };

  readonly tables = viewChildren(DataTableDirective);

  readonly firstOptions: Config = { ajax: 'data/data.json', columns: personColumns() };
  readonly secondOptions: Config = { ajax: 'data/data1.json', columns: personColumns() };

  protected displayToConsole(): void {
    this.tables().forEach((table, index) => {
      table.dtInstance.then(dtInstance => {
        console.log(`The DataTable ${index} instance ID is: ${dtInstance.table().node().id}`);
      });
    });
  }
}
