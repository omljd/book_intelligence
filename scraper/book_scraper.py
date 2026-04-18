import time
import requests
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager

# API Endpoint
API_URL = "http://localhost:8000/api/books/process/"

def scrape_books(pages=1):
    chrome_options = Options()
    chrome_options.add_argument("--headless")
    
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)
    
    base_url = "https://books.toscrape.com/catalogue/page-{}.html"
    
    for page in range(1, pages + 1):
        print(f"Scraping page {page}...")
        driver.get(base_url.format(page))
        
        books = driver.find_elements(By.CLASS_NAME, "product_pod")
        
        for book in books:
            try:
                title = book.find_element(By.TAG_NAME, "h3").find_element(By.TAG_NAME, "a").get_attribute("title")
                book_url = book.find_element(By.TAG_NAME, "h3").find_element(By.TAG_NAME, "a").get_attribute("href")
                rating = book.find_element(By.CLASS_NAME, "star-rating").get_attribute("class").replace("star-rating ", "")
                
                # Get detail page for description
                detail_driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)
                detail_driver.get(book_url)
                
                try:
                    description = detail_driver.find_element(By.CSS_SELECTOR, "#content_inner > article > p").text
                except:
                    description = "No description available."
                
                detail_driver.quit()
                
                # Send to API
                payload = {
                    "title": title,
                    "author": "Unknown", # Books to scrape doesn't have author on list page
                    "rating": rating,
                    "book_url": book_url,
                    "description": description,
                    "reviews": "0 reviews"
                }
                
                response = requests.post(API_URL, json=payload)
                if response.status_code == 201:
                    print(f"Successfully processed: {title}")
                else:
                    print(f"Skipped / Failed {title}: {response.status_code}")
                    
            except Exception as e:
                print(f"Error scraping book: {e}")
                
    driver.quit()

if __name__ == "__main__":
    # Start the scraper
    # Note: Backend must be running
    scrape_books(pages=1)
