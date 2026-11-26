import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { WithAjaxComponent } from './with-ajax.component';
import { By } from '@angular/platform-browser';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<WithAjaxComponent>, component: null| WithAjaxComponent = null;

describe('WithAjaxComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [WithAjaxComponent],
      providers: demoTestProviders
    }).createComponent(WithAjaxComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Quickstart"', () => {
    const app = fixture.debugElement.componentInstance as WithAjaxComponent;
    expect(app.pageTitle).toBe('Quickstart');
  });

  it('should have table populated via AJAX', async () => {
    const app = fixture.debugElement.componentInstance as WithAjaxComponent;
    await fixture.whenStable();
    expect(app.dtOptions.columns).toBeDefined();
    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();
    const instance = await dir.dtInstance;
    fixture.detectChanges();
    expect(instance.rows().length).toBeGreaterThan(0);
  });

});
