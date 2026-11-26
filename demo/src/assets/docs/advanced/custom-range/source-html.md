```html
<form (submit)="filterById($event)">
  <label>
    Min ID
    <input type="number" [formField]="rangeForm.min" />
  </label>
  <label>
    Max ID
    <input type="number" [formField]="rangeForm.max" />
  </label>
  <button type="submit">Filter by ID</button>
</form>
<table datatable [dtOptions]="dtOptions" class="row-border hover"></table>
```
