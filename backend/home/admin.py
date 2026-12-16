from django.contrib import admin

# Register your models here.
from .models import HomeContent


@admin.register(HomeContent)
class HomeContentAdmin(admin.ModelAdmin):

    list_display = (
        "welcome_text",
        "name",
        "profession",
        "is_active",
        "updated_at",
        "background_video",
    )

    list_filter = ("is_active",)

    search_fields = ("name", "profession")

    readonly_fields = ("updated_at",)
