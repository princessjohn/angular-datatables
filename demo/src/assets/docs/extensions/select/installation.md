### npm

```bash
npm install datatables.net-select@^3 datatables.net-select-dt@^3
```

### angular.json

Add these entries after the ones for DataTables, in `projects > your-app > architect > build > options`.

```json
"styles": [
  "node_modules/datatables.net-select-dt/css/select.dataTables.min.css"
],
"scripts": [
  "node_modules/datatables.net-select/js/dataTables.select.min.js"
]
```
