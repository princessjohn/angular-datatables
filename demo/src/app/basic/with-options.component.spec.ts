import { ComponentFixture, TestBed} from '@angular/core/testing';
import { WithOptionsComponent } from './with-options.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';

let fixture: ComponentFixture<WithOptionsComponent>, component: null| WithOptionsComponent = null;

describe('WithOptionsComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [WithOptionsComponent],
      providers: demoTestProviders
    }).createComponent(WithOptionsComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });


  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "With Options"', () => {
    const app = fixture.debugElement.componentInstance as WithOptionsComponent;
    expect(app.pageTitle).toBe('With Options');
  });

  it('should have pagingType as "full_numbers"', () => {
    const app = fixture.debugElement.componentInstance as WithOptionsComponent;
    expect(app.dtOptions.pagingType).toBe('full_numbers');
  });

});
