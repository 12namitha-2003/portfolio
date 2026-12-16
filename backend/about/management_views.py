from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework import status

from .models import AboutContent
from .management_serializers import AboutManagementSerializer


class AboutManagementView(APIView):

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_about_content(self):
        return AboutContent.objects.filter(
            is_active=True
        ).order_by("-updated_at").first()

    # Load existing About Me content
    def get(self, request):

        about_content = self.get_about_content()

        if about_content is None:
            return Response(
                {"message": "About Me content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AboutManagementSerializer(
            about_content,
            context={"request": request}
        )

        return Response(serializer.data)

    # Update About Me content
    def patch(self, request):

        about_content = self.get_about_content()

        if about_content is None:
            return Response(
                {"message": "About Me content not found. Create an AboutContent record first."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AboutManagementSerializer(
            about_content,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "About Me content updated successfully.",
                "data": serializer.data
            }, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )