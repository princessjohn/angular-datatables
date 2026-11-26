import { afterNextRender, Component, DestroyRef, inject, Injector, OnDestroy, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Config } from 'datatables.net';
import { Subject } from 'rxjs';

import { ADTSettings } from '../../../../lib/src/models/settings';
import { Person } from '../person';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-angular-way',
  templateUrl: './angular-way.component.html',
  imports: [BaseDemoComponent, DataTablesModule]
})
export class AngularWayComponent implements OnInit, OnDestroy {
  readonly pageTitle = 'Angular way';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/basic/angular-way/intro.md',
    html: 'assets/docs/basic/angular-way/source-html.md',
    ts: 'assets/docs/basic/angular-way/source-ts.md'
  };

  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  readonly persons = signal<Person[]>([]);
  readonly dtOptions: Config = {
    pagingType: 'full_numbers',
    pageLength: 2
  };
  /** Renders the table on demand, after the rows are in the DOM. */
  readonly dtTrigger = new Subject<ADTSettings>();

  ngOnInit(): void {
    this.http
      .get<{ data: Person[] }>('data/data.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(response => {
        this.persons.set(response.data);
        afterNextRender(() => this.dtTrigger.next(this.dtOptions), { injector: this.injector });
      });
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
}
