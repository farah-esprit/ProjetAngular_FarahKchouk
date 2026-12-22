import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EVENTS_DATA } from '../data/events.data';
import { EventCard } from '../event-card/event-card';
import { EventItem } from '../models/event.model';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCard, FormsModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal<EventItem[]>(EVENTS_DATA);
  selectedCategory = signal<string>('Tous');
  searchQuery = signal<string>('');
  favoriteIds = signal<number[]>([]);

  categories = computed(() => {
    const unique = Array.from(new Set(this.events().map((e) => e.category)));
    return ['Tous', ...unique];
  });

  favoritesCount = computed(() => this.favoriteIds().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.events().filter((event) => {
      const matchesCategory = category === 'Tous' || event.category === category;
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.place.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  isFavorite(eventId: number): boolean {
    return this.favoriteIds().includes(eventId);
  }

  onToggleFavorite(eventId: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(eventId) ? ids.filter((id) => id !== eventId) : [...ids, eventId]
    );
  }
}
