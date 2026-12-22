# EventHub — Catalogue d’événements

Application Angular 21 standalone réalisée côté client pour présenter les activités d’une association étudiante (ateliers, conférences, rencontres et compétitions), filtrer les événements, gérer une sélection de favoris et consulter les détails de chaque événement.

## Versions utilisées

- **Angular** : `21.2.0` (`@angular/core`, `@angular/router`, `@angular/common`, `@angular/forms`)
- **Angular CLI** : `21.2.29`
- **TypeScript** : `~5.9.2`
- **Node.js** : `24.21.0`
- **npm** : `12.2.2`

## Installation et lancement

```bash
npm install
npm start
```

L’application est accessible sur `http://localhost:4200/` (redirection automatique vers `/events`).

Pour compiler en production ou lancer les tests unitaires :

```bash
npm run build
npm test
```

## Structure des composants

- **Header** (`src/app/header`) : Affiche le titre de l’application *EventHub* et la barre de navigation principale avec `routerLink` et `routerLinkActive` pour distinguer la page active.
- **EventList** (`src/app/event-list`) : Gère la liste des événements, le filtre par catégorie, la recherche textuelle et la sélection des favoris à l’aide de Signals (`signal()`, `computed()`, `set()`, `update()`).
- **EventCard** (`src/app/event-card`) : Reçoit un événement via `input()`, affiche ses informations principales avec des pipes (`date`, `currency`, `uppercase`) et émet les actions de favoris vers le parent via `output()`.
- **EventDetails** (`src/app/event-details`) : Récupère l’identifiant `:id` de la route grâce à `withComponentInputBinding()` et `input()`, puis affiche la fiche complète de l’événement ou un message d’erreur s’il n’existe pas.
- **About** (`src/app/about`) : Page de présentation de l’association et de l’architecture de l’application, chargée en *lazy loading* via `loadComponent()`.
- **NotFound** (`src/app/not-found`) : Page 404 affichée pour toute URL inconnue (`**`) avec un lien de retour vers le catalogue.

## Fonctionnalités réalisées

- Architecture **standalone** Angular 21 sans NgModules.
- Gestion d’état réactive avec **Signals** (`signal()`, `computed()`, `set()`, `update()`).
- Communication parent/enfant avec `input()` et `output()`.
- Syntaxe de contrôle de flux native : `@for (...; track event.id)`, `@empty` (« Aucun événement disponible »), `@if` / `@else`.
- Data binding complet : interpolation, `[src]`, `[class.active]`, `(click)` et `[(ngModel)]` pour la recherche.
- Pipes intégrés : `DatePipe`, `CurrencyPipe`, `UpperCasePipe`.
- Routage avec `provideRouter(routes, withComponentInputBinding())`, redirection `'' -> '/events'`, route paramétrée `/events/:id`, *lazy loading* sur `/about` et route wildcard `**`.
- Mise en page responsive adaptée aux écrans d’ordinateur et de mobile.

## Captures d’écran

> Ajouter ici 2 à 4 captures d’écran de l’application (catalogue, favoris, fiche détail, onglet Network lors du chargement différé de `/about`).
