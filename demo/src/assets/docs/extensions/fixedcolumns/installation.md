### npm

```bash
npm install datatables.net-fixedcolumns@^5 datatables.net-fixedcolumns-dt@^5
```

### angular.json

Add these entries after the ones for DataTables, in `projects > your-app > architect > build > options`.

```json
"styles": [
  "node_modules/datatables.net-fixedcolumns-dt/css/fixedColumns.dataTables.min.css"
],
"scripts": [
  "node_modules/datatables.net-fixedcolumns/js/dataTables.fixedColumns.min.js"
]
```
