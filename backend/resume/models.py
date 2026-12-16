
from django.db import models


class ResumeContent(models.Model):
    heading = models.CharField(
        max_length=100,
        default="Resume"
    )

    background_heading = models.CharField(
        max_length=100,
        default="SUMMARY"
    )

    cv_file = models.FileField(
        upload_to="resume/",
        blank=True,
        null=True
    )

    is_active = models.BooleanField(default=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.heading


class Education(models.Model):
    resume = models.ForeignKey(
        ResumeContent,
        on_delete=models.CASCADE,
        related_name="educations"
    )

    degree = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)

    start_year = models.CharField(max_length=30)
    end_year = models.CharField(max_length=30)

    description = models.TextField(blank=True)

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.degree


class Experience(models.Model):
    resume = models.ForeignKey(
        ResumeContent,
        on_delete=models.CASCADE,
        related_name="experiences"
    )

    job_title = models.CharField(max_length=200)
    company = models.CharField(max_length=200)

    start_date = models.CharField(max_length=30)
    end_date = models.CharField(
        max_length=30,
        blank=True,
        help_text="Enter Present if you are currently working."
    )

    description = models.TextField()

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.job_title


class SkillCategory(models.Model):
    resume = models.ForeignKey(
        ResumeContent,
        on_delete=models.CASCADE,
        related_name="skill_categories"
    )

    name = models.CharField(max_length=150)

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.name


class Skill(models.Model):
    category = models.ForeignKey(
        SkillCategory,
        on_delete=models.CASCADE,
        related_name="skills"
    )

    name = models.CharField(max_length=100)

    # This is an icon identifier used by React.
    icon = models.CharField(
        max_length=50,
        default="code"
    )

    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.name
