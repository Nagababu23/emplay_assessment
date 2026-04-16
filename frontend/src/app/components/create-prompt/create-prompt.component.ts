import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PromptService, ApiResponse } from '../../services/prompt.service';

/**
 * CreatePromptComponent allows users to create new AI prompts
 * Uses Angular Reactive Forms for form management and validation
 */
@Component({
  selector: 'app-create-prompt',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <div class="container">
      <!-- Back Button -->
      <div class="back-button">
        <a routerLink="/">← Back to Prompts</a>
      </div>

      <div class="form-wrapper">
        <div class="form-header">
          <h1>Create a New Prompt</h1>
          <p>Share your AI prompt with the community</p>
        </div>

        <!-- Success Message -->
        <div *ngIf="successMessage" class="success">
          <p>{{ successMessage }}</p>
          <a routerLink="/" class="btn btn-primary">
            View All Prompts
          </a>
        </div>

        <!-- Form -->
        <form *ngIf="!successMessage" [formGroup]="promptForm" (ngSubmit)="onSubmit()">
          
          <!-- Title Field -->
          <div class="form-group">
            <label for="title">Prompt Title <span class="required">*</span></label>
            <input
              type="text"
              id="title"
              formControlName="title"
              placeholder="Enter a descriptive title..."
              class="form-control"
              [class.is-invalid]="isFieldInvalid('title')"
            />
            <div *ngIf="isFieldInvalid('title')" class="form-error">
              <p *ngIf="promptForm.get('title')?.errors?.['required']">
                Title is required
              </p>
              <p *ngIf="promptForm.get('title')?.errors?.['minlength']">
                Title must be at least 3 characters long
              </p>
            </div>
            <small class="form-hint">
              Minimum 3 characters ({{ titleLength }}/255)
            </small>
          </div>

          <!-- Content Field -->
          <div class="form-group">
            <label for="content">Prompt Content <span class="required">*</span></label>
            <textarea
              id="content"
              formControlName="content"
              placeholder="Enter the full prompt content..."
              class="form-control textarea"
              rows="8"
              [class.is-invalid]="isFieldInvalid('content')"
            ></textarea>
            <div *ngIf="isFieldInvalid('content')" class="form-error">
              <p *ngIf="promptForm.get('content')?.errors?.['required']">
                Content is required
              </p>
              <p *ngIf="promptForm.get('content')?.errors?.['minlength']">
                Content must be at least 10 characters long
              </p>
            </div>
            <small class="form-hint">
              Minimum 10 characters ({{ contentLength }}/∞)
            </small>
          </div>

          <!-- Complexity Field -->
          <div class="form-group">
            <label for="complexity">Complexity Level <span class="required">*</span></label>
            <div class="complexity-selector">
              <input
                type="range"
                id="complexity"
                formControlName="complexity"
                min="1"
                max="10"
                class="complexity-slider"
              />
              <div class="complexity-value">
                <span class="level">Level {{ complexityValue }}</span>
                <span class="label">{{ complexityLabel }}</span>
              </div>
            </div>
            <div *ngIf="isFieldInvalid('complexity')" class="form-error">
              <p>Complexity must be between 1 and 10</p>
            </div>
            <div class="complexity-guide">
              <span>1-3: Easy</span>
              <span>4-7: Medium</span>
              <span>8-10: Hard</span>
            </div>
          </div>

          <!-- Error Message -->
          <div *ngIf="error" class="error">
            <p>{{ error }}</p>
          </div>

          <!-- Submit Buttons -->
          <div class="form-actions">
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="!promptForm.valid || submitting"
            >
              {{ submitting ? 'Creating...' : 'Create Prompt' }}
            </button>
            <a routerLink="/" class="btn btn-secondary">
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 700px;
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

    .form-wrapper {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 30px;
    }

    .form-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .form-header h1 {
      margin: 0 0 10px 0;
      font-size: 2rem;
      color: #333;
    }

    .form-header p {
      margin: 0;
      color: #666;
      font-size: 0.95rem;
    }

    .form-group {
      margin-bottom: 25px;
    }

    .form-group label {
      display: block;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
      font-size: 1rem;
    }

    .required {
      color: #dc3545;
    }

    .form-control {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      font-family: inherit;
      transition: border-color 0.2s;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    .form-control.is-invalid {
      border-color: #dc3545;
    }

    .form-control.is-invalid:focus {
      box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
    }

    .textarea {
      resize: vertical;
      min-height: 120px;
    }

    .form-error {
      color: #dc3545;
      font-size: 0.85rem;
      margin-top: 5px;
    }

    .form-error p {
      margin: 3px 0;
    }

    .form-hint {
      display: block;
      color: #999;
      font-size: 0.85rem;
      margin-top: 5px;
    }

    .complexity-selector {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .complexity-slider {
      flex: 1;
      height: 6px;
      border-radius: 3px;
      background: linear-gradient(to right, #d4edda, #fff3cd, #f8d7da);
      outline: none;
      -webkit-appearance: none;
      cursor: pointer;
    }

    .complexity-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #007bff;
      cursor: pointer;
    }

    .complexity-slider::-moz-range-thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #007bff;
      cursor: pointer;
      border: none;
    }

    .complexity-value {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 100px;
      text-align: center;
    }

    .complexity-value .level {
      font-weight: 600;
      color: #333;
      font-size: 1.1rem;
    }

    .complexity-value .label {
      font-size: 0.85rem;
      color: #666;
    }

    .complexity-guide {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: #999;
      margin-top: 8px;
    }

    .success {
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      color: #155724;
      padding: 20px;
      border-radius: 6px;
      text-align: center;
    }

    .success p {
      margin: 0 0 15px 0;
      font-size: 1.1rem;
    }

    .error {
      background-color: #fff5f5;
      border: 1px solid #f8d7da;
      color: #721c24;
      padding: 15px;
      border-radius: 6px;
      margin-bottom: 20px;
    }

    .error p {
      margin: 0;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
      margin-top: 30px;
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
      font-size: 1rem;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-primary:disabled {
      background-color: #b3d9ff;
      cursor: not-allowed;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
    }
  `]
})
export class CreatePromptComponent implements OnInit {
  promptForm: FormGroup;
  submitting = false;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private promptService: PromptService,
    private router: Router
  ) {
    // Initialize the form with validators
    this.promptForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(10)]],
      complexity: [5, [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  ngOnInit(): void {
  }

  /**
   * Check if a form field is invalid and touched
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.promptForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Get the current title length
   */
  get titleLength(): number {
    return this.promptForm.get('title')?.value?.length || 0;
  }

  /**
   * Get the current content length
   */
  get contentLength(): number {
    return this.promptForm.get('content')?.value?.length || 0;
  }

  /**
   * Get the current complexity value
   */
  get complexityValue(): number {
    return this.promptForm.get('complexity')?.value || 5;
  }

  /**
   * Get the complexity label based on the value
   */
  get complexityLabel(): string {
    const value = this.complexityValue;
    if (value <= 3) return 'Easy';
    if (value <= 7) return 'Medium';
    return 'Hard';
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (!this.promptForm.valid) {
      return;
    }

    this.submitting = true;
    this.error = null;

    const promptData = {
      title: this.promptForm.value.title,
      content: this.promptForm.value.content,
      complexity: this.promptForm.value.complexity
    };

    this.promptService.createPrompt(promptData).subscribe({
      next: (response: ApiResponse) => {
        if (response.success) {
          this.successMessage = `✓ Prompt "${promptData.title}" created successfully!`;
          // Optionally redirect after 2 seconds
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 2000);
        } else {
          this.error = response.message || 'Failed to create prompt';
        }
        this.submitting = false;
      },
      error: (err) => {
        console.error('Error creating prompt:', err);
        if (err.error?.errors) {
          // Format validation errors from backend
          const errorMessages = Object.values(err.error.errors)
            .flat()
            .join(', ');
          this.error = errorMessages;
        } else {
          this.error = 'Failed to create prompt. Please try again.';
        }
        this.submitting = false;
      }
    });
  }
}
