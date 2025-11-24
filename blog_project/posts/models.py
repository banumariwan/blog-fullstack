from django.db import models

# Create your models here.



class Category(models.Model):
    name = models.CharField(max_length=100)

class Tag(models.Model):
    name = models.CharField(max_length=100)
    posts = models.ManyToManyField('Post',related_name='tags')



class Post(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    categories = models.ForeignKey(Category,on_delete=models.CASCADE)


    def __str__(self):
        return self.title
