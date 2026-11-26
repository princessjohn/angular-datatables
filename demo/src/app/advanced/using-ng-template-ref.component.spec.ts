import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { By } from '@angular/platform-browser';
import { UsingNgTemplateRefComponent } from './using-ng-template-ref.component';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<UsingNgTemplateRefComponent>, component: null| UsingNgTemplateRefComponent = null;

describe('UsingNgTemplateRefComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [UsingNgTemplateRefComponent],
      providers: demoTestProviders
    }).createComponent(UsingNgTemplateRefComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Using Angular TemplateRef"', () => {
    const app = fixture.debugElement.componentInstance as UsingNgTemplateRefComponent;
    expect(app.pageTitle).toBe('Using Angular TemplateRef');
  });

  it('should have firstName, lastName columns have text in uppercase', async () => {
    const app = fixture.debugElement.componentInstance as UsingNgTemplateRefComponent;
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    expect(app.message()).toBe('');

    const row: HTMLTableRowElement = fixture.nativeElement.querySelector('tbody tr:first-child');
    const button = row.querySelector('button.button--small') as HTMLButtonElement;
    button.click();

    expect(app.message()).toContain("Event 'action1' with data");
    expect(app.message()).toContain('"id":3');

  });

  it('should not crash when using "visible: false" for columns', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    // hide first column
    (await dir.dtInstance).columns(0).visible(false);
    await fixture.whenRenderingDone();

    fixture.detectChanges();

    // verify app still works
    expect((await dir.dtInstance).column(0).visible()).toBeFalse();
  });


  it('should not have duplicate contents in ngTemplateRef column when navigating pages', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    // trigger pagination events
    (await dir.dtInstance).page(2).draw(false);
    await fixture.whenRenderingDone();

    (await dir.dtInstance).page(0).draw(false);
    await fixture.whenRenderingDone();
    fixture.detectChanges();

    // verify no duplication
    const firstRow = fixture.debugElement.query(By.css('tbody'));
    const templatedCell = firstRow.children[0].children[3];
    expect(templatedCell.children.length).toBe(1);
  });

});
