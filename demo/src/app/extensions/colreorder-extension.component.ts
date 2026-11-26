import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import 'datatables.net-colreorder';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-colreorder-extension',
  templateUrl: './colreorder-extension.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class ColreorderExtensionComponent {
  readonly pageTitle = 'DataTables ColReorder extension';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/extensions/colreorder/intro.md',
    html: 'assets/docs/extensions/colreorder/source-html.md',
    ts: 'assets/docs/extensions/colreorder/source-ts.md',
    tsV1: 'assets/docs/extensions/colreorder/source-ts-dtv1.md',
    install: 'assets/docs/extensions/colreorder/installation.md'
  };

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'No move me!', data: 'id' },
      { title: 'Try to move me!', data: 'firstName' },
      { title: 'You cannot move me! *evil laugh*', data: 'lastName' }
    ],
    dom: 'Rt',
    // Use this attribute to enable colreorder
    colReorder: {
      columns: ':nth-child(2)'
    }
  };
}
