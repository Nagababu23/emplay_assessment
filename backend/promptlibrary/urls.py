"""
URL configuration for promptlibrary project.
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('prompts/', include('prompts.urls')),
]
