
from django.db import models


class HomeContent(models.Model):

    welcome_text = models.CharField(
        max_length=100,
        default="Welcome"
    )

    name = models.CharField(
        max_length=150,
        default="Namitha A Suresh"
    )

    profession = models.CharField(
        max_length=150,
        default="Software Developer"
    )

    animation_text_1 = models.CharField(
        max_length=200,
        default="I'm Namitha A Suresh!"
    )

    animation_text_2 = models.CharField(
        max_length=200,
        default="I'm a Software Developer!"
    )

    background_image = models.ImageField(
        upload_to="home/",
        blank=True,
        null=True
    )
    background_video = models.FileField(
    upload_to="home/videos/",
    blank=True,
    null=True
)

    is_active = models.BooleanField(default=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Home Page Content"

    class Meta:
        verbose_name = "Home Page Content"
        verbose_name_plural = "Home Page Content"
