import { HttpErrorResponse } from '@angular/common/http';
import { assignStrict } from '../../../../../shared';
import { ITodoItem } from '../../interfaces';

export class TodoListState {
  public readonly error: HttpErrorResponse | null = null;
  public readonly loading: boolean = false;
  public readonly value: ITodoItem[] = [];

  constructor(state?: Partial<TodoListState>) {
    assignStrict(this, state);
  }
}
