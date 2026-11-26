import { Component } from '@angular/core';
import { Config } from 'datatables.net';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-with-options',
  templateUrl: './with-options.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class WithOptionsComponent {
  readonly pageTitle = 'With Options';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/with-options/intro.md',
    html: 'assets/docs/basic/with-options/source-html.md',
    ts: 'assets/docs/basic/with-options/source-ts.md',
    tsV1: 'assets/docs/basic/with-options/source-ts-dtv1.md'
  };

  readonly dtOptions: Config = {
    pagingType: 'full_numbers'
  };
}
