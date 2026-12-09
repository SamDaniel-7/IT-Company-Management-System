from django.db import models
from hr.models import Employee

class Asset(models.Model):
    asset_tag = models.CharField(max_length= 100, unique= True)
    device_name = models.CharField(max_length= 100)
    status = models.CharField(max_length= 100, default= "Available")
    assigned_to = models.ForeignKey(Employee, on_delete= models.SET_NULL, null= True, blank= True)

class ITTicket(models.Model):
    ticket_number = models.CharField(max_length= 100, unique= True)
    title = models.CharField(max_length= 100)
    priority = models.CharField(max_length= 100, default= "Medium")
    status = models.CharField(max_length= 100, default= "Open")
    raised_by = models.ForeignKey(Employee, on_delete= models.CASCADE)
    sla_deadline = models.DateField()