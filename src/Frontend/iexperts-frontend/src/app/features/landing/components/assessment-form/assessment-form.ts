import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AssessmentService } from '../../../../core/services/assessment.service';
import { CompanySize, ServiceType } from '../../../../core/model/assessment.model';

@Component({
  selector: 'app-assessment-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './assessment-form.html',
  styleUrl: './assessment-form.css'
})
export class AssessmentForm {
  private fb = inject(FormBuilder);
  private service = inject(AssessmentService);

  isSubmitting = signal(false);
  isSuccess = signal(false);
  isError = signal(false);

  companySizes = [
    { value: CompanySize.Small, label: 'Small (1–50 employees)' },
    { value: CompanySize.Medium, label: 'Medium (51–200 employees)' },
    { value: CompanySize.Large, label: 'Large (201–1000 employees)' },
    { value: CompanySize.Enterprise, label: 'Enterprise (1000+ employees)' },
  ];

  serviceTypes = [
    { value: ServiceType.ISO27001, label: 'ISO 27001 Consulting' },
    { value: ServiceType.RiskAssessment, label: 'Risk Assessment' },
    { value: ServiceType.ComplianceAudit, label: 'Compliance Audit' },
    { value: ServiceType.SecurityGovernance, label: 'Security Governance' },
    { value: ServiceType.SecurityAwareness, label: 'Security Awareness' },
    { value: ServiceType.Other, label: 'Other' },
  ];

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    companyName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    industry: ['', [Validators.required, Validators.maxLength(100)]],
    companySize: [null as CompanySize | null, Validators.required],
    requiredService: [null as ServiceType | null, Validators.required],
    message: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }

  getError(field: string): string {
    const control = this.form.get(field);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'This field is required.';
    if (control.errors['email']) return 'Please enter a valid email.';
    if (control.errors['pattern']) return 'Please enter a valid phone number.';
    if (control.errors['maxlength']) return `Maximum length exceeded.`;
    return '';
  }

  // onSubmit() {
  //   console.log('Form valid:', this.form.valid);
  //   console.log('Form value:', this.form.value);
  //   if (this.form.invalid) {
  //     this.form.markAllAsTouched();
  //     return;
  //   }

  //   this.isSubmitting.set(true);
  //   this.isError.set(false);

  //   this.service.create(this.form.value as any).subscribe({
  //     next: () => {
  //       this.isSubmitting.set(false);
  //       this.isSuccess.set(true);
  //       this.form.reset();
  //     },
  //     error: () => {
  //       this.isSubmitting.set(false);
  //       this.isError.set(true);
  //     }
  //   });
  // }
  onSubmit() {
  console.log('Form valid:', this.form.valid);
  console.log('Form value:', this.form.value);

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  this.isSubmitting.set(true);
  this.isError.set(false);

  const formValue = {
    ...this.form.value,
    companySize: Number(this.form.value.companySize),
    requiredService: Number(this.form.value.requiredService),
  };

  this.service.create(formValue as any).subscribe({
    next: () => {
      this.isSubmitting.set(false);
      this.isSuccess.set(true);
      this.form.reset();
    },
    error: (err) => {
      console.error('API Error:', err);
      this.isSubmitting.set(false);
      this.isError.set(true);
    }
  });
}
}