import { Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Config } from 'datatables.net';

import { DataTableDirective } from '../../../../lib';
import { personColumns } from '../person-columns';
import { DataTablesModule } from '../../../../lib';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { DemoDocs } from '../base-demo/demo-docs';

@Component({
  selector: 'app-custom-range-search',
  templateUrl: './custom-range-search.component.html',
  imports: [BaseDemoComponent, DataTablesModule, FormField]
})
export class CustomRangeSearchComponent implements OnInit, OnDestroy {
  readonly pageTitle = 'Custom filtering - Range search';
  protected readonly docs: DemoDocs = {
    intro: 'assets/docs/advanced/custom-range/intro.md',
    html: 'assets/docs/advanced/custom-range/source-html.md',
    ts: 'assets/docs/advanced/custom-range/source-ts.md',
    tsV1: 'assets/docs/advanced/custom-range/source-ts-dtv1.md'
  };

  private readonly table = viewChild.required(DataTableDirective);

  private readonly range = signal({ min: null as number | null, max: null as number | null });
  protected readonly rangeForm = form(this.range);

  readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns()
  };

  /** Keeps a row when its ID, the first column, is inside the range. */
  private readonly filterByRange = (_settings: unknown, row: string[]): boolean => {
    const { min, max } = this.range();
    const id = Number(row[0]);
    const open = (bound: number | null): bound is null => bound === null || Number.isNaN(bound);
    return (open(min) || id >= min) && (open(max) || id <= max);
  };

  ngOnInit(): void {
    // DataTables typings do not declare the global `ext` property.
    $.fn['dataTable'].ext.search.push(this.filterByRange);
  }

  ngOnDestroy(): void {
    // The search list is global, so remove exactly the function this page added.
    const filters: unknown[] = $.fn['dataTable'].ext.search;
    filters.splice(filters.indexOf(this.filterByRange), 1);
  }

  protected filterById(event: Event): void {
    event.preventDefault();
    this.table().dtInstance.then(dtInstance => dtInstance.draw());
  }
}
