
from django.contrib import admin
from django.core.cache import cache

from .models import HomeContent


HOME_CACHE_KEY = "home_content_v1"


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

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)

        # Clear cache whenever Home Content is updated
        cache.delete(HOME_CACHE_KEY)

    def delete_model(self, request, obj):
        super().delete_model(request, obj)

        # Clear cache when an item is deleted
        cache.delete(HOME_CACHE_KEY)

    def delete_queryset(self, request, queryset):
        super().delete_queryset(request, queryset)

        # Clear cache after bulk deletion
        cache.delete(HOME_CACHE_KEY)
