import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { Config } from 'datatables.net';

import { DataTablesModule } from '../../../lib';
import { personColumns } from './person-columns';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
  imports: [DataTablesModule, MarkdownComponent, RouterLink]
})
export class WelcomeComponent {
  protected readonly installMd = 'assets/docs/welcome/installation.md';

  protected readonly dtOptions: Config = {
    ajax: 'data/data.json',
    columns: personColumns(),
    pageLength: 5,
    lengthMenu: [5, 10, 25]
  };
}
