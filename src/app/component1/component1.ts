import { Component } from '@angular/core';

@Component({
  selector: 'app-component1',
  imports: [],
  templateUrl: './component1.html',
  styleUrl: './component1.css'
})
export class Component1 {
today = new Date();
  endYear = new Date(this.today.getFullYear(), 11, 31);

  get daysLeft() {
    const diff = this.endYear.getTime() - this.today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
}
