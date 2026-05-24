import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as noteActionTypes from './note.actions';
import { catchError, concatMap, from, map, of, switchMap, tap } from 'rxjs';
import { MessageService } from 'primeng/api';
import { NotesService } from '../../../core/services/notes.service';

@Injectable()
export class NoteEffects {
  private readonly actions$ = inject(Actions);
  private readonly notesApiService = inject(NotesService);
  private readonly toasterService = inject(MessageService);

  createNoteNotificationEffect$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(noteActionTypes.createNoteSuccess),
        tap(() => {
          this.toasterService.add({
            severity: 'success',
            summary: `Note Added`,
            detail: `Your note was added succesfully`,
          });
        }),
      );
    },
    { dispatch: false },
  );

  deleteNotesEffect$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(noteActionTypes.deleteNoteRequest),
      concatMap(({ id }) => {
        return from(this.notesApiService.deleteNote(id)).pipe(
          switchMap(() => [noteActionTypes.deleteNoteSuccess({ id })]),
        );
      }),
    );
  });

  deleteNoteNotificaitonEffect$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(noteActionTypes.deleteNoteSuccess),
        tap(() => {
          this.toasterService.add({
            severity: 'success',
            summary: `Note Deleted`,
            detail: `Your note was deleted succesfully`,
          });
        }),
      );
    },
    { dispatch: false },
  );
}
