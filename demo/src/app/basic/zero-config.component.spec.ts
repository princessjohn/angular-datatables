import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTableDirective } from '../../../../lib';
import { ZeroConfigComponent } from './zero-config.component';
import { By } from '@angular/platform-browser';
import { demoTestProviders } from '../testing/demo-test-providers';
import { renderedTable } from '../testing/rendered-table';

let fixture: ComponentFixture<ZeroConfigComponent>, component: null| ZeroConfigComponent = null;

describe('ZeroConfigComponent', () => {
  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [ZeroConfigComponent],
      providers: demoTestProviders
    }).createComponent(ZeroConfigComponent);

    component = fixture.componentInstance;

    await renderedTable(fixture);
  });

  it('should create the app', function(done) {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
    done();
  });

  it('should have title "Zero configuration"', function(done) {
    const app = fixture.debugElement.componentInstance as ZeroConfigComponent;
    expect(app.pageTitle).toBe('Zero configuration');
    done();
  });

  it('should create DataTables instance', function(done) {
    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const dir = query.injector.get(DataTableDirective);
    expect(dir).toBeTruthy();
    dir.dtInstance
    .then(i => {
      expect($.fn.dataTable.isDataTable(i)).toBeTruthy();
      done();
    })
    .catch(e => {
      done.fail(e);
    });
  });

});
