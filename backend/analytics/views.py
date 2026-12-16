
from datetime import timedelta
from uuid import UUID

from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.utils import timezone
from django.views import View
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils.decorators import method_decorator

from django.db.models import Count

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.authentication import SessionAuthentication
from rest_framework.parsers import JSONParser

from .models import Visitor, PageVisit
from .serializers import (
    PageVisitSerializer,
    VisitorHistorySerializer,
)
import json

from django.contrib.auth import authenticate, login, logout
from django.views.decorators.csrf import csrf_protect

# --------------------------------------------------
# CSRF TOKEN
# --------------------------------------------------

@method_decorator(ensure_csrf_cookie, name="dispatch")
class CsrfTokenView(View):

    def get(self, request):
        return JsonResponse({
            "csrfToken": get_token(request)
        })


# --------------------------------------------------
# PUBLIC VISITOR TRACKING
# --------------------------------------------------

class TrackVisitView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []
    parser_classes = [JSONParser]

    def post(self, request):

        data = request.data

        visitor_id = data.get("visitor_id")
        page = data.get("page")

        if not visitor_id or not page:
            return Response(
                {
                    "error": "visitor_id and page are required."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            visitor_id = UUID(str(visitor_id))

        except (ValueError, TypeError, AttributeError):
            return Response(
                {"error": "Invalid visitor ID."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        visitor, created = Visitor.objects.get_or_create(
            visitor_id=visitor_id
        )

        now = timezone.now()

        if not created:
            visitor.last_seen = now
            visitor.save(update_fields=["last_seen"])

        PageVisit.objects.create(
            visitor=visitor,
            page=str(page)[:255],
            device_type=data.get("device_type", "Unknown"),
            browser=data.get("browser", "Unknown"),
            referrer=data.get("referrer", ""),
        )

        return Response(
            {
                "message": "Visit recorded successfully."
            },
            status=status.HTTP_201_CREATED,
        )


# --------------------------------------------------
# PRIVATE ANALYTICS DASHBOARD
# --------------------------------------------------

class AnalyticsDashboardView(APIView):

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get(self, request):

        today = timezone.localdate()

        total_visits = PageVisit.objects.count()

        unique_visitors = Visitor.objects.count()

        today_visits = PageVisit.objects.filter(
            visited_at__date=today
        ).count()

        # Most visited pages
        page_counts = list(
            PageVisit.objects
            .values("page")
            .annotate(count=Count("id"))
            .order_by("-count")
        )

        # Recent visitor activity
        recent_visits = (
            PageVisit.objects
            .select_related("visitor")
            .order_by("-visited_at")[:20]
        )

        recent_data = PageVisitSerializer(
            recent_visits,
            many=True
        ).data

        # Last seven days
        daily_data = []

        for day_offset in range(6, -1, -1):

            date = today - timedelta(days=day_offset)

            daily_visits = PageVisit.objects.filter(
                visited_at__date=date
            )

            visits = daily_visits.count()

            visitors = daily_visits.values(
                "visitor_id"
            ).distinct().count()

            daily_data.append({
                "date": date.isoformat(),
                "visits": visits,
                "visitors": visitors,
            })

        return Response({

            "total_visits": total_visits,

            "unique_visitors": unique_visitors,

            "today_visits": today_visits,

            "page_counts": page_counts,

            "daily_data": daily_data,

            "recent_visits": recent_data,

        })


# --------------------------------------------------
# INDIVIDUAL VISITOR HISTORY
# --------------------------------------------------

class VisitorHistoryView(APIView):

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsAdminUser]

    def get(self, request):

        visitor_id = request.query_params.get("visitor_id")

        if visitor_id:

            try:
                visitor_id = UUID(str(visitor_id))

                visitor = Visitor.objects.get(
                    visitor_id=visitor_id
                )

            except (ValueError, TypeError, AttributeError):

                return Response(
                    {"error": "Invalid visitor ID."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            except Visitor.DoesNotExist:

                return Response(
                    {"error": "Visitor not found."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            return Response(
                VisitorHistorySerializer(visitor).data
            )

        visitors = Visitor.objects.order_by(
            "-last_seen"
        )[:100]

        return Response(
            VisitorHistorySerializer(
                visitors,
                many=True
            ).data
        )


# --------------------------------------------------
# ADMIN LOGIN
# --------------------------------------------------

@csrf_protect
def AdminLoginView(request):
    if request.method != "POST":
        return JsonResponse(
            {"error": "POST method required."},
            status=405
        )

    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"error": "Invalid JSON data."},
            status=400
        )

    username = data.get("username", "").strip()
    password = data.get("password", "")

    if not username or not password:
        return JsonResponse(
            {"error": "Username and password are required."},
            status=400
        )

    user = authenticate(
        request,
        username=username,
        password=password
    )

    if user is None:
        return JsonResponse(
            {"error": "Invalid username or password."},
            status=401
        )

    if not user.is_active or not user.is_staff:
        return JsonResponse(
            {"error": "You are not authorized to access the dashboard."},
            status=403
        )

    login(request, user)

    return JsonResponse({
        "message": "Login successful.",
        "username": user.username
    })


# --------------------------------------------------
# CHECK ADMIN SESSION
# --------------------------------------------------

def AdminMeView(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"error": "Not authenticated."},
            status=401
        )

    if not request.user.is_active or not request.user.is_staff:
        return JsonResponse(
            {"error": "Not authorized."},
            status=403
        )

    return JsonResponse({
        "authenticated": True,
        "username": request.user.username
    })


# --------------------------------------------------
# ADMIN LOGOUT
# --------------------------------------------------

@csrf_protect
def AdminLogoutView(request):
    if request.method != "POST":
        return JsonResponse(
            {"error": "POST method required."},
            status=405
        )

    logout(request)

    return JsonResponse({
        "message": "Logout successful."
    })
