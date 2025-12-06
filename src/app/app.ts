import {Component, signal} from '@angular/core';
import {MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';

@Component({
  selector: 'app-root',
  imports: [MatFormField, MatDatepicker, MatDatepickerToggle, MatHint, MatInput, MatDatepickerInput, MatLabel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('broken-datepicker');
}
