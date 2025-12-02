from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()



class Category(models.Model):
    title = models.CharField(max_length=100)



    def __str__(self):
        return self.title

class Post(models.Model):
    title = models.CharField(max_length=200)
    body = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
