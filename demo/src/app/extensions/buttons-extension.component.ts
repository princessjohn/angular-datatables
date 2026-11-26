import { Component } from '@angular/core';
import { Config } from 'datatables.net-dt';
import 'datatables.net-buttons-dt';

import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-buttons-extension',
  templateUrl: './buttons-extension.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class ButtonsExtensionComponent {
  readonly pageTitle = 'DataTables Buttons extension';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/extensions/buttons/intro.md',
    html: 'assets/docs/extensions/buttons/source-html.md',
    ts: 'assets/docs/extensions/buttons/source-ts.md',
    tsV1: 'assets/docs/extensions/buttons/source-ts-dtv1.md',
    install: 'assets/docs/extensions/buttons/installation.md',
    installV1: 'assets/docs/extensions/buttons/installation-dtv1.md'
  };

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns(),
    // Declare the use of the extension in the dom parameter
    dom: 'Bfrtip',
    // Configure the buttons
    buttons: [
      'columnsToggle',
      'colvis',
      'copy',
      {
        extend: 'csv',
        text: 'CSV export',
        fieldSeparator: ';',
        exportOptions: [1, 2, 3]
      },
      'excel',
      {
        text: 'Some button',
        key: '1',
        action: function (e, dt, node, config) {
          alert('Button activated');
        }
      }
    ]
  };
}
