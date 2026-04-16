import { Routes } from '@angular/router';
import { PromptListComponent } from './components/prompt-list/prompt-list.component';
import { PromptDetailComponent } from './components/prompt-detail/prompt-detail.component';
import { CreatePromptComponent } from './components/create-prompt/create-prompt.component';

/**
 * Application routing configuration
 * Maps URL paths to components
 */
export const routes: Routes = [
  {
    path: '',
    component: PromptListComponent,
    data: { title: 'AI Prompt Library' }
  },
  {
    path: 'detail/:id',
    component: PromptDetailComponent,
    data: { title: 'Prompt Details' }
  },
  {
    path: 'create',
    component: CreatePromptComponent,
    data: { title: 'Create Prompt' }
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
