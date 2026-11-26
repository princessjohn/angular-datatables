import { Component } from '@angular/core';

import { BaseDemoComponent } from '../../base-demo/base-demo.component';
import { DemoDocs } from '../../base-demo/demo-docs';

@Component({
  selector: 'app-with-ajax-callback',
  templateUrl: './with-ajax-callback.component.html',
  imports: [BaseDemoComponent]
})
export class WithAjaxCallbackComponent {
  readonly pageTitle = 'AJAX with callback';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/with-ajax-callback/intro.md',
    html: 'assets/docs/basic/with-ajax-callback/source-html.md',
    ts: 'assets/docs/basic/with-ajax-callback/source-ts.md',
    tsV1: 'assets/docs/basic/with-ajax-callback/source-ts-dtv1.md'
  };
}
