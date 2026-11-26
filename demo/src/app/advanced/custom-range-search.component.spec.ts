import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { CustomRangeSearchComponent } from './custom-range-search.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<CustomRangeSearchComponent>, component: null| CustomRangeSearchComponent = null;

describe('CustomRangeSearchComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [CustomRangeSearchComponent],
      providers: demoTestProviders
    }).createComponent(CustomRangeSearchComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Custom filtering - Range search"', () => {
    const app = fixture.debugElement.componentInstance as CustomRangeSearchComponent;
    expect(app.pageTitle).toBe('Custom filtering - Range search');
  });

  it('should have data filtered when min, max values change', async () => {
    const app = fixture.componentInstance as CustomRangeSearchComponent;
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();
    const instance = await dir.dtInstance;

    const inputFieldMin: HTMLInputElement = fixture.nativeElement.querySelector('input#min');
    const inputFieldMax: HTMLInputElement = fixture.nativeElement.querySelector('input#max');

    //  # Test 1

    inputFieldMin.value = '1';
    inputFieldMax.value = '5';

    inputFieldMin.dispatchEvent(new Event('input'));
    inputFieldMax.dispatchEvent(new Event('input'));

    instance.draw();
    fixture.detectChanges();

    expect(instance.rows({ page: 'current' }).count()).toBe(1);

    //  # Test 2

    inputFieldMin.value = '1';
    inputFieldMax.value = '15';

    inputFieldMin.dispatchEvent(new Event('input'));
    inputFieldMax.dispatchEvent(new Event('input'));

    instance.draw();
    fixture.detectChanges();

    expect(instance.rows({ page: 'current' }).count()).toBe(3);

  });

});
