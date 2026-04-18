from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=500)
    author = models.CharField(max_length=500, null=True, blank=True)
    rating = models.CharField(max_length=50, null=True, blank=True)
    reviews = models.TextField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    book_url = models.URLField(max_length=255, unique=True)
    
    # AI Generated Fields
    summary = models.TextField(null=True, blank=True)
    genre = models.CharField(max_length=200, null=True, blank=True)
    sentiment = models.CharField(max_length=100, null=True, blank=True)
    recommendations = models.TextField(null=True, blank=True) # AI generated list of related books
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class ChatHistory(models.Model):
    question = models.TextField()
    answer = models.TextField()
    sources = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Q: {self.question[:50]}..."
