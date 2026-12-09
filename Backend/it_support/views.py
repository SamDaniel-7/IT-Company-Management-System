from django.shortcuts import render
from rest_framework import viewsets
from .models import Asset,ITTicket
from .serializer import AssetSerializer, ITTicketSerializer

class AssetViewSet(viewsets.ModelViewSet):
    queryset = Asset.objects.all()
    serializer_class = AssetSerializer

class ITTicketViewSet(viewsets.ModelViewSet):
    queryset = ITTicket.objects.all()
    serializer_class = ITTicketSerializer