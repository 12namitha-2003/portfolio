
from django.db import models


class AboutContent(models.Model):

    # About Me content
    heading = models.CharField(
        max_length=100,
        default="Know Me More"
    )
    
    intro_title = models.CharField(
    max_length=250,
    default="I'm Namitha A Suresh, a Software Developer"
)

    short_intro = models.TextField(
        help_text="Write your About Me introduction. You can include multiple paragraphs."
    )

    # Personal information
    full_name = models.CharField(max_length=150)

    email = models.EmailField(blank=True)

    location = models.CharField(
        max_length=150,
        default="Kerala, India",
        blank=True
    )

    # CV document
    cv_file = models.FileField(
        upload_to="about/cv/",
        blank=True,
        null=True
    )

    # Settings
    is_active = models.BooleanField(default=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.heading

    class Meta:
        verbose_name = "About Me"
        verbose_name_plural = "About Me"
