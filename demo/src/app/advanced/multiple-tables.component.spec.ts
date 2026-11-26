import { ComponentFixture, TestBed} from '@angular/core/testing';
import { MultipleTablesComponent } from './multiple-tables.component';
import { demoTestProviders } from '../testing/demo-test-providers';


let fixture: ComponentFixture<MultipleTablesComponent>, component: null| MultipleTablesComponent = null;

describe('MultipleTablesComponent', () => {
  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [MultipleTablesComponent],
      providers: demoTestProviders
    }).createComponent(MultipleTablesComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Multiple tables in the same page"', () => {
    const app = fixture.debugElement.componentInstance as MultipleTablesComponent;
    expect(app.pageTitle).toBe('Multiple tables in the same page');
  });

  it('should have two table instances in dtElements', async () => {
    const app = fixture.componentInstance as MultipleTablesComponent;
    await fixture.whenStable();

    expect(app.tables().length).toBe(2);
  });

});
