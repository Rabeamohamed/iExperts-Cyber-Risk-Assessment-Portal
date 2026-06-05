import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  scrollToAssessment() {
    const el = document.getElementById('assessment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}