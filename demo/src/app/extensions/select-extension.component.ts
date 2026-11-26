import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import 'datatables.net-select';

import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-select-extension',
  templateUrl: './select-extension.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class SelectExtensionComponent {
  readonly pageTitle = 'DataTables Select extension';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/extensions/select/intro.md',
    html: 'assets/docs/extensions/select/source-html.md',
    ts: 'assets/docs/extensions/select/source-ts.md',
    tsV1: 'assets/docs/extensions/select/source-ts-dtv1.md',
    install: 'assets/docs/extensions/select/installation.md',
    installV1: 'assets/docs/extensions/select/installation-dtv1.md'
  };

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns(),
    // Use this attribute to enable the select extension
    select: true
  };
}
