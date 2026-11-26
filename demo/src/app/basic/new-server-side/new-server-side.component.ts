import { Component } from '@angular/core';

import { BaseDemoComponent } from '../../base-demo/base-demo.component';
import { DemoDocs } from '../../base-demo/demo-docs';

@Component({
  selector: 'app-new-server-side',
  templateUrl: './new-server-side.component.html',
  imports: [BaseDemoComponent]
})
export class NewServerSideComponent {
  readonly pageTitle = 'Server-side processing';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/new-server-side/intro.md',
    html: 'assets/docs/basic/new-server-side/source-html.md',
    ts: 'assets/docs/basic/new-server-side/source-ts.md',
    tsV1: 'assets/docs/basic/new-server-side/source-ts-dtv1.md'
  };
}
