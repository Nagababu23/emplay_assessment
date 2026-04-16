from django.db import models

class Prompt(models.Model):
    """
    Model to store AI prompts with tracking for views and complexity rating.
    """
    title = models.CharField(
        max_length=255,
        help_text="Title of the AI prompt (minimum 3 characters)"
    )
    content = models.TextField(
        help_text="Detailed content of the AI prompt (minimum 10 characters)"
    )
    complexity = models.IntegerField(
        help_text="Complexity level from 1 (easy) to 10 (very hard)"
    )
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Timestamp when the prompt was created"
    )

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = "Prompts"

    def __str__(self):
        return self.title
