import { Routes } from '@angular/router';

const title = (page: string) => `${page} | Angular DataTables`;

export const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  {
    path: 'welcome',
    title: title('Welcome'),
    loadComponent: () => import('./welcome.component').then(m => m.WelcomeComponent)
  },
  {
    path: 'getting-started',
    title: title('Installation'),
    loadComponent: () => import('./getting-started.component').then(m => m.GettingStartedComponent)
  },
  {
    path: 'more-help',
    title: title('Resources'),
    loadComponent: () => import('./more-help/more-help.component').then(m => m.MoreHelpComponent)
  },
  {
    path: 'person/:id',
    title: title('Person details'),
    loadComponent: () => import('./person.component').then(m => m.PersonComponent)
  },
  {
    path: 'basic/zero-config',
    title: title('Zero configuration'),
    loadComponent: () => import('./basic/zero-config.component').then(m => m.ZeroConfigComponent)
  },
  {
    path: 'basic/with-options',
    title: title('With options'),
    loadComponent: () => import('./basic/with-options.component').then(m => m.WithOptionsComponent)
  },
  {
    path: 'basic/with-ajax',
    title: title('Quickstart'),
    loadComponent: () => import('./basic/with-ajax.component').then(m => m.WithAjaxComponent)
  },
  {
    path: 'basic/with-ajax-callback',
    title: title('AJAX with callback'),
    loadComponent: () => import('./basic/with-ajax-callback/with-ajax-callback.component').then(m => m.WithAjaxCallbackComponent)
  },
  {
    path: 'basic/new-server-side',
    title: title('Server-side processing'),
    loadComponent: () => import('./basic/new-server-side/new-server-side.component').then(m => m.NewServerSideComponent)
  },
  {
    path: 'basic/angular-way',
    title: title('Angular way'),
    loadComponent: () => import('./basic/angular-way.component').then(m => m.AngularWayComponent)
  },
  {
    path: 'basic/server-side-angular-way',
    title: title('Server side the Angular way'),
    loadComponent: () => import('./basic/server-side-angular-way.component').then(m => m.ServerSideAngularWayComponent)
  },
  {
    path: 'advanced/custom-range-search',
    title: title('Custom range search'),
    loadComponent: () => import('./advanced/custom-range-search.component').then(m => m.CustomRangeSearchComponent)
  },
  {
    path: 'advanced/dt-instance',
    title: title('Finding the DataTable instance'),
    loadComponent: () => import('./advanced/dt-instance.component').then(m => m.DtInstanceComponent)
  },
  {
    path: 'advanced/individual-column-filtering',
    title: title('Individual column searching'),
    loadComponent: () => import('./advanced/individual-column-filtering.component').then(m => m.IndividualColumnFilteringComponent)
  },
  {
    path: 'advanced/load-dt-options-with-promise',
    title: title('Load options with a promise'),
    loadComponent: () => import('./advanced/load-dt-options-with-promise.component').then(m => m.LoadDtOptionsWithPromiseComponent)
  },
  {
    path: 'advanced/rerender',
    title: title('Rerender'),
    loadComponent: () => import('./advanced/rerender.component').then(m => m.RerenderComponent)
  },
  {
    path: 'advanced/row-click-event',
    title: title('Row click event'),
    loadComponent: () => import('./advanced/row-click-event.component').then(m => m.RowClickEventComponent)
  },
  {
    path: 'advanced/multiple-tables',
    title: title('Multiple tables'),
    loadComponent: () => import('./advanced/multiple-tables.component').then(m => m.MultipleTablesComponent)
  },
  {
    path: 'advanced/router-link',
    title: title('Router link'),
    loadComponent: () => import('./advanced/router-link.component').then(m => m.RouterLinkComponent)
  },
  {
    path: 'advanced/using-pipe',
    title: title('Using Angular pipes'),
    loadComponent: () => import('./advanced/using-ng-pipe.component').then(m => m.UsingNgPipeComponent)
  },
  {
    path: 'advanced/using-template-ref',
    title: title('Using TemplateRef'),
    loadComponent: () => import('./advanced/using-ng-template-ref.component').then(m => m.UsingNgTemplateRefComponent)
  },
  {
    path: 'extensions/buttons',
    title: title('Buttons extension'),
    loadComponent: () => import('./extensions/buttons-extension.component').then(m => m.ButtonsExtensionComponent)
  },
  {
    path: 'extensions/colreorder',
    title: title('ColReorder extension'),
    loadComponent: () => import('./extensions/colreorder-extension.component').then(m => m.ColreorderExtensionComponent)
  },
  {
    path: 'extensions/fixed-columns',
    title: title('FixedColumns extension'),
    loadComponent: () => import('./extensions/fixed-columns-extension.component').then(m => m.FixedColumnsExtensionComponent)
  },
  {
    path: 'extensions/responsive',
    title: title('Responsive extension'),
    loadComponent: () => import('./extensions/responsive-extension.component').then(m => m.ResponsiveExtensionComponent)
  },
  {
    path: 'extensions/select',
    title: title('Select extension'),
    loadComponent: () => import('./extensions/select-extension.component').then(m => m.SelectExtensionComponent)
  },
  {
    path: 'faq',
    title: title('FAQ'),
    loadComponent: () => import('./f-a-q/f-a-q.component').then(m => m.FAQComponent)
  },
  { path: '**', redirectTo: 'welcome' }
];
