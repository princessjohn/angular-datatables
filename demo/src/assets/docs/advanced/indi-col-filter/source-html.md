```html
<table datatable [dtOptions]="dtOptions" class="row-border hover">
  <tfoot>
    <tr>
      @for (filter of filters; track filter) {
        <th>
          <input type="text" [placeholder]="filter" [attr.aria-label]="filter"
            (input)="searchColumn($index, $event)" />
        </th>
      }
    </tr>
  </tfoot>
</table>
```
