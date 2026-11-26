import { Component } from '@angular/core';

import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-server-side-angular-way',
  templateUrl: './server-side-angular-way.component.html',
  imports: [BaseDemoComponent]
})
export class ServerSideAngularWayComponent {
  readonly pageTitle = 'Server side the Angular way';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/server-side-angular-way/intro.md',
    html: 'assets/docs/basic/server-side-angular-way/source-html.md',
    ts: 'assets/docs/basic/server-side-angular-way/source-ts.md'
  };
}
