import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-us',
  imports: [CommonModule],
  templateUrl: './why-us.html',
  styleUrl: './why-us.css'
})
export class WhyUs {
  stats = [
    { number: '500+', label: 'Organizations Protected' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '15+', label: 'Years Experience' },
    { number: '24/7', label: 'Expert Support' },
  ];

  reasons = [
    {
      icon: '🌍',
      title: 'Global Standards',
      description: 'We follow internationally recognized frameworks including ISO 27001, NIST, and CIS Controls to ensure world-class security.',
    },
    {
      icon: '👨‍💼',
      title: 'Industry Experts',
      description: 'Our team consists of certified security professionals with decades of combined experience across various industries.',
    },
    {
      icon: '🕐',
      title: '24/7 Consulting Support',
      description: 'Security threats don\'t follow business hours. Our experts are available around the clock to support your needs.',
    },
    {
      icon: '🔬',
      title: 'Proven Methodology',
      description: 'Our structured assessment methodology has been refined through hundreds of successful engagements worldwide.',
    },
    {
      icon: '📊',
      title: 'Detailed Reporting',
      description: 'Receive comprehensive reports with actionable insights, risk rankings, and clear remediation roadmaps.',
    },
    {
      icon: '🤝',
      title: 'Long-Term Partnership',
      description: 'We don\'t just deliver reports — we build lasting relationships to continuously improve your security posture.',
    },
  ];
}