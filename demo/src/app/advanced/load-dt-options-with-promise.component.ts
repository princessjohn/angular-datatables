import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Config } from 'datatables.net';
import { firstValueFrom } from 'rxjs';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-load-dt-options-with-promise',
  templateUrl: './load-dt-options-with-promise.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class LoadDtOptionsWithPromiseComponent {
  readonly pageTitle = 'Load DT Options with Promise';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/load-dt-opt-with-promise/intro.md',
    html: 'assets/docs/advanced/load-dt-opt-with-promise/source-html.md',
    ts: 'assets/docs/advanced/load-dt-opt-with-promise/source-ts.md',
    tsV1: 'assets/docs/advanced/load-dt-opt-with-promise/source-ts-dtv1.md'
  };

  /** The `datatable` directive waits for this promise before it builds the table. */
  readonly dtOptions: Promise<Config> = firstValueFrom(
    inject(HttpClient).get<Config>('data/dtOptions.json')
  );
}
