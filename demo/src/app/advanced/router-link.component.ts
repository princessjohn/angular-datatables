import { AfterViewInit, Component, inject, OnDestroy, TemplateRef, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';

import { ADTSettings } from '../../../../lib/src/models/settings';
import { personColumns } from '../person-columns';
import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';
import { DemoNgComponent } from './demo-ng-template-ref.component';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-router-link',
  templateUrl: './router-link.component.html',
  imports: [BaseDemoComponent, DataTablesModule, DemoNgComponent]
})
export class RouterLinkComponent implements AfterViewInit, OnDestroy {
  readonly pageTitle = 'Router Link';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/router-link/intro.md',
    html: 'assets/docs/advanced/router-link/source-html.md',
    ts: 'assets/docs/advanced/router-link/source-ts.md',
    tsV1: 'assets/docs/advanced/router-link/source-ts-dtv1.md'
  };

  private readonly router = inject(Router);

  private readonly actionCell = viewChild.required<TemplateRef<unknown>>('demoNg');

  /** The options need the template above, so they are sent once the view exists. */
  readonly dtTrigger = new Subject<ADTSettings>();

  ngAfterViewInit(): void {
    this.dtTrigger.next({
      ajax: 'data/data.json',
      columns: [
        ...personColumns(),
        {
          title: 'Action',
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
    this.router.navigate(['/person', event.data.id]);
  }
}
