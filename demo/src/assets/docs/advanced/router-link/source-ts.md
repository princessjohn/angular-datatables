The button component and the event type are the same as in [Using TemplateRef](#/advanced/using-template-ref).

```typescript
// router-link.component.ts
import { AfterViewInit, Component, inject, OnDestroy, TemplateRef, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';
import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';
import { DemoNgComponent } from './demo-ng-template-ref.component';

// The options type that the `datatable` directive accepts.
type ADTSettings = DataTableDirective['dtOptions'];

@Component({
  selector: 'app-router-link',
  templateUrl: './router-link.component.html',
  imports: [DataTablesModule, DemoNgComponent]
})
export class RouterLinkComponent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly actionCell = viewChild.required<TemplateRef<unknown>>('demoNg');

  // The options need the template above, so they are sent once the view exists.
  readonly dtTrigger = new Subject<ADTSettings>();

  ngAfterViewInit(): void {
    this.dtTrigger.next({
      ajax: 'data/data.json',
      columns: [
        { title: 'ID', data: 'id' },
        { title: 'First name', data: 'firstName' },
        { title: 'Last name', data: 'lastName' },
        {
          title: 'Action',
          data: null,
          defaultContent: '',
          ngTemplateRef: {
            ref: this.actionCell(),
            // Lets the component inside the cell send events back to this one.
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
```
