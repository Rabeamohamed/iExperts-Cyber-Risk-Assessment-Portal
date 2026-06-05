import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AssessmentRequest,
  CreateAssessmentRequest,
  UpdateAssessmentStatus
} from '../model/assessment.model';

@Injectable({
  providedIn: 'root'
})
export class AssessmentService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7054/api/assessmentrequests';

  getAll(): Observable<AssessmentRequest[]> {
    return this.http.get<AssessmentRequest[]>(this.apiUrl);
  }

  getById(id: number): Observable<AssessmentRequest> {
    return this.http.get<AssessmentRequest>(`${this.apiUrl}/${id}`);
  }

  create(dto: CreateAssessmentRequest): Observable<AssessmentRequest> {
    return this.http.post<AssessmentRequest>(this.apiUrl, dto);
  }

  updateStatus(id: number, dto: UpdateAssessmentStatus): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/status`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}