import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';
import { PromptService, Prompt, ApiResponse } from '../../services/prompt.service';

/**
 * PromptListComponent displays all available prompts
 * Users can click on a prompt to view details or click a button to create a new prompt
 */
@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  template: `
    <div class="container">
      <div class="header">
        <h1>AI Prompt Library</h1>
        <p>Browse and explore a collection of AI prompts</p>
      </div>

      <!-- Create New Prompt Button -->
      <div class="actions">
        <a routerLink="/create" class="btn btn-primary">
          + Create New Prompt
        </a>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading">
        <p>Loading prompts...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="error" class="error">
        <p>{{ error }}</p>
        <button (click)="loadPrompts()" class="btn btn-secondary">
          Retry
        </button>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && !error && prompts.length === 0" class="empty">
        <p>No prompts found. <a routerLink="/create">Create the first one!</a></p>
      </div>

      <!-- Prompts List -->
      <div *ngIf="!loading && !error && prompts.length > 0" class="prompts-grid">
        <div 
          *ngFor="let prompt of prompts" 
          class="prompt-card"
          [routerLink]="['/detail', prompt.id]"
        >
          <div class="prompt-header">
            <h3>{{ prompt.title }}</h3>
            <span class="complexity" [ngClass]="'complexity-' + prompt.complexity">
              Level {{ prompt.complexity }}
            </span>
          </div>
          
          <p class="prompt-preview">
            {{ prompt.content | slice:0:150 }}{{ prompt.content.length > 150 ? '...' : '' }}
          </p>
          
          <div class="prompt-footer">
            <span class="views">👁️ {{ prompt.view_count }} views</span>
            <span class="date">{{ formatDate(prompt.created_at) }}</span>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <p>Total prompts: {{ prompts.length }}</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
    }

    .header h1 {
      font-size: 2.5rem;
      color: #333;
      margin-bottom: 10px;
    }

    .header p {
      font-size: 1.1rem;
      color: #666;
    }

    .actions {
      text-align: center;
      margin-bottom: 30px;
    }

    .btn {
      padding: 10px 20px;
      border-radius: 5px;
      text-decoration: none;
      font-weight: 500;
      cursor: pointer;
      border: none;
      transition: all 0.3s ease;
      display: inline-block;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background-color: #0056b3;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .loading,
    .error,
    .empty {
      text-align: center;
      padding: 40px;
      background-color: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .error {
      background-color: #fff5f5;
      color: #721c24;
    }

    .empty {
      background-color: #f0f7ff;
      color: #004085;
    }

    .prompts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .prompt-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
    }

    .prompt-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .prompt-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 15px;
      gap: 10px;
    }

    .prompt-header h3 {
      margin: 0;
      font-size: 1.3rem;
      color: #333;
      flex: 1;
    }

    .complexity {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.85rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .complexity-1, .complexity-2, .complexity-3 {
      background-color: #d4edda;
      color: #155724;
    }

    .complexity-4, .complexity-5, .complexity-6, .complexity-7 {
      background-color: #fff3cd;
      color: #856404;
    }

    .complexity-8, .complexity-9, .complexity-10 {
      background-color: #f8d7da;
      color: #721c24;
    }

    .prompt-preview {
      color: #666;
      font-size: 0.95rem;
      line-height: 1.5;
      margin: 0;
      flex: 1;
      margin-bottom: 15px;
    }

    .prompt-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      color: #999;
      border-top: 1px solid #eee;
      padding-top: 10px;
    }

    .footer {
      text-align: center;
      color: #666;
      margin-top: 40px;
    }
  `]
})
export class PromptListComponent implements OnInit {
  prompts: Prompt[] = [];
  loading = false;
  error: string | null = null;

  constructor(private promptService: PromptService) { }

  ngOnInit(): void {
    this.loadPrompts();
  }

  /**
   * Load all prompts from the backend
   */
  loadPrompts(): void {
    this.loading = true;
    this.error = null;

    this.promptService.getAllPrompts().subscribe({
      next: (response: ApiResponse) => {
        if (response.success && response.data) {
          this.prompts = response.data;
        } else {
          this.error = 'Failed to load prompts';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading prompts:', err);
        this.error = 'Failed to connect to the server. Make sure the backend is running.';
        this.loading = false;
      }
    });
  }

  /**
   * Format date to a readable string
   */
  formatDate(dateString: string | undefined): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
