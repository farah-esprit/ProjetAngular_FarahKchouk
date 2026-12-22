import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS_DATA } from '../data/events.data';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  id = input.required<string>();

  event = computed(() => {
    const numericId = Number(this.id());
    if (Number.isNaN(numericId)) {
      return undefined;
    }
    return EVENTS_DATA.find((e) => e.id === numericId);
  });
}
