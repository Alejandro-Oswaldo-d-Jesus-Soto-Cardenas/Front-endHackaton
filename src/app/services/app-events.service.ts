import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export type AppEvent = { type: string; payload?: any };

@Injectable({ providedIn: 'root' })
export class AppEventsService {
  private events$ = new Subject<AppEvent>();

  emit(event: AppEvent) {
    this.events$.next(event);
  }

  on(): Observable<AppEvent> {
    return this.events$.asObservable();
  }
}
