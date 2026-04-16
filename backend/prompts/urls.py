"""
URL configuration for prompts app.
Maps API endpoints to views.
"""
from django.urls import path
from . import views

app_name = 'prompts'

urlpatterns = [
    # GET all prompts or POST create a new prompt
    path('', views.prompt_list, name='prompt_list'),
    
    # GET a single prompt by ID
    path('<int:prompt_id>/', views.prompt_detail, name='prompt_detail'),
]
