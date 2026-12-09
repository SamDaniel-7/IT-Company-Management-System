from django.db import models
from delivery.models import Client,Project

class Invoice(models.Model):
    invoice_number = models.CharField(max_length= 100, blank= True, null= True)
    client = models.ForeignKey(Client, on_delete= models.CASCADE, blank= True, null= True)
    project = models.ForeignKey(Project, on_delete= models.CASCADE)
    amount = models.FloatField(default= 0)
    due_date = models.DateField(null = True, blank = True)
    status = models.CharField(max_length= 100, default= "Unpaid")