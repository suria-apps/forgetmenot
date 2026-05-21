import { Note } from './note.model';

export interface CommandState {
  loading: boolean;
  result: unknown;
  error: unknown;
}

export type CommandResult =
  | { function: 'createNote'; note: Note }
  | { function: 'getNotes'; notes: Note[] }
  | { function: 'deleteNotes'; id: number };
