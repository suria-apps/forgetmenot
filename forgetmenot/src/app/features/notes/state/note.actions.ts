import { createAction, props } from '@ngrx/store';
import { Note } from '../../../shared/models/note.model';

export const getNotesSuccess = createAction(
  '[Note] Retrieved Successfully',
  props<{ notes: Note[] }>(),
);

export const createNoteSuccess = createAction(
  '[Note] Created Succesfully',
  props<{ note: Note }>(),
);

export const createNoteFailure = createAction('[Note] Create Failure', props<{ error: unknown }>());

export const deleteNoteRequest = createAction('[Note] Delete Request', props<{ id: number }>());

export const deleteNoteSuccess = createAction(
  '[Note] Delete Request Success',
  props<{ id: number }>(),
);

export const disableGridRequest = createAction('[TEST]');
