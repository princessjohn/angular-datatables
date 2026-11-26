import { Component } from '@angular/core';

import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-zero-config',
  templateUrl: './zero-config.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class ZeroConfigComponent {
  readonly pageTitle = 'Zero configuration';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/zero-config/intro.md',
    html: 'assets/docs/basic/zero-config/source-html.md',
    ts: 'assets/docs/basic/zero-config/source-ts.md'
  };
}
