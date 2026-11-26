import { AfterViewInit, Component, OnDestroy, viewChild } from '@angular/core';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';

import { DataTableDirective } from '../../../../lib';
import { ADTSettings } from '../../../../lib/src/models/settings';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-rerender',
  templateUrl: './rerender.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class RerenderComponent implements AfterViewInit, OnDestroy {
  readonly pageTitle = 'Rerender';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/rerender/intro.md',
    html: 'assets/docs/advanced/rerender/source-html.md',
    ts: 'assets/docs/advanced/rerender/source-ts.md',
    tsV1: 'assets/docs/advanced/rerender/source-ts-dtv1.md'
  };

  private readonly table = viewChild.required(DataTableDirective);

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns()
  };
  readonly dtTrigger = new Subject<ADTSettings>();

  ngAfterViewInit(): void {
    this.dtTrigger.next(this.dtOptions);
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  rerender(): void {
    this.table().dtInstance.then(dtInstance => {
      // Destroy the table first, then trigger a new render.
      dtInstance.destroy();
      this.dtTrigger.next(this.dtOptions);
    });
  }
}
