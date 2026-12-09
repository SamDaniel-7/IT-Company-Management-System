from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/hr/', include('hr.urls')),
    path('api/delivery/', include('delivery.urls')),
    path('api/it/', include('it_support.urls')),
    path('api/finance/', include('finance.urls')),
]
