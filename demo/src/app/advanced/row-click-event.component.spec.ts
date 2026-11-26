import { ComponentFixture, TestBed} from '@angular/core/testing';
import { RowClickEventComponent } from './row-click-event.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<RowClickEventComponent>, component: null| RowClickEventComponent = null;

describe('RowClickEventComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [RowClickEventComponent],
      providers: demoTestProviders
    }).createComponent(RowClickEventComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Row click event"', () => {
    const app = fixture.debugElement.componentInstance as RowClickEventComponent;
    expect(app.pageTitle).toBe('Row click event');
  });

  it('should display row data on table cell click', async () => {
    const app = fixture.debugElement.componentInstance as RowClickEventComponent;
    await fixture.whenStable();

    //  Test
    const tr1 = fixture.nativeElement.querySelector('tbody tr:nth-child(1)');
    $('td:first-child', tr1).trigger('click');
    expect(app.message()).toBe('3 - Cartman');

    //  Test 2
    const tr4 = fixture.nativeElement.querySelector('tbody tr:nth-child(4)');
    $('td:first-child', tr4).trigger('click');
    expect(app.message()).toBe('22 - Luke');

    //  Test 3
    const tr7 = fixture.nativeElement.querySelector('tbody tr:nth-child(7)');
    $('td:first-child', tr7).trigger('click');
    expect(app.message()).toBe('32 - Batman');
  });

});
