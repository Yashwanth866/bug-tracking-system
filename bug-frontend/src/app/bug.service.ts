import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/* ==============================
   ✅ BUG MODEL (FINAL)
============================== */
export interface Bug {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string; // ISO string
}

/* ==============================
   ✅ SERVICE
============================== */
@Injectable({
  providedIn: 'root'
})
export class BugService {

  private apiUrl = 'http://localhost:5284/api/Bug';

  constructor(private http: HttpClient) {}

  getBugs(): Observable<Bug[]> {
    return this.http.get<Bug[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  addBug(bug: Bug): Observable<Bug> {
    return this.http.post<Bug>(this.apiUrl, bug)
      .pipe(catchError(this.handleError));
  }

  updateBug(bug: Bug): Observable<Bug> {
    return this.http.put<Bug>(`${this.apiUrl}/${bug.id}`, bug)
      .pipe(catchError(this.handleError));
  }

  deleteBug(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error:', error);

    let message = 'Something went wrong!';

    if (error.error instanceof ErrorEvent) {
      message = `Client Error: ${error.error.message}`;
    } else {
      message = `Server Error: ${error.status} - ${error.message}`;
    }

    return throwError(() => new Error(message));
  }
}