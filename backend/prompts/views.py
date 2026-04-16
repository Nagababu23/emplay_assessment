"""
Views for the prompts API.
Handles all API endpoints without using Django REST Framework.
"""
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from django.utils.dateparse import parse_datetime
import json
from .models import Prompt

# Global dictionary to track view counts for each prompt
# In production, this would be stored in a cache like Redis
view_counts = {}


def validate_prompt_data(data):
    """
    Validate prompt data for creation/update.
    Returns a tuple: (is_valid, error_message)
    """
    errors = {}
    
    # Validate title
    title = data.get('title', '').strip()
    if not title:
        errors['title'] = 'Title is required'
    elif len(title) < 3:
        errors['title'] = 'Title must be at least 3 characters long'
    
    # Validate content
    content = data.get('content', '').strip()
    if not content:
        errors['content'] = 'Content is required'
    elif len(content) < 10:
        errors['content'] = 'Content must be at least 10 characters long'
    
    # Validate complexity
    try:
        complexity = int(data.get('complexity', 0))
        if complexity < 1 or complexity > 10:
            errors['complexity'] = 'Complexity must be between 1 and 10'
    except (ValueError, TypeError):
        errors['complexity'] = 'Complexity must be a number between 1 and 10'
    
    return len(errors) == 0, errors


def get_view_count(prompt_id):
    """
    Get the view count for a prompt, default to 0 if not yet tracked.
    """
    return view_counts.get(prompt_id, 0)


def increment_view_count(prompt_id):
    """
    Increment the view count for a prompt.
    """
    if prompt_id not in view_counts:
        view_counts[prompt_id] = 0
    view_counts[prompt_id] += 1


def prompt_to_dict(prompt):
    """
    Convert a Prompt model instance to a dictionary.
    Includes the view count.
    """
    return {
        'id': prompt.id,
        'title': prompt.title,
        'content': prompt.content,
        'complexity': prompt.complexity,
        'created_at': prompt.created_at.isoformat(),
        'view_count': get_view_count(prompt.id)
    }


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def prompt_list(request):
    """
    Handle GET (list all prompts) and POST (create new prompt) requests.
    
    GET /prompts/
    - Returns all prompts in JSON format
    
    POST /prompts/
    - Creates a new prompt with the provided data
    - Requires: title, content, complexity
    """
    if request.method == 'GET':
        try:
            prompts = Prompt.objects.all()
            prompts_data = [prompt_to_dict(p) for p in prompts]
            return JsonResponse({
                'success': True,
                'data': prompts_data,
                'count': len(prompts_data)
            }, status=200)
        except Exception as e:
            return JsonResponse({
                'success': False,
                'error': str(e)
            }, status=500)

    elif request.method == 'POST':
        try:
            # Parse JSON data from request body
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({
                'success': False,
                'error': 'Invalid JSON format'
            }, status=400)

        # Validate the data
        is_valid, errors = validate_prompt_data(data)
        if not is_valid:
            return JsonResponse({
                'success': False,
                'errors': errors
            }, status=400)

        try:
            # Create the prompt
            prompt = Prompt.objects.create(
                title=data['title'].strip(),
                content=data['content'].strip(),
                complexity=int(data['complexity'])
            )
            
            # Initialize view count for this prompt
            view_counts[prompt.id] = 0
            
            return JsonResponse({
                'success': True,
                'message': 'Prompt created successfully',
                'data': prompt_to_dict(prompt)
            }, status=201)
        except Exception as e:
            return JsonResponse({
                'success': False,
                'error': str(e)
            }, status=500)


@csrf_exempt
@require_http_methods(['GET'])
def prompt_detail(request, prompt_id):
    """
    Handle GET request for a single prompt.
    
    GET /prompts/<id>/
    - Returns a single prompt by ID
    - Increments the view count when accessed
    """
    try:
        prompt = Prompt.objects.get(id=prompt_id)
    except Prompt.DoesNotExist:
        return JsonResponse({
            'success': False,
            'error': f'Prompt with ID {prompt_id} not found'
        }, status=404)
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': str(e)
        }, status=500)

    # Increment the view count
    increment_view_count(prompt.id)

    return JsonResponse({
        'success': True,
        'data': prompt_to_dict(prompt)
    }, status=200)
