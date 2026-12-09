from django.db import models
from hr.models import Employee
# Create your models here.
class Client(models.Model):
    name = models.CharField(max_length= 100)
    email = models.EmailField()

class Project(models.Model):
    name = models.CharField(max_length= 100)
    client = models.ForeignKey(Client, on_delete= models.CASCADE)
    deadline = models.DateField()
    status = models.CharField(max_length= 100, default= "Active")

class Task(models.Model):
    project = models.ForeignKey(Project, on_delete= models.CASCADE)
    title = models.CharField(max_length= 100)
    assigned_to = models.ForeignKey(Employee, on_delete= models.SET_NULL, null= True, blank= True)
    status = models.CharField(max_length= 100, default= "Todo")

class Timesheet(models.Model):
    employee = models.ForeignKey(Employee, on_delete= models.CASCADE)
    project = models.ForeignKey(Project, on_delete= models.CASCADE)
    date = models.DateField()
    hours_logged = models.FloatField(default= 0)
    is_approved = models.BooleanField(default= False)