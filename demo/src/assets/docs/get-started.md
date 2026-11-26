This guide is for Angular 22 with datatables.net 2. Angular 22 needs Node.js 22.22.3, 24.15.0 or 26 and later.

## 1. Install the packages

```bash
npm install angular-datatables-v22 jquery@^3 datatables.net@^2 datatables.net-dt@^2
npm install --save-dev @types/jquery@^3
```

> Keep the version numbers. This library supports datatables.net 2 and jQuery 3, and npm installs newer major versions when you leave them out.

## 2. Add the styles and scripts

In `angular.json`, go to `projects > your-app > architect > build > options`. jQuery must come before DataTables.

```json
"styles": [
  "node_modules/datatables.net-dt/css/dataTables.dataTables.min.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/jquery/dist/jquery.min.js",
  "node_modules/datatables.net/js/dataTables.min.js"
]
```

> `ng build` in a new app warns that the initial bundle is over 500 kB, because jQuery and DataTables load globally. The build still succeeds. Raise the limit under `budgets` in `angular.json` if you want to silence it.

## 3. Add the jQuery types

In `tsconfig.app.json`:

```json
"compilerOptions": {
  "types": ["jquery"]
}
```

## 4. Use it in a component

Import `DataTablesModule` in each standalone component that shows a table. You do not need an `NgModule`.

```typescript
import { Component } from '@angular/core';
import { Config } from 'datatables.net';
import { DataTablesModule } from 'angular-datatables-v22';

@Component({
  selector: 'app-root',
  imports: [DataTablesModule],
  template: `<table datatable [dtOptions]="dtOptions" class="row-border hover"></table>`
})
export class App {
  readonly dtOptions: Config = {
    ajax: 'data.json',
    columns: [
      { title: 'ID', data: 'id' },
      { title: 'First name', data: 'firstName' },
      { title: 'Last name', data: 'lastName' }
    ]
  };
}
```

Put a `data.json` file in your `public` folder. DataTables reads the rows from its `data` array:

```json
{
  "data": [{ "id": 1, "firstName": "Asha", "lastName": "Mushi" }]
}
```

## Signals and change detection

Angular 22 apps run without zone.js by default, and components use `OnPush` change detection. DataTables calls your functions (`rowCallback`, `ajax`, button actions) from outside Angular, so keep any value the template shows in a signal. Setting the signal updates the page.
