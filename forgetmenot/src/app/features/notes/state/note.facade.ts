import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import * as noteActionTypes from './note.actions';
import { selectUserNotes, selectIsGridViewable } from './note.selector';

@Injectable({ providedIn: 'root' })
export class NoteCrudFacade {
  private readonly store = inject(Store);
  public notes$ = this.store.select(selectUserNotes);
  public isGridViewable = this.store.selectSignal(selectIsGridViewable);

  public deleteNote(id: number) {
    this.store.dispatch(noteActionTypes.deleteNoteRequest({ id }));
  }

  public disableGrid() {
    this.store.dispatch(noteActionTypes.disableGridRequest());
  }
}
