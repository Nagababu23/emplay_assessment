import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interface for Prompt data structure
 */
export interface Prompt {
  id?: number;
  title: string;
  content: string;
  complexity: number;
  created_at?: string;
  view_count?: number;
}

/**
 * API response interface
 */
export interface ApiResponse {
  success: boolean;
  data?: any;
  message?: string;
  errors?: any;
  error?: string;
  count?: number;
}

/**
 * PromptService handles all API calls to the Django backend
 */
@Injectable({
  providedIn: 'root'
})
export class PromptService {
  private apiUrl = 'http://localhost:8000/prompts';

  constructor(private http: HttpClient) { }

  /**
   * Fetch all prompts from the backend
   */
  getAllPrompts(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/`);
  }

  /**
   * Fetch a single prompt by ID
   * Also increments the view count on the backend
   */
  getPromptById(id: number): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/${id}/`);
  }

  /**
   * Create a new prompt
   */
  createPrompt(prompt: Prompt): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiUrl}/`, prompt);
  }
}
