
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework import status

from .models import (
    ResumeContent,
    Education,
    Experience,
    SkillCategory,
    Skill,
)

from .management_serializers import (
    ResumeManagementSerializer,
    EducationManagementSerializer,
    ExperienceManagementSerializer,
    SkillCategoryManagementSerializer,
    SkillManagementSerializer,
)


def get_active_resume():
    return ResumeContent.objects.filter(
        is_active=True
    ).order_by("-updated_at").first()


# --------------------------------------------------
# RESUME INFORMATION
# --------------------------------------------------

class ResumeManagementView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ResumeManagementSerializer(
            resume,
            context={"request": request}
        )
        return Response(serializer.data)

    def patch(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ResumeManagementSerializer(
            resume,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()
            return Response({
                "message": "Resume information updated successfully.",
                "data": serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# --------------------------------------------------
# EDUCATION
# --------------------------------------------------

class EducationListCreateView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        items = resume.educations.all()
        serializer = EducationManagementSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = EducationManagementSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(resume=resume)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class EducationDetailView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_item(self, resume, pk):
        return Education.objects.filter(resume=resume, pk=pk).first()

    def patch(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Education record not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = EducationManagementSerializer(
            item,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Education record not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Education deleted successfully."}
        )


# --------------------------------------------------
# EXPERIENCE
# --------------------------------------------------

class ExperienceListCreateView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        items = resume.experiences.all()
        serializer = ExperienceManagementSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExperienceManagementSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(resume=resume)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ExperienceDetailView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_item(self, resume, pk):
        return Experience.objects.filter(resume=resume, pk=pk).first()

    def patch(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Experience record not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExperienceManagementSerializer(
            item,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Experience record not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Experience deleted successfully."}
        )


# --------------------------------------------------
# SKILL CATEGORIES
# --------------------------------------------------

class SkillCategoryListCreateView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        items = resume.skill_categories.all()
        serializer = SkillCategoryManagementSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        resume = get_active_resume()

        if resume is None:
            return Response(
                {"message": "Resume content not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillCategoryManagementSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(resume=resume)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class SkillCategoryDetailView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_item(self, resume, pk):
        return SkillCategory.objects.filter(resume=resume, pk=pk).first()

    def patch(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Skill category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillCategoryManagementSerializer(
            item,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        resume = get_active_resume()
        item = self.get_item(resume, pk) if resume else None

        if item is None:
            return Response(
                {"message": "Skill category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Skill category deleted successfully."}
        )


# --------------------------------------------------
# INDIVIDUAL SKILLS
# --------------------------------------------------

class SkillListCreateView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_category(self, category_id):
        resume = get_active_resume()

        if resume is None:
            return None

        return SkillCategory.objects.filter(
            resume=resume,
            pk=category_id
        ).first()

    def get(self, request, category_id):
        category = self.get_category(category_id)

        if category is None:
            return Response(
                {"message": "Skill category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillManagementSerializer(
            category.skills.all(),
            many=True
        )
        return Response(serializer.data)

    def post(self, request, category_id):
        category = self.get_category(category_id)

        if category is None:
            return Response(
                {"message": "Skill category not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillManagementSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(category=category)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class SkillDetailView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get_item(self, category_id, pk):
        resume = get_active_resume()

        if resume is None:
            return None

        return Skill.objects.filter(
            category__resume=resume,
            category_id=category_id,
            pk=pk
        ).first()

    def patch(self, request, category_id, pk):
        item = self.get_item(category_id, pk)

        if item is None:
            return Response(
                {"message": "Skill not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = SkillManagementSerializer(
            item,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, category_id, pk):
        item = self.get_item(category_id, pk)

        if item is None:
            return Response(
                {"message": "Skill not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()
        return Response(
            {"message": "Skill deleted successfully."}
        )
