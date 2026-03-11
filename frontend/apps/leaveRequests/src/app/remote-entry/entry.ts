import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface LeaveRequest {
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  notes: string;
}

@Component({
  selector: 'app-leave-requests-entry',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './entry.html',
  styleUrl: './entry.scss',
})
export class RemoteEntry {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  protected readonly loading = signal(false);
  protected readonly submitted = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    employeeName: ['', Validators.required],
    leaveType: ['annual', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    notes: [''],
  });

  protected submit(): void {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    this.http.post<LeaveRequest>('/api/leave-requests', this.form.getRawValue()).subscribe({
      next: () => {
        this.submitted.set(true);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Echec de l\'envoi. Veuillez réessayer.');
        this.loading.set(false);
      },
    });
  }

  protected reset(): void {
    this.form.reset({ leaveType: 'annual' });
    this.submitted.set(false);
    this.error.set(null);
  }
}
