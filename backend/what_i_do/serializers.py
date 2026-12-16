
from rest_framework import serializers

from .models import WhatIDoContent, ServiceItem


class ServiceItemSerializer(serializers.ModelSerializer):

    class Meta:
        model = ServiceItem

        fields = [
            "id",
            "title",
            "description",
            "icon",
            "display_order",
        ]


class WhatIDoContentSerializer(serializers.ModelSerializer):

    services = serializers.SerializerMethodField()

    class Meta:
        model = WhatIDoContent

        fields = [
            "id",
            "heading",
            "background_heading",
            "github_url",
            "hackerrank_url",
            "leetcode_url",
            "linkedin_url",
            "services",
        ]

    def get_services(self, obj):

        active_services = obj.services.filter(
            is_active=True
        ).order_by("display_order", "id")

        return ServiceItemSerializer(
            active_services,
            many=True
        ).data
