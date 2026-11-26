import { Component } from '@angular/core';
import { Config } from 'datatables.net-dt';
import 'datatables.net-responsive';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-responsive-extension',
  templateUrl: './responsive-extension.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class ResponsiveExtensionComponent {
  readonly pageTitle = 'DataTables Responsive extension';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/extensions/responsive/intro.md',
    html: 'assets/docs/extensions/responsive/source-html.md',
    ts: 'assets/docs/extensions/responsive/source-ts.md',
    tsV1: 'assets/docs/extensions/responsive/source-ts-dtv1.md',
    install: 'assets/docs/extensions/responsive/installation.md'
  };

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName', className: 'none' }
    ],
    // Use this attribute to enable the responsive extension
    responsive: true
  };
}
