from django.db import models

# Create your models here.
class Expense(models.Model):
    amount = models.IntegerField()
    type = models.CharField()
    date = models.CharField()

class Income(models.Model):
    amount = models.IntegerField()
    type = models.CharField()
    date = models.CharField()