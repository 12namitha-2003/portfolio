
from django.core.cache import cache

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import NotFound

from .models import HomeContent
from .serializers import HomeContentSerializer


HOME_CACHE_KEY = "home_content_v1"
HOME_CACHE_TIMEOUT = 600


class HomeContentView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        # Check Redis cache first
        cached_data = cache.get(HOME_CACHE_KEY)

        if cached_data is not None:
            return Response(cached_data)

        # If cache is empty, fetch from PostgreSQL
        home_content = (
            HomeContent.objects
            .filter(is_active=True)
            .order_by("-updated_at")
            .first()
        )

        if home_content is None:
            raise NotFound("Home page content has not been created.")

        serializer = HomeContentSerializer(
            home_content,
            context={"request": request}
        )

        data = serializer.data

        # Store the response in Redis for 10 minutes
        cache.set(
            HOME_CACHE_KEY,
            data,
            timeout=HOME_CACHE_TIMEOUT
        )

        return Response(data)
