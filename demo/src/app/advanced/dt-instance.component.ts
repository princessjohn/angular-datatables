import { AfterViewInit, Component, signal, viewChild } from '@angular/core';
import { Config } from 'datatables.net';

import { DataTableDirective } from '../../../../lib';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-dt-instance',
  templateUrl: './dt-instance.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class DtInstanceComponent implements AfterViewInit {
  readonly pageTitle = 'Finding DataTable instance';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/dt-instance/intro.md',
    html: 'assets/docs/advanced/dt-instance/source-html.md',
    ts: 'assets/docs/advanced/dt-instance/source-ts.md',
    tsV1: 'assets/docs/advanced/dt-instance/source-ts-dtv1.md'
  };

  private readonly table = viewChild.required(DataTableDirective);

  protected readonly tableId = signal('');
  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns()
  };

  ngAfterViewInit(): void {
    this.table().dtInstance.then(dtInstance => this.tableId.set(dtInstance.table().node().id));
  }

  protected displayToConsole(): void {
    this.table().dtInstance.then(dtInstance => console.log(dtInstance));
  }
}
