
import uuid
from django.db import models


class Visitor(models.Model):
    visitor_id = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )

    first_seen = models.DateTimeField(auto_now_add=True)
    last_seen = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-last_seen"]

    def __str__(self):
        return f"Visitor {str(self.visitor_id)[:8]}"


class PageVisit(models.Model):
    visitor = models.ForeignKey(
        Visitor,
        on_delete=models.CASCADE,
        related_name="visits"
    )

    page = models.CharField(max_length=255)

    device_type = models.CharField(
        max_length=30,
        blank=True
    )

    browser = models.CharField(
        max_length=100,
        blank=True
    )

    referrer = models.CharField(
        max_length=500,
        blank=True
    )

    visited_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-visited_at"]

    def __str__(self):
        return f"{self.visitor} - {self.page}"
