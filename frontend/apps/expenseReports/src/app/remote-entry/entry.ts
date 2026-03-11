import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface ExpenseReport {
  description: string;
  amount: number;
  category: string;
  date: string;
}

@Component({
  selector: 'app-expense-reports-entry',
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
    description: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    category: ['travel', Validators.required],
    date: ['', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    this.http.post<ExpenseReport>('/api/expense-reports', this.form.getRawValue()).subscribe({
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
    this.form.reset({ category: 'travel', amount: 0 });
    this.submitted.set(false);
    this.error.set(null);
  }
}
