import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { IndividualColumnFilteringComponent } from './individual-column-filtering.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<IndividualColumnFilteringComponent>, component: null| IndividualColumnFilteringComponent = null;

/** Types into a footer box and lets the component apply the search. */
async function applyValueToInput(inputElement: HTMLInputElement, value: string) {
  inputElement.value = value;
  inputElement.dispatchEvent(new Event('input'));
  await fixture.componentInstance['table']().dtInstance;
}

describe('IndividualColumnFilteringComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [IndividualColumnFilteringComponent],
      providers: demoTestProviders
    }).createComponent(IndividualColumnFilteringComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Individual column searching"', () => {
    const app = fixture.debugElement.componentInstance as IndividualColumnFilteringComponent;
    expect(app.pageTitle).toBe('Individual column searching');
  });

  it('should filter contents acc. to column', async () => {
    const app = fixture.componentInstance as IndividualColumnFilteringComponent;

    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    const instance = await dir.dtInstance;
    instance.page.len(-1).draw(); // count matches across all pages

    const inputFields = Array.from(fixture.nativeElement.querySelectorAll('input')) as HTMLInputElement[];
    const inputFieldID = inputFields.find(e => e.name == "search-id")!;
    const inputFieldFirstName = inputFields.find(e => e.name == "search-first-name")!;
    const inputFieldLastName = inputFields.find(e => e.name == "search-last-name")!;

    // # Test 1
    await applyValueToInput(inputFieldID, '113');
    expect(instance.rows({ page: 'current' }).count()).toBe(1);

    // # Test 2

    // reset prev. field
    await applyValueToInput(inputFieldID, '');
    await applyValueToInput(inputFieldFirstName, 'Batman');
    expect(instance.rows({ page: 'current' }).count()).toBe(30);

    // # Test 3
    // reset prev. field
    await applyValueToInput(inputFieldFirstName, '');
    await applyValueToInput(inputFieldLastName, 'Titi');
    expect(instance.rows({ page: 'current' }).count()).toBe(28);

  });

});
