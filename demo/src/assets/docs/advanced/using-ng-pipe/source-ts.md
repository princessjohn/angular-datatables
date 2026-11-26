```typescript
import { Component, inject } from '@angular/core';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';

// The options type that the `datatable` directive accepts.
type ADTSettings = DataTableDirective['dtOptions'];

@Component({
  selector: 'app-using-ng-pipe',
  templateUrl: './using-ng-pipe.component.html',
  imports: [DataTablesModule],
  providers: [CurrencyPipe, UpperCasePipe]
})
export class UsingNgPipeComponent {
  private readonly upperCase = inject(UpperCasePipe);
  private readonly currency = inject(CurrencyPipe);

  readonly dtOptions: ADTSettings = {
    ajax: 'data/data.json',
    columns: [
      { title: 'Id (Money)', data: 'id', ngPipeInstance: this.currency, ngPipeArgs: ['USD', 'symbol'] },
      { title: 'First name', data: 'firstName', ngPipeInstance: this.upperCase },
      { title: 'Last name', data: 'lastName', ngPipeInstance: this.upperCase }
    ]
  };
}
```
