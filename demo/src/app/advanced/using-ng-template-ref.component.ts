import { AfterViewInit, Component, OnDestroy, signal, TemplateRef, viewChild } from '@angular/core';
import { Subject } from 'rxjs';

import { ADTSettings } from '../../../../lib/src/models/settings';
import { personColumns } from '../person-columns';
import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';
import { DemoNgComponent } from './demo-ng-template-ref.component';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-using-ng-template-ref',
  templateUrl: './using-ng-template-ref.component.html',
  imports: [BaseDemoComponent, DataTablesModule, DemoNgComponent]
})
export class UsingNgTemplateRefComponent implements AfterViewInit, OnDestroy {
  readonly pageTitle = 'Using Angular TemplateRef';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/using-ng-template-ref/intro.md',
    html: 'assets/docs/advanced/using-ng-template-ref/source-html.md',
    ts: 'assets/docs/advanced/using-ng-template-ref/source-ts.md'
  };

  readonly message = signal('');

  private readonly actionCell = viewChild.required<TemplateRef<unknown>>('demoNg');

  /** The options need the template above, so they are sent once the view exists. */
  readonly dtTrigger = new Subject<ADTSettings>();

  ngAfterViewInit(): void {
    this.dtTrigger.next({
      ajax: 'data/data.json',
      columns: [
        ...personColumns(),
        {
          title: 'Actions',
          data: null,
          defaultContent: '',
          ngTemplateRef: {
            ref: this.actionCell(),
            // Lets the component inside the cell send events back to this page.
            context: { captureEvents: (event: IDemoNgComponentEventType) => this.onCaptureEvent(event) }
          }
        }
      ]
    });
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  private onCaptureEvent(event: IDemoNgComponentEventType): void {
    this.message.set(`Event '${event.cmd}' with data '${JSON.stringify(event.data)}'`);
  }
}
