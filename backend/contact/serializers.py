
from rest_framework import serializers
from .models import ContactContent, ContactMessage


class ContactContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactContent
        fields = [
            "email",
            "phone_number",
            "linkedin_url",
            "github_url",
            "twitter_url",
            "instagram_url",
            "website_url",
        ]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "message", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_message(self, value):
        if not value.strip():
            raise serializers.ValidationError("Please enter a message.")
        return value.strip()
