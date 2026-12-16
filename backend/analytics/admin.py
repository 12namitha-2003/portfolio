
from django.contrib import admin
from .models import Visitor, PageVisit


class PageVisitInline(admin.TabularInline):
    model = PageVisit
    extra = 0
    readonly_fields = (
        "page",
        "device_type",
        "browser",
        "referrer",
        "visited_at",
    )
    can_delete = False


@admin.register(Visitor)
class VisitorAdmin(admin.ModelAdmin):
    list_display = (
        "visitor_id",
        "first_seen",
        "last_seen",
    )

    search_fields = ("visitor_id",)

    readonly_fields = (
        "visitor_id",
        "first_seen",
        "last_seen",
    )

    inlines = [PageVisitInline]

    def has_add_permission(self, request):
        return False


@admin.register(PageVisit)
class PageVisitAdmin(admin.ModelAdmin):
    list_display = (
        "visitor",
        "page",
        "device_type",
        "browser",
        "visited_at",
    )

    list_filter = (
        "device_type",
        "browser",
        "visited_at",
    )

    search_fields = (
        "page",
        "visitor__visitor_id",
    )

    readonly_fields = (
        "visitor",
        "page",
        "device_type",
        "browser",
        "referrer",
        "visited_at",
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
