### npm

```bash
npm install datatables.net-colreorder@^2 datatables.net-colreorder-dt@^2
```

### angular.json

Add these entries after the ones for DataTables, in `projects > your-app > architect > build > options`.

```json
"styles": [
  "node_modules/datatables.net-colreorder-dt/css/colReorder.dataTables.min.css"
],
"scripts": [
  "node_modules/datatables.net-colreorder/js/dataTables.colReorder.min.js"
]
```
