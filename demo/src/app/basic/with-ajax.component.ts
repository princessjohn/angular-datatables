import { Component } from '@angular/core';
import { Config } from 'datatables.net';

import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-with-ajax',
  templateUrl: './with-ajax.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class WithAjaxComponent {
  readonly pageTitle = 'Quickstart';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/with-ajax/intro.md',
    html: 'assets/docs/basic/with-ajax/source-html.md',
    ts: 'assets/docs/basic/with-ajax/source-ts.md',
    tsV1: 'assets/docs/basic/with-ajax/source-ts-dtv1.md'
  };

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns()
  };
}
