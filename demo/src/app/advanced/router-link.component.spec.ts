import { ComponentFixture, TestBed} from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { RouterLinkComponent } from './router-link.component';
import { Router } from '@angular/router';
import { By } from '@angular/platform-browser';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';


let fixture: ComponentFixture<RouterLinkComponent>, component: null| RouterLinkComponent = null, router!: Router;

describe('RouterLinkComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [RouterLinkComponent],
      providers: demoTestProviders
    }).createComponent(RouterLinkComponent);

    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    await renderedTable(fixture);
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Router Link"', () => {
    const app = fixture.debugElement.componentInstance as RouterLinkComponent;
    expect(app.pageTitle).toBe('Router Link');
  });

  it('should respond to button click event inside TemplateRef', async () => {
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();

    const rSpy = spyOn(router, 'navigate');

    const row: HTMLTableRowElement = fixture.nativeElement.querySelector('tbody tr:first-child');
    const button = row.querySelector('button.button--small') as HTMLButtonElement;
    button.click();

    expect(rSpy).toHaveBeenCalledOnceWith(['/person', 3]);
  });

});
