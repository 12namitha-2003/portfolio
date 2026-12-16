
from rest_framework import serializers

from .models import Visitor, PageVisit


class PageVisitSerializer(serializers.ModelSerializer):
    visitor_id = serializers.UUIDField(
        source="visitor.visitor_id",
        read_only=True
    )

    class Meta:
        model = PageVisit
        fields = [
            "id",
            "visitor_id",
            "page",
            "device_type",
            "browser",
            "referrer",
            "visited_at",
        ]


class VisitorHistorySerializer(serializers.ModelSerializer):
    visits = serializers.SerializerMethodField()

    class Meta:
        model = Visitor
        fields = [
            "visitor_id",
            "first_seen",
            "last_seen",
            "visits",
        ]
    def get_visits(self, obj):
        visitor_visits = obj.visits.order_by("-visited_at")

        return PageVisitSerializer(
        visitor_visits,
        many=True
    ).data

    