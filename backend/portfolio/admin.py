
from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "is_featured",
        "display_order",
        "is_active",
        "updated_at",
    )

    list_filter = (
        "is_active",
        "is_featured",
    )

    search_fields = (
        "title",
        "description",
        "technologies",
    )

    list_editable = (
        "is_featured",
        "display_order",
        "is_active",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    fieldsets = (
        (
            "Project Information",
            {
                "fields": (
                    "title",
                    "description",
                    "technologies",
                    "image",
                )
            }
        ),
        (
            "Project Links",
            {
                "fields": (
                    "github_url",
                    "live_demo_url",
                )
            }
        ),
        (
            "Display Settings",
            {
                "fields": (
                    "is_featured",
                    "display_order",
                    "is_active",
                )
            }
        ),
        (
            "Timestamps",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                )
            }
        ),
    )
