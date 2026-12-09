from django.urls import path, include
from rest_framework.routers import DefaultRouter
from.views import ClientViewSet, ProjectViewSet, TaskViewset,TimesheetViewset

router = DefaultRouter()
router.register('clients', ClientViewSet)
router.register('projects', ProjectViewSet)
router.register('tasks', TaskViewset)
router.register('timesheets', TimesheetViewset)

urlpatterns = [
    path('', include(router.urls)),
]