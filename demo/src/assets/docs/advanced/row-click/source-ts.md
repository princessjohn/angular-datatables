```typescript
import { Component, signal } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

interface Person {
  id: number;
  firstName: string;
  lastName: string;
}

@Component({
  selector: 'app-row-click-event',
  templateUrl: './row-click-event.component.html',
  imports: [DataTablesModule]
})
export class RowClickEventComponent {
  readonly message = signal('');

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ],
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
```
