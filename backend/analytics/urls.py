
from django.urls import path
from . import views

urlpatterns = [
    # CSRF
    path(
        "csrf/",
        views.CsrfTokenView.as_view(),
        name="csrf",
    ),

    # Admin authentication
    path(
        "login/",
        views.AdminLoginView,
        name="admin-login",
    ),
    path(
        "me/",
        views.AdminMeView,
        name="admin-me",
    ),
    path(
        "logout/",
        views.AdminLogoutView,
        name="admin-logout",
    ),

    # Public visitor tracking
    path(
        "track/",
        views.TrackVisitView.as_view(),
        name="track-visit",
    ),

    # Private analytics dashboard
    path(
        "dashboard/",
        views.AnalyticsDashboardView.as_view(),
        name="analytics-dashboard",
    ),

    # Visitor history
    path(
        "history/",
        views.VisitorHistoryView.as_view(),
        name="visitor-history",
    ),
]
