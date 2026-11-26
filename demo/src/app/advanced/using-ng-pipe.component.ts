import { Component, inject } from '@angular/core';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

import { ADTSettings } from '../../../../lib/src/models/settings';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-using-ng-pipe',
  templateUrl: './using-ng-pipe.component.html',
  imports: [BaseDemoComponent, DataTablesModule],
  providers: [CurrencyPipe, UpperCasePipe]
})
export class UsingNgPipeComponent {
  readonly pageTitle = 'Using Angular Pipe';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/using-ng-pipe/intro.md',
    html: 'assets/docs/advanced/using-ng-pipe/source-html.md',
    ts: 'assets/docs/advanced/using-ng-pipe/source-ts.md',
    tsV1: 'assets/docs/advanced/using-ng-pipe/source-ts-dtv1.md'
  };

  private readonly upperCase = inject(UpperCasePipe);
  readonly pipeCurrencyInstance = inject(CurrencyPipe);

  readonly dtOptions: ADTSettings = {
    ajax: 'data/data.json',
    columns: [
      {
        title: 'Id (Money)',
        data: 'id',
        ngPipeInstance: this.pipeCurrencyInstance,
        ngPipeArgs: ['USD', 'symbol']
      },
      { title: 'First name', data: 'firstName', ngPipeInstance: this.upperCase },
      { title: 'Last name', data: 'lastName', ngPipeInstance: this.upperCase }
    ]
  };
}
