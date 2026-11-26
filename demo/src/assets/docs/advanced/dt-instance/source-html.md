```html
<button type="button" (click)="displayToConsole()">
  Display the DataTable instance in the console
</button>
<p>The DataTable instance ID is: <strong>{{ tableId() }}</strong></p>
<table datatable [dtOptions]="dtOptions" class="row-border hover"></table>
```
