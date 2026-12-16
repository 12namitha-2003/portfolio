
from django.db import models


class Project(models.Model):

    title = models.CharField(max_length=200)

    description = models.TextField()

    technologies = models.CharField(
        max_length=500,
        help_text="Enter technologies separated by commas. Example: Python, Django, React"
    )

    image = models.ImageField(
        upload_to="projects/",
        blank=True,
        null=True
    )

    github_url = models.URLField(
        max_length=500,
        blank=True,
        help_text="GitHub repository URL"
    )

    live_demo_url = models.URLField(
        max_length=500,
        blank=True,
        help_text="Optional live project URL"
    )

    is_featured = models.BooleanField(default=False)

    display_order = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-created_at"]
        verbose_name = "Project"
        verbose_name_plural = "Projects"

    def __str__(self):
        return self.title
