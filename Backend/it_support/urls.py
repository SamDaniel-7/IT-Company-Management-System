from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AssetViewSet, ITTicketViewSet

router = DefaultRouter()
router.register('assets',AssetViewSet)
router.register('tickets',ITTicketViewSet)

urlpatterns = [
    path('',include(router.urls)),
]