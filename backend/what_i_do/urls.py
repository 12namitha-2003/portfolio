
from django.urls import path

from .views import WhatIDoView
from .management_views import (
    WhatIDoManagementView,
    ServiceItemListCreateView,
    ServiceItemDetailView,
)


urlpatterns = [
    path("", WhatIDoView.as_view(), name="what-i-do"),
     path("manage/", WhatIDoManagementView.as_view(), name="what-i-do-manage"),
    path(
        "manage/services/",
        ServiceItemListCreateView.as_view(),
        name="manage-services"
    ),
    path(
        "manage/services/<int:pk>/",
        ServiceItemDetailView.as_view(),
        name="manage-service-detail"
    ),
]
