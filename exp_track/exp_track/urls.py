from django.urls import path, include
from rest_framework import routers

from home import views

router = routers.DefaultRouter()
router.register(r"income", views.IncomeViewSet)
router.register(r"expense", views.ExpenseViewSet)

urlpatterns = [
    path("", include(router.urls)),
    path("api-auth/", include("rest_framework.urls", namespace="rest_framework")),
]
