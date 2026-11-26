import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { DtInstanceComponent } from './dt-instance.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<DtInstanceComponent>, component: null| DtInstanceComponent = null;

describe('DtInstanceComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [DtInstanceComponent],
      providers: demoTestProviders
    }).createComponent(DtInstanceComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Finding DataTable instance"', () => {
    const app = fixture.debugElement.componentInstance as DtInstanceComponent;
    expect(app.pageTitle).toBe('Finding DataTable instance');
  });

  it('should retrieve Table instance', async () => {
    const app = fixture.componentInstance as DtInstanceComponent;
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    const instance = await dir.dtInstance;
    expect(instance).toBeTruthy();
  });

});
