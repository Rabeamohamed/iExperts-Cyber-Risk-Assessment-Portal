import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  services = [
    {
      icon: '📋',
      title: 'ISO 27001 Consulting',
      description: 'Full implementation support to achieve ISO 27001 certification and build a robust information security management system.',
    },
    {
      icon: '🔍',
      title: 'Risk Assessment',
      description: 'Identify, analyze, and evaluate information security risks across your entire organization with detailed reporting.',
    },
    {
      icon: '✅',
      title: 'Compliance Audit',
      description: 'Ensure your organization meets regulatory requirements including GDPR, HIPAA, PCI-DSS and local regulations.',
    },
    {
      icon: '🏛️',
      title: 'Security Governance',
      description: 'Establish strong security policies, frameworks, and governance structures aligned with business objectives.',
    },
    {
      icon: '📝',
      title: 'Audit Preparation',
      description: 'Prepare your team and systems for internal or external security audits with confidence and clarity.',
    },
    {
      icon: '🎓',
      title: 'Security Awareness',
      description: 'Train your employees to recognize and respond to cyber threats through engaging awareness programs.',
    },
  ];
}