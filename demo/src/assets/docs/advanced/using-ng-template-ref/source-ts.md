```typescript
// demo-ng-template-ref-event-type.ts
export interface IDemoNgComponentEventType {
  cmd: string;
  data: any;
}

// demo-ng-template-ref.component.ts
import { Component, input, output } from '@angular/core';
import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';

@Component({
  selector: 'app-demo-ng-template-ref',
  template: `<button type="button" (click)="onAction()">{{ actionText() }}</button>`
})
export class DemoNgComponent {
  readonly data = input<any>({});
  readonly actionText = input('Action 1');
  readonly action = output<IDemoNgComponentEventType>();

  onAction(): void {
    this.action.emit({ cmd: 'action1', data: this.data() });
  }
}
```

```typescript
// using-ng-template-ref.component.ts
import { AfterViewInit, Component, OnDestroy, signal, TemplateRef, viewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { DataTableDirective, DataTablesModule } from 'angular-datatables-v22';
import { IDemoNgComponentEventType } from './demo-ng-template-ref-event-type';
import { DemoNgComponent } from './demo-ng-template-ref.component';

// The options type that the `datatable` directive accepts.
type ADTSettings = DataTableDirective['dtOptions'];

@Component({
  selector: 'app-using-ng-template-ref',
  templateUrl: './using-ng-template-ref.component.html',
  imports: [DataTablesModule, DemoNgComponent]
})
export class UsingNgTemplateRefComponent implements AfterViewInit, OnDestroy {
  readonly message = signal('');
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
          title: 'Actions',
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
    this.message.set(`Event '${event.cmd}' with data '${JSON.stringify(event.data)}'`);
  }
}
```
