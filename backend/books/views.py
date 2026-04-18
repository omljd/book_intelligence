from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Book, ChatHistory
from .serializers import BookSerializer, ChatHistorySerializer
from .rag_utils import process_book_content, query_rag, get_ai_insights, collection
import json

@api_view(['GET'])
def book_list(request):
    books = Book.objects.all().order_by('-created_at')
    serializer = BookSerializer(books, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def book_detail(request, pk):
    try:
        book = Book.objects.get(pk=pk)
    except Book.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    serializer = BookSerializer(book)
    return Response(serializer.data)

@api_view(['POST'])
def process_book(request):
    """
    Accepts book details, stores them, and triggers AI/RAG processing.
    """
    data = request.data
    book_url = data.get('book_url')
    
    # Check if book already exists
    book = Book.objects.filter(book_url=book_url).first()
    if book:
        return Response(BookSerializer(book).data, status=status.HTTP_200_OK)
    
    # Generate AI insights
    insights = get_ai_insights(data.get('title'), data.get('description', ''))
    
    book = Book.objects.create(
        title=data.get('title'),
        author=data.get('author'),
        rating=data.get('rating'),
        reviews=data.get('reviews'),
        description=data.get('description'),
        book_url=book_url,
        summary=insights.get('summary'),
        genre=insights.get('genre'),
        sentiment=insights.get('sentiment'),
        recommendations=insights.get('recommendations')
    )
    
    # Process for RAG
    process_book_content(book.id, book.title, f"{book.title} {book.description}")
    
    return Response(BookSerializer(book).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
def ask_question(request):
    question = request.data.get('question')
    if not question:
        return Response({"error": "Question is required"}, status=status.HTTP_400_BAD_REQUEST)
    
    answer, sources = query_rag(question)
    
    # Save to history
    chat = ChatHistory.objects.create(
        question=question,
        answer=answer,
        sources=", ".join(sources)
    )
    
    return Response({
        "answer": answer,
        "sources": sources,
        "history_id": chat.id
    })

@api_view(['GET'])
def get_recommendations(request, pk):
    try:
        book = Book.objects.get(pk=pk)
    except Book.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    # Find similar books using vector search
    results = collection.query(
        query_texts=[f"{book.title} {book.description}"],
        n_results=5,
        where={"book_id": {"$ne": book.id}}
    )
    
    # Extract book IDs from metadata
    meta = results.get('metadatas', [[]])[0]
    similar_ids = list(set([m['book_id'] for m in meta if 'book_id' in m]))
    
    similar_books = Book.objects.filter(id__in=similar_ids)
    serializer = BookSerializer(similar_books, many=True)
    
    return Response(serializer.data)
