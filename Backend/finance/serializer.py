import uuid
from rest_framework import serializers
from .models import Invoice

class InvoiceSerializer(serializers.ModelSerializer):
    client_name = serializers.CharField(source = 'project.client.name', read_only = True, allow_null= True, default= None)
    project_name = serializers.CharField(source = 'project.name', read_only = True)
    class Meta:
        model = Invoice
        fields = '__all__'

    def create(self, validated_data):
        if not validated_data.get('invoice_number'):
            validated_data['invoice_number'] = f"INV-{uuid.uuid4().hex[:6].upper()}"
        if not validated_data.get('client') and validated_data.get('project'):
            validated_data['client'] = validated_data['project'].client
        return super().create(validated_data)

        