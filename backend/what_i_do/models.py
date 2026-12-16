
from django.db import models


class WhatIDoContent(models.Model):

    heading = models.CharField(
        max_length=100,
        default="What I Do?"
    )

    background_heading = models.CharField(
        max_length=100,
        default="SERVICES"
    )

    # Coding profile links
    github_url = models.URLField(
        blank=True,
        verbose_name="GitHub Profile"
    )

    hackerrank_url = models.URLField(
        blank=True,
        verbose_name="HackerRank Profile"
    )

    leetcode_url = models.URLField(
        blank=True,
        verbose_name="LeetCode Profile"
    )
    linkedin_url = models.URLField(
    blank=True,
    verbose_name="LinkedIn Profile"
)

    is_active = models.BooleanField(default=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.heading

    class Meta:
        verbose_name = "What I Do Settings"
        verbose_name_plural = "What I Do Settings"


class ServiceItem(models.Model):

    section = models.ForeignKey(
        WhatIDoContent,
        on_delete=models.CASCADE,
        related_name="services"
    )

    ICON_CHOICES = [
        ("code", "Software Development"),
        ("web", "Web Application Development"),
        ("api", "Backend Engineering & API Development"),
        ("ai", "AI & Intelligent Application Development"),
        ("vision", "Machine Learning & Computer Vision"),
        ("database", "Database Design & Optimization"),
    ]

    title = models.CharField(
        max_length=200,
        verbose_name="Service Title"
    )

    description = models.TextField(
        verbose_name="Service Description"
    )

    icon = models.CharField(
        max_length=30,
        choices=ICON_CHOICES,
        default="code"
    )

    display_order = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Service"
        verbose_name_plural = "Services"