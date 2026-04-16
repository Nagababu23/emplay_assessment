import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PromptService, Prompt, ApiResponse } from '../../services/prompt.service';

/**
 * PromptDetailComponent displays the full details of a single prompt
 * Shows title, content, complexity, view count, and creation date
 */
@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <!-- Back Button -->
      <div class="back-button">
        <a routerLink="/">← Back to Prompts</a>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading">
        <p>Loading prompt details...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="error">
        <p>{{ error }}</p>
        <a routerLink="/" class="btn btn-secondary">
          Back to Prompts
        </a>
      </div>

      <!-- Prompt Details -->
      <div *ngIf="prompt && !loading && !error" class="prompt-details">
        <div class="detail-header">
          <h1>{{ prompt.title }}</h1>
          <div class="meta-info">
            <span class="complexity" [ngClass]="'complexity-' + prompt.complexity">
              Complexity: Level {{ prompt.complexity }}
            </span>
            <span class="views">👁️ {{ prompt.view_count }} views</span>
            <span class="date">📅 {{ formatDate(prompt.created_at) }}</span>
          </div>
        </div>

        <div class="detail-body">
          <div class="content-section">
            <h2>Prompt Content</h2>
            <div class="prompt-content">
              {{ prompt.content }}
            </div>
          </div>

          <div class="info-section">
            <h3>Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <label>ID:</label>
                <span>{{ prompt.id }}</span>
              </div>
              <div class="info-item">
                <label>Complexity Level:</label>
                <span>{{ prompt.complexity }} / 10</span>
              </div>
              <div class="info-item">
                <label>Total Views:</label>
                <span>{{ prompt.view_count }}</span>
              </div>
              <div class="info-item">
                <label>Created:</label>
                <span>{{ formatFullDate(prompt.created_at) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="actions">
          <a routerLink="/create" class="btn btn-primary">
            Create Another Prompt
          </a>
          <a routerLink="/" class="btn btn-secondary">
            Back to List
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    }

    .back-button {
      margin-bottom: 20px;
    }

    .back-button a {
      color: #007bff;
      text-decoration: none;
      font-weight: 500;
      display: inline-block;
    }

    .back-button a:hover {
      text-decoration: underline;
    }

    .loading,
    .error {
      text-align: center;
      padding: 40px;
      background-color: #f8f9fa;
      border-radius: 8px;
    }

    .error {
      background-color: #fff5f5;
      color: #721c24;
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

    .btn-secondary:hover {
      background-color: #5a6268;
    }

    .prompt-details {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 30px;
      margin-bottom: 20px;
    }

    .detail-header {
      margin-bottom: 30px;
    }

    .detail-header h1 {
      margin: 0 0 15px 0;
      font-size: 2.2rem;
      color: #333;
    }

    .meta-info {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      align-items: center;
    }

    .complexity {
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 0.9rem;
      font-weight: 600;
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

    .views,
    .date {
      font-size: 0.95rem;
      color: #666;
    }

    .detail-body {
      display: grid;
      gap: 30px;
      margin-bottom: 30px;
    }

    .content-section {
      border-bottom: 1px solid #eee;
      padding-bottom: 20px;
    }

    .content-section h2 {
      font-size: 1.3rem;
      color: #333;
      margin: 0 0 15px 0;
    }

    .prompt-content {
      background-color: #f8f9fa;
      padding: 20px;
      border-radius: 6px;
      line-height: 1.8;
      color: #444;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .info-section h3 {
      font-size: 1.1rem;
      color: #333;
      margin: 0 0 15px 0;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
    }

    .info-item label {
      font-weight: 600;
      color: #666;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 5px;
    }

    .info-item span {
      color: #333;
      font-size: 1rem;
    }

    .actions {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }
  `]
})
export class PromptDetailComponent implements OnInit {
  prompt: Prompt | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private promptService: PromptService
  ) { }

  ngOnInit(): void {
    // Get the prompt ID from URL parameters
    this.route.params.subscribe(params => {
      const promptId = params['id'];
      if (promptId) {
        this.loadPrompt(promptId);
      }
    });
  }

  /**
   * Load a single prompt by ID
   */
  loadPrompt(id: number): void {
    this.loading = true;
    this.error = null;

    this.promptService.getPromptById(id).subscribe({
      next: (response: ApiResponse) => {
        if (response.success && response.data) {
          this.prompt = response.data;
        } else {
          this.error = 'Failed to load prompt details';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading prompt:', err);
        this.error = 'Failed to load prompt. The prompt may no longer exist.';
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

  /**
   * Format date to a full date and time string
   */
  formatFullDate(dateString: string | undefined): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
