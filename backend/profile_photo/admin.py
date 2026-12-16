
from django.contrib import admin
from .models import ProfilePhoto


@admin.register(ProfilePhoto)
class ProfilePhotoAdmin(admin.ModelAdmin):

    list_display = ("id", "updated_at")

    readonly_fields = ("updated_at",)
