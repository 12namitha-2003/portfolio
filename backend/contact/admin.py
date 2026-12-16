
from django.contrib import admin
from .models import ContactContent, ContactMessage


@admin.register(ContactContent)
class ContactContentAdmin(admin.ModelAdmin):
    list_display = ("email", "phone_number", "is_active", "updated_at")
    list_editable = ("is_active",)
    readonly_fields = ("updated_at",)

    fieldsets = (
        ("Contact Information", {
            "fields": ("email", "phone_number")
        }),
        ("Social Media & Websites", {
            "fields": (
                "linkedin_url",
                "github_url",
                "twitter_url",
                "instagram_url",
                "website_url",
            )
        }),
        ("Settings", {
            "fields": ("is_active", "updated_at")
        }),
    )


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at", "is_read")
    list_filter = ("is_read", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("name", "email", "message", "created_at")
    list_editable = ("is_read",)

    def has_add_permission(self, request):
        return False
