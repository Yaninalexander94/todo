import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-questions',
  templateUrl: './todo.html',
  styleUrls: ['./todo.scss'],
  standalone: true,
  imports: [
    RouterOutlet,
  ],
})
export class Todo {
}
