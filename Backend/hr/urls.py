from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DepartmentViewSet, employeeViewSet, LeaveRequestViewSet, LoginView

router = DefaultRouter()

router.register('departments',DepartmentViewSet)
router.register('employees',employeeViewSet)
router.register('leave-requests',LeaveRequestViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('login/', LoginView.as_view() ),
]