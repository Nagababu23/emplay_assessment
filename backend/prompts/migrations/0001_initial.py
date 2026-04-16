"""
Initial migration for prompts app.
Creates the Prompt model table in the database.
"""
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = [
    ]

    operations = [
        migrations.CreateModel(
            name='Prompt',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('title', models.CharField(help_text='Title of the AI prompt (minimum 3 characters)', max_length=255)),
                ('content', models.TextField(help_text='Detailed content of the AI prompt (minimum 10 characters)')),
                ('complexity', models.IntegerField(help_text='Complexity level from 1 (easy) to 10 (very hard)')),
                ('created_at', models.DateTimeField(auto_now_add=True, help_text='Timestamp when the prompt was created')),
            ],
            options={
                'verbose_name_plural': 'Prompts',
                'ordering': ['-created_at'],
            },
        ),
    ]
