import { Component } from '@angular/core';
import { BugComponent } from './bug/bug';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BugComponent],
  template: `<app-bug></app-bug>`
})
export class AppComponent { }