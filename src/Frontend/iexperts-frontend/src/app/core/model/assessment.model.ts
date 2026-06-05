export enum AssessmentStatus {
  Pending = 1,
  Reviewed = 2,
  Completed = 3
}

export enum CompanySize {
  Small = 1,
  Medium = 2,
  Large = 3,
  Enterprise = 4
}

export enum ServiceType {
  ISO27001 = 1,
  RiskAssessment = 2,
  ComplianceAudit = 3,
  SecurityGovernance = 4,
  SecurityAwareness = 5,
  Other = 6
}

export interface AssessmentRequest {
  id: number;
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  industry: string;
  companySize: string;
  requiredService: string;
  message: string;
  status: string;
  adminNotes?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface CreateAssessmentRequest {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  industry: string;
  companySize: CompanySize;
  requiredService: ServiceType;
  message: string;
}

export interface UpdateAssessmentStatus {
  status: AssessmentStatus;
}