import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css'
})
export class Testimonials {
  activeIndex = signal(0);

  testimonials = [
    {
      name: 'Ahmed Al-Rashid',
      role: 'CTO',
      company: 'TechCorp Egypt',
      image: 'AR',
      rating: 5,
      text: 'iExperts transformed our security posture completely. Their ISO 27001 implementation was flawless and their team was professional throughout the entire process.',
    },
    {
      name: 'Sara Mohamed',
      role: 'IT Director',
      company: 'FinanceHub',
      image: 'SM',
      rating: 5,
      text: 'The risk assessment conducted by iExperts identified critical vulnerabilities we had no idea existed. Their detailed report and remediation plan was exactly what we needed.',
    },
    {
      name: 'Khaled Hassan',
      role: 'CEO',
      company: 'MedTech Solutions',
      image: 'KH',
      rating: 5,
      text: 'Outstanding service from start to finish. The security awareness training completely changed how our employees think about cybersecurity threats.',
    },
    {
      name: 'Nour Ibrahim',
      role: 'CISO',
      company: 'RetailPro',
      image: 'NI',
      rating: 5,
      text: 'We passed our compliance audit on the first attempt thanks to iExperts. Their audit preparation support was comprehensive and their expertise is unmatched.',
    },
  ];

  setActive(index: number) {
    this.activeIndex.set(index);
  }

  next() {
    this.activeIndex.set((this.activeIndex() + 1) % this.testimonials.length);
  }

  prev() {
    this.activeIndex.set(
      (this.activeIndex() - 1 + this.testimonials.length) % this.testimonials.length
    );
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}