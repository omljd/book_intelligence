import os
import chromadb
from chromadb.utils import embedding_functions
from langchain_text_splitters import RecursiveCharacterTextSplitter
from openai import OpenAI
from django.conf import settings

# Initialize ChromaDB
CHROMA_DATA_PATH = os.path.join(settings.BASE_DIR, 'chroma_db')
client = chromadb.PersistentClient(path=CHROMA_DATA_PATH)

# Using a standard embedding function (Sentence Transformers)
# This works locally without API keys if needed, but let's use OpenAI if available
embedding_func = embedding_functions.DefaultEmbeddingFunction()

collection = client.get_or_create_collection(
    name="books_collection",
    embedding_function=embedding_func
)

def process_book_content(book_id, title, content):
    """
    Chunks book description/content and stores it in ChromaDB.
    """
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=100,
        length_function=len,
    )
    chunks = text_splitter.split_text(content)
    
    ids = [f"book_{book_id}_chunk_{i}" for i in range(len(chunks))]
    metadatas = [{"book_id": book_id, "title": title} for _ in range(len(chunks))]
    
    collection.add(
        documents=chunks,
        metadatas=metadatas,
        ids=ids
    )

def query_rag(question):
    """
    Performs similarity search and generates an answer using LLM.
    """
    results = collection.query(
        query_texts=[question],
        n_results=5
    )
    
    context = "\n".join(results['documents'][0])
    sources = list(set([m['title'] for m in results['metadatas'][0]]))
    
    # Generate answer using OpenAI or LM Studio
    # For now, let's setup a flexible LLM caller
    answer = generate_llm_answer(question, context)
    
    return answer, sources

def generate_llm_answer(question, context):
    api_key = os.getenv('OPENAI_API_KEY')
    base_url = os.getenv('LM_STUDIO_BASE_URL', 'http://localhost:1234/v1')
    
    client = OpenAI(api_key=api_key or "not-needed", base_url=base_url)
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo", # Or whatever model is in LM Studio
            messages=[
                {"role": "system", "content": "You are a book intelligence assistant. Use the provided context to answer questions about books. If you don't know, say so."},
                {"role": "user", "content": f"Context: {context}\n\nQuestion: {question}"}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Error generating answer: {str(e)}"

def get_ai_insights(title, description):
    """
    Generates summary, genre, and sentiment for a book.
    """
    api_key = os.getenv('OPENAI_API_KEY')
    base_url = os.getenv('LM_STUDIO_BASE_URL', 'http://localhost:1234/v1')
    
    client = OpenAI(api_key=api_key or "not-needed", base_url=base_url)
    
    prompt = f"""
    Analyze the following book:
    Title: {title}
    Description: {description}
    
    Provide:
    1. A 2-sentence summary.
    2. Genre classification.
    3. Sentiment analysis of the description.
    4. Recommendations: If you like this, you'll like (3 books).
    
    Format output as JSON:
    {{
        "summary": "...",
        "genre": "...",
        "sentiment": "...",
        "recommendations": "..."
    }}
    """
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            response_format={ "type": "json_object" }
        )
        import json
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        return {
            "summary": "Summary not available.",
            "genre": "Unknown",
            "sentiment": "Neutral",
            "recommendations": "N/A"
        }
