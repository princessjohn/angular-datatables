import { Component, input, output } from '@angular/core';

import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';

/** A button rendered inside a table cell through a `TemplateRef`. */
@Component({
  selector: 'app-demo-ng-template-ref',
  template: `<button type="button" class="button button--small" (click)="onAction()">{{ actionText() }}</button>`
})
export class DemoNgComponent {
  readonly data = input<any>({});
  readonly actionText = input('Action 1');
  readonly action = output<IDemoNgComponentEventType>();

  protected onAction(): void {
    this.action.emit({ cmd: 'action1', data: this.data() });
  }
}
