
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.exceptions import NotFound
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status

from .models import ProfilePhoto
from .serializers import ProfilePhotoSerializer
from .management_serializers import ProfilePhotoManagementSerializer

class ProfilePhotoView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profile_photo = ProfilePhoto.objects.order_by("-updated_at").first()

        if profile_photo is None:
            raise NotFound("Profile photo has not been uploaded.")

        serializer = ProfilePhotoSerializer(
            profile_photo,
            context={"request": request}
        )

        return Response(serializer.data)

class ProfilePhotoManagementView(APIView):

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    parser_classes = [MultiPartParser, FormParser]

    def get_profile_photo(self):
        return ProfilePhoto.objects.order_by("-updated_at").first()

    def get(self, request):

        profile_photo = self.get_profile_photo()

        if profile_photo is None:
            return Response({
                "photo": None,
                "updated_at": None,
            })

        serializer = ProfilePhotoManagementSerializer(
            profile_photo,
            context={"request": request}
        )

        return Response(serializer.data)

    def patch(self, request):

        profile_photo = self.get_profile_photo()

        if profile_photo is None:
            profile_photo = ProfilePhoto()

        serializer = ProfilePhotoManagementSerializer(
            profile_photo,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Profile photo updated successfully.",
                "photo": request.build_absolute_uri(
                    serializer.data["photo"]
                ) if serializer.data.get("photo") else None,
                "updated_at": serializer.data["updated_at"],
            }, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
