
from django.urls import path

from .views import ProjectListView

from .management_views import (
    ProjectManagementListCreateView,
    ProjectManagementDetailView,
)

urlpatterns = [
    # Existing public API
    path("", ProjectListView.as_view(), name="project-list"),

    # Private management APIs
    path(
        "manage/",
        ProjectManagementListCreateView.as_view(),
        name="project-management-list",
    ),

    path(
        "manage/<int:pk>/",
        ProjectManagementDetailView.as_view(),
        name="project-management-detail",
    ),
]
