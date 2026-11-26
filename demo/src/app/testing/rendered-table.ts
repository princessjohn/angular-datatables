import { ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Api } from 'datatables.net';

import { DataTableDirective } from '../../../../lib';

/**
 * Waits until the page's first table exists and has its rows, then renders what
 * Angular put inside the cells. The library builds tables in a timer, which
 * `fixture.whenStable()` does not wait for.
 */
export async function renderedTable(fixture: ComponentFixture<unknown>): Promise<Api> {
  fixture.detectChanges();
  const directive = fixture.debugElement
    .query(By.directive(DataTableDirective))
    .injector.get(DataTableDirective);

  // With `dtTrigger`, the instance appears only after the trigger fires.
  while (!directive.dtInstance) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  const table = await directive.dtInstance;
  await new Promise<void>(resolve => table.ready(() => resolve()));
  fixture.detectChanges();
  return table;
}
