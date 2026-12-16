
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import NotFound

from .models import HomeContent
from .serializers import HomeContentSerializer


class HomeContentView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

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

        return Response(serializer.data)
