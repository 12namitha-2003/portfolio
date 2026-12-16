
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
    JSONParser,
)
from rest_framework import status

from .models import HomeContent
from .management_serializers import HomeManagementSerializer


class HomeManagementView(APIView):

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    def get_home_content(self):
        return HomeContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

    def get(self, request):
        home = self.get_home_content()

        if not home:
            return Response(
                {"error": "No active Home content found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = HomeManagementSerializer(
            home,
            context={"request": request}
        )

        return Response(serializer.data)

    def patch(self, request):
        home = self.get_home_content()

        if not home:
            return Response(
                {"error": "No active Home content found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = HomeManagementSerializer(
            home,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Home content updated successfully.",
                "data": serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
