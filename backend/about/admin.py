
from django.contrib import admin
from .models import AboutContent


@admin.register(AboutContent)
class AboutContentAdmin(admin.ModelAdmin):

    list_display = (
        "heading",
        "full_name",
        "email",
        "is_active",
        "updated_at",
    )

    search_fields = (
        "full_name",
        "email",
    )

    list_filter = ("is_active",)

    readonly_fields = ("updated_at",)

    fieldsets = (
        ("About Me Content", {
            "fields": (
                "heading",
                "short_intro",
            )
        }),

        ("Personal Information", {
            "fields": (
                "full_name",
                "email",
                "location",
            )
        }),

        ("Download CV", {
            "fields": (
                "cv_file",
            )
        }),

        ("Settings", {
            "fields": (
                "is_active",
                "updated_at",
            )
        }),
    )
