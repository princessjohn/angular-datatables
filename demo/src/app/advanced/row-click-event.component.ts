import { Component, signal } from '@angular/core';
import { Config } from 'datatables.net';

import { Person } from '../person';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-row-click-event',
  templateUrl: './row-click-event.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class RowClickEventComponent {
  readonly pageTitle = 'Row click event';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/row-click/intro.md',
    html: 'assets/docs/advanced/row-click/source-html.md',
    ts: 'assets/docs/advanced/row-click/source-ts.md',
    tsV1: 'assets/docs/advanced/row-click/source-ts-dtv1.md'
  };

  readonly message = signal('');

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns(),
    rowCallback: (row: Node, data: unknown) => {
      // Remove the old handler first, so a redrawn row does not get two.
      $('td', row)
        .off('click')
        .on('click', () => this.onRowClick(data as Person));
      return row;
    }
  };

  private onRowClick(person: Person): void {
    // A signal update renders the page, although the click comes from jQuery.
    this.message.set(`${person.id} - ${person.firstName}`);
  }
}
