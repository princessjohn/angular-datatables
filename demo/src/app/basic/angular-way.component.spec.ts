import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { AngularWayComponent } from './angular-way.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<AngularWayComponent>, component: null| AngularWayComponent = null;

describe('AngularWayComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [AngularWayComponent],
      providers: demoTestProviders
    }).createComponent(AngularWayComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Angular way"', () => {
    const app = fixture.debugElement.componentInstance as AngularWayComponent;
    expect(app.pageTitle).toBe('Angular way');
  });

  it('should have table populated via AJAX', async () => {
    const app = fixture.debugElement.componentInstance as AngularWayComponent;
    await fixture.whenStable();
    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();
    const instance = await dir.dtInstance;
    fixture.detectChanges();
    expect(instance.rows().length).toBeGreaterThan(0);
  });

});
