import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssessmentService } from '../../../../core/services/assessment.service';
import { AssessmentRequest, AssessmentStatus } from '../../../../core/model/assessment.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private service = inject(AssessmentService);

  requests = signal<AssessmentRequest[]>([]);
  selectedRequest = signal<AssessmentRequest | null>(null);
  isLoading = signal(true);
  isUpdating = signal(false);
  filterStatus = signal<string>('All');

  statuses = ['All', 'Pending', 'Reviewed', 'Completed'];

  filteredRequests = computed(() => {
    const filter = this.filterStatus();
    const all = this.requests();
    if (filter === 'All') return all;
    return all.filter(r => r.status === filter);
  });

  stats = computed(() => {
    const all = this.requests();
    return {
      total: all.length,
      pending: all.filter(r => r.status === 'Pending').length,
      reviewed: all.filter(r => r.status === 'Reviewed').length,
      completed: all.filter(r => r.status === 'Completed').length,
    };
  });

  AssessmentStatus = AssessmentStatus;

  ngOnInit() {
    this.loadRequests();
  }

  loadRequests() {
    this.isLoading.set(true);
    this.service.getAll().subscribe({
      next: (data) => {
        this.requests.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  selectRequest(request: AssessmentRequest) {
    this.selectedRequest.set(request);
  }

  closeModal() {
    this.selectedRequest.set(null);
  }

  updateStatus(id: number, status: AssessmentStatus) {
    this.isUpdating.set(true);
    this.service.updateStatus(id, { status }).subscribe({
      next: () => {
        this.loadRequests();
        this.closeModal();
        this.isUpdating.set(false);
      },
      error: () => this.isUpdating.set(false)
    });
  }

  deleteRequest(id: number) {
    if (!confirm('Are you sure you want to delete this request?')) return;
    this.service.delete(id).subscribe({
      next: () => {
        this.loadRequests();
        this.closeModal();
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'Reviewed': return 'status-reviewed';
      case 'Completed': return 'status-completed';
      default: return '';
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }
}