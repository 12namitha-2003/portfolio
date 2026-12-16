
from django.contrib import admin
from .models import WhatIDoContent, ServiceItem


class ServiceItemInline(admin.TabularInline):
    model = ServiceItem
    extra = 1
    ordering = ("display_order",)

    fields = (
        "title",
        "description",
        "icon",
        "display_order",
        "is_active",
    )


@admin.register(WhatIDoContent)
class WhatIDoContentAdmin(admin.ModelAdmin):

    list_display = (
        "heading",
        "is_active",
        "updated_at",
    )

    readonly_fields = ("updated_at",)
fieldsets = (
    ("Section Heading", {
        "fields": ("heading", "background_heading")
    }),

    ("Discover My Work", {
        "fields": ("github_url", "linkedin_url")
    }),

    ("My Coding Profiles", {
        "fields": ("hackerrank_url", "leetcode_url")
    }),

    ("Settings", {
        "fields": ("is_active", "updated_at")
    }),
)

inlines = [ServiceItemInline]
