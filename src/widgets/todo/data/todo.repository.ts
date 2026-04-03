import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JSON_DB_BASE_URL } from '../../../shared';
import { ITodoItem } from '../core';

/**
 * Репозиторий для работы с TODO
 */
@Injectable()
export class TodoRepository {
  constructor(
    private readonly http: HttpClient,
  ) {
  }

  /**
   * Загрузить список TODO
   */
  public getTodoList(): Observable<ITodoItem[]> {
    return this.http.get<ITodoItem[]>(`${ JSON_DB_BASE_URL }/todo`);
  }

  /**
   * Обновление элемента списка TODO
   */
  public updateTodoItem(item: ITodoItem): Observable<ITodoItem> {
    return this.http.patch<ITodoItem>(`${ JSON_DB_BASE_URL }/todo/${ item.id }`, item);
  }

  /**
   * Удаление элемента списка TODO
   */
  public deleteTodoItem(id: string): Observable<ITodoItem> {
    return this.http.delete<ITodoItem>(`${ JSON_DB_BASE_URL }/todo/${ id }`);
  }

  /**
   * Добавление элемента списка TODO
   */
  public addTodoItem(item: Partial<ITodoItem>): Observable<ITodoItem[]> {
    return this.http.post<ITodoItem[]>(`${ JSON_DB_BASE_URL }/todo`, item);
  }
}
