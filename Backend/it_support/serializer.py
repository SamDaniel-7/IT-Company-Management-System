from datetime import date, timedelta
import uuid
from rest_framework import serializers
from .models import Asset, ITTicket

class AssetSerializer(serializers.ModelSerializer):
    assigned_name = serializers.CharField(source = 'assigned_to.name', read_only = True, allow_null= True, default= None)
    class Meta:
        model = Asset
        fields = '__all__'

class ITTicketSerializer(serializers.ModelSerializer):
    raised_by_name = serializers.CharField(source = 'raised_by.name', read_only = True)
    ticket_number = serializers.CharField(required= False, allow_blank= True)
    sla_deadline = serializers.DateField(required= False)
    class Meta:
        model = ITTicket
        fields = '__all__'

    def create(self, validated_data):
        if not validated_data.get('ticket_number'):
            validated_data['ticket_number'] = f"TKT-{uuid.uuid4().hex[:6].upper()}"
        if not validated_data.get('sla_deadline'):
            validated_data['sla_deadline'] = date.today() + timedelta(days=3)
        return super().create(validated_data)

        
