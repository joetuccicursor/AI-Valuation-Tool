#!/usr/bin/env python3
"""
Simple HTTP server for AI Company Tracker
Serves static files and provides API endpoints for company data.
"""

import asyncio
import json
import os
from datetime import datetime
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import threading
import time

class AITrackerHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

    def do_GET(self):
        """Handle GET requests"""
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/api/companies':
            self.serve_companies_api()
        elif parsed_path.path == '/api/refresh':
            self.refresh_data()
        else:
            # Serve static files
            super().do_GET()

    def serve_companies_api(self):
        """Serve companies data as JSON API"""
        try:
            # Try to load data from JSON file
            if os.path.exists('ai_companies_data.json'):
                with open('ai_companies_data.json', 'r', encoding='utf-8') as f:
                    data = json.load(f)
            else:
                # If no data file exists, return mock data
                data = self.get_default_data()
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            response = json.dumps(data, indent=2)
            self.wfile.write(response.encode('utf-8'))
            
        except Exception as e:
            self.send_error(500, f"Error serving companies data: {str(e)}")

    def refresh_data(self):
        """Trigger data refresh"""
        try:
            # In a production setup, this would trigger the scraper
            # For now, we'll simulate a refresh by updating the timestamp
            if os.path.exists('ai_companies_data.json'):
                with open('ai_companies_data.json', 'r', encoding='utf-8') as f:
                    data = json.load(f)
                data['last_updated'] = datetime.now().isoformat()
                
                with open('ai_companies_data.json', 'w', encoding='utf-8') as f:
                    json.dump(data, f, indent=2)
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            response = json.dumps({"status": "success", "message": "Data refreshed"})
            self.wfile.write(response.encode('utf-8'))
            
        except Exception as e:
            self.send_error(500, f"Error refreshing data: {str(e)}")

    def get_default_data(self):
        """Return default/mock data if no scraped data is available"""
        return {
            "last_updated": datetime.now().isoformat(),
            "companies": [
                {
                    "name": "OpenAI",
                    "valuation": 157000000000,
                    "industry": "AI Research & Development",
                    "funding_round": "series-c",
                    "last_funding_amount": 6600000000,
                    "last_funding_date": "2024-10",
                    "total_funding": 11300000000,
                    "founded": 2015,
                    "headquarters": "San Francisco, CA",
                    "tags": ["LLMs", "ChatGPT", "AGI Research"],
                    "source_url": "https://openai.com"
                },
                {
                    "name": "Anthropic",
                    "valuation": 60000000000,
                    "industry": "AI Safety & Research",
                    "funding_round": "series-c",
                    "last_funding_amount": 4000000000,
                    "last_funding_date": "2024-09",
                    "total_funding": 7300000000,
                    "founded": 2021,
                    "headquarters": "San Francisco, CA",
                    "tags": ["Constitutional AI", "Claude", "AI Safety"],
                    "source_url": "https://anthropic.com"
                },
                {
                    "name": "xAI",
                    "valuation": 50000000000,
                    "industry": "AI Research",
                    "funding_round": "series-b",
                    "last_funding_amount": 6000000000,
                    "last_funding_date": "2024-05",
                    "total_funding": 6000000000,
                    "founded": 2023,
                    "headquarters": "San Francisco, CA",
                    "tags": ["Grok", "Real-time AI", "X Integration"],
                    "source_url": "https://x.ai"
                },
                {
                    "name": "Databricks",
                    "valuation": 43000000000,
                    "industry": "Data & AI Platform",
                    "funding_round": "series-i",
                    "last_funding_amount": 500000000,
                    "last_funding_date": "2023-09",
                    "total_funding": 3500000000,
                    "founded": 2013,
                    "headquarters": "San Francisco, CA",
                    "tags": ["MLOps", "Data Lakehouse", "Apache Spark"],
                    "source_url": "https://databricks.com"
                },
                {
                    "name": "Scale AI",
                    "valuation": 14000000000,
                    "industry": "AI Training Data",
                    "funding_round": "series-f",
                    "last_funding_amount": 1000000000,
                    "last_funding_date": "2024-05",
                    "total_funding": 1400000000,
                    "founded": 2016,
                    "headquarters": "San Francisco, CA",
                    "tags": ["Data Labeling", "ML Training", "Autonomous Vehicles"],
                    "source_url": "https://scale.com"
                }
            ]
        }

    def log_message(self, format, *args):
        """Override to provide better logging"""
        current_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        message = format % args
        print(f"[{current_time}] {message}")

def run_server(port=8000):
    """Run the HTTP server"""
    server_address = ('', port)
    httpd = HTTPServer(server_address, AITrackerHandler)
    
    print(f"AI Company Tracker server starting on port {port}")
    print(f"Open http://localhost:{port} in your browser")
    print("Press Ctrl+C to stop the server")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.shutdown()

async def run_periodic_scraping():
    """Run scraping periodically in background"""
    from scraper import AICompanyScraper
    
    while True:
        try:
            print("Running periodic data scraping...")
            async with AICompanyScraper() as scraper:
                companies = await scraper.scrape_all_sources()
                scraper.save_to_json(companies)
            print(f"Updated data with {len(companies)} companies")
        except Exception as e:
            print(f"Error during periodic scraping: {e}")
        
        # Wait 1 hour before next scrape
        await asyncio.sleep(3600)

def start_background_scraping():
    """Start background scraping in a separate thread"""
    def run_async():
        asyncio.run(run_periodic_scraping())
    
    thread = threading.Thread(target=run_async, daemon=True)
    thread.start()

if __name__ == '__main__':
    # Start background scraping
    # start_background_scraping()  # Commented out for now
    
    # Run the server
    run_server(8000)
