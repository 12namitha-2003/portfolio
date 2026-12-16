
from django.db import models


class ProfilePhoto(models.Model):

    photo = models.ImageField(
        upload_to="profile/",
    )

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Sidebar Profile Photo"

    class Meta:
        verbose_name = "Profile Photo"
        verbose_name_plural = "Profile Photo"
