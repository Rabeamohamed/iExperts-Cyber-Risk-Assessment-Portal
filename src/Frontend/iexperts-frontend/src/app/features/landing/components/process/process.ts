import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process',
  imports: [CommonModule],
  templateUrl: './process.html',
  styleUrl: './process.css'
})
export class Process {
  steps = [
    {
      number: '01',
      icon: '📝',
      title: 'Submit Request',
      description: 'Fill out our assessment request form with your organization details and security requirements.',
    },
    {
      number: '02',
      icon: '📞',
      title: 'Initial Consultation',
      description: 'Our experts will contact you within 24 hours to discuss your needs and schedule the assessment.',
    },
    {
      number: '03',
      icon: '🔍',
      title: 'Security Assessment',
      description: 'Our certified team conducts a thorough evaluation of your security posture using proven methodologies.',
    },
    {
      number: '04',
      icon: '📊',
      title: 'Report Delivery',
      description: 'Receive a detailed report with findings, risk ratings, and a clear remediation roadmap.',
    },
  ];
}