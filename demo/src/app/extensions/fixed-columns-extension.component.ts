import { Component } from '@angular/core';
import 'datatables.net-fixedcolumns-dt';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-fixed-columns-extension',
  templateUrl: './fixed-columns-extension.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class FixedColumnsExtensionComponent {
  readonly pageTitle = 'DataTables Fixed Columns extension';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/extensions/fixedcolumns/intro.md',
    html: 'assets/docs/extensions/fixedcolumns/source-html.md',
    ts: 'assets/docs/extensions/fixedcolumns/source-ts.md',
    tsV1: 'assets/docs/extensions/fixedcolumns/source-ts-dtv1.md',
    install: 'assets/docs/extensions/fixedcolumns/installation.md'
  };

  // `any` because the FixedColumns typings do not cover these options.
  readonly dtOptions: any = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      // Repeated so the table is wide enough to scroll.
      ...Array.from({ length: 16 }, () => ({ title: 'Last name', data: 'lastName' }))
    ],
    // FixedColumns needs horizontal scrolling.
    scrollX: true,
    fixedColumns: {
      left: 3,
      right: 0
    }
  };
}
