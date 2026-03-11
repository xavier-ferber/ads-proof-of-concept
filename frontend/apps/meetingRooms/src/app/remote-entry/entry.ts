import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface Room {
  id: number;
  name: string;
  capacity: number;
}

interface BookingRequest {
  roomId: number;
  title: string;
  date: string;
  startTime: string;
  durationMinutes: number;
}

@Component({
  selector: 'app-meeting-rooms-entry',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './entry.html',
  styleUrl: './entry.scss',
})
export class RemoteEntry implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  protected readonly rooms = signal<Room[]>([]);
  protected readonly loading = signal(false);
  protected readonly submitted = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    roomId: [0, [Validators.required, Validators.min(1)]],
    title: ['', Validators.required],
    date: ['', Validators.required],
    startTime: ['', Validators.required],
    durationMinutes: [60, Validators.required],
  });

  ngOnInit(): void {
    this.http.get<Room[]>('/api/meeting-rooms/rooms').subscribe({
      next: (rooms) => this.rooms.set(rooms),
      error: () => this.error.set('Impossible de charger les salles. Veuillez rafraichir la page.'),
    });
  }

  protected submit(): void {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    this.http.post<BookingRequest>('/api/meeting-rooms/bookings', this.form.getRawValue()).subscribe({
      next: () => {
        this.submitted.set(true);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Echec de la réservation. Veuillez réessayer.');
        this.loading.set(false);
      },
    });
  }

  protected reset(): void {
    this.form.reset({ durationMinutes: 60, roomId: 0 });
    this.submitted.set(false);
    this.error.set(null);
  }
}
