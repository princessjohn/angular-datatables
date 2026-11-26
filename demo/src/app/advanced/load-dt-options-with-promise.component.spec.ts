import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { LoadDtOptionsWithPromiseComponent } from './load-dt-options-with-promise.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<LoadDtOptionsWithPromiseComponent>, component: null| LoadDtOptionsWithPromiseComponent = null;

describe('LoadDtOptionsWithPromiseComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [LoadDtOptionsWithPromiseComponent],
      providers: demoTestProviders
    }).createComponent(LoadDtOptionsWithPromiseComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Load DT Options with Promise"', () => {
    const app = fixture.debugElement.componentInstance as LoadDtOptionsWithPromiseComponent;
    expect(app.pageTitle).toBe('Load DT Options with Promise');
  });

  it('should render table from dtOptions as a Promise', async () => {
    const app = fixture.componentInstance as LoadDtOptionsWithPromiseComponent;
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    const instance = await dir.dtInstance;
    expect(instance.rows().count()).toBeGreaterThan(0);
  });

});
