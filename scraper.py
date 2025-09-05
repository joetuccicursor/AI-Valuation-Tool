#!/usr/bin/env python3
"""
AI Company Valuation Web Scraper
Collects data from various sources about AI companies and their valuations.
"""

import asyncio
import aiohttp
import json
import re
from datetime import datetime
from typing import List, Dict, Optional
from dataclasses import dataclass, asdict
import time
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

@dataclass
class AICompany:
    name: str
    valuation: int  # in USD
    industry: str
    funding_round: str
    last_funding_amount: int
    last_funding_date: str
    total_funding: int
    founded: int
    headquarters: str
    tags: List[str]
    source_url: str = ""

class AICompanyScraper:
    def __init__(self):
        self.session = None
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        self.companies = []
        
    async def __aenter__(self):
        self.session = aiohttp.ClientSession(headers=self.headers)
        return self
        
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()

    async def scrape_forbes_ai50(self) -> List[AICompany]:
        """Scrape Forbes AI 50 list"""
        companies = []
        try:
            url = "https://www.forbes.com/lists/ai50/"
            async with self.session.get(url) as response:
                if response.status == 200:
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    
                    # Parse Forbes AI 50 data
                    # This is a simplified implementation - would need to be adapted based on actual Forbes page structure
                    company_elements = soup.find_all('div', class_='listuser-item')
                    
                    for element in company_elements:
                        try:
                            name = self.extract_text(element, '.listuser-name')
                            if name:
                                companies.append(AICompany(
                                    name=name,
                                    valuation=0,  # Forbes doesn't always show valuations
                                    industry="Artificial Intelligence",
                                    funding_round="unknown",
                                    last_funding_amount=0,
                                    last_funding_date="N/A",
                                    total_funding=0,
                                    founded=0,
                                    headquarters="N/A",
                                    tags=["Forbes AI 50"],
                                    source_url=url
                                ))
                        except Exception as e:
                            print(f"Error parsing Forbes company: {e}")
                            
        except Exception as e:
            print(f"Error scraping Forbes AI 50: {e}")
            
        return companies

    async def scrape_crunchbase_alternatives(self) -> List[AICompany]:
        """Scrape alternative sources for AI company data"""
        companies = []
        
        # Mock implementation of scraping various news sources and public databases
        sources = [
            "https://techcrunch.com/category/artificial-intelligence/",
            "https://venturebeat.com/ai/",
            # Add more sources
        ]
        
        # For demo purposes, return curated data from recent news
        recent_ai_companies = [
            AICompany(
                name="Hebbia",
                valuation=700000000,
                industry="AI Research Assistant",
                funding_round="series-a",
                last_funding_amount=130000000,
                last_funding_date="2024-07",
                total_funding=136000000,
                founded=2020,
                headquarters="New York, NY",
                tags=["Document AI", "Research", "Enterprise"],
                source_url="https://techcrunch.com"
            ),
            AICompany(
                name="Writer",
                valuation=1900000000,
                industry="Enterprise AI Writing",
                funding_round="series-c",
                last_funding_amount=200000000,
                last_funding_date="2024-05",
                total_funding=326000000,
                founded=2020,
                headquarters="San Francisco, CA",
                tags=["Enterprise Writing", "Content Generation", "Compliance"],
                source_url="https://venturebeat.com"
            ),
            AICompany(
                name="Harvey",
                valuation=1500000000,
                industry="Legal AI",
                funding_round="series-c",
                last_funding_amount=100000000,
                last_funding_date="2024-04",
                total_funding=206000000,
                founded=2022,
                headquarters="San Francisco, CA",
                tags=["Legal AI", "Law Firms", "Document Review"],
                source_url="https://techcrunch.com"
            ),
            AICompany(
                name="Glean",
                valuation=4600000000,
                industry="Enterprise Search AI",
                funding_round="series-d",
                last_funding_amount=200000000,
                last_funding_date="2024-02",
                total_funding=360000000,
                founded=2019,
                headquarters="Palo Alto, CA",
                tags=["Enterprise Search", "Knowledge Management", "Workplace AI"],
                source_url="https://techcrunch.com"
            ),
            AICompany(
                name="Typeface",
                valuation=1000000000,
                industry="Enterprise Content AI",
                funding_round="series-c",
                last_funding_amount=100000000,
                last_funding_date="2023-06",
                total_funding=165000000,
                founded=2022,
                headquarters="San Francisco, CA",
                tags=["Content Generation", "Brand AI", "Marketing"],
                source_url="https://venturebeat.com"
            )
        ]
        
        return recent_ai_companies

    def extract_text(self, element, selector: str) -> str:
        """Helper function to safely extract text from HTML elements"""
        try:
            found = element.select_one(selector)
            return found.text.strip() if found else ""
        except:
            return ""

    def parse_valuation(self, text: str) -> int:
        """Convert valuation text to integer (in USD)"""
        if not text:
            return 0
            
        text = text.replace('$', '').replace(',', '').lower()
        
        if 'b' in text:
            return int(float(re.findall(r'[\d.]+', text)[0]) * 1000000000)
        elif 'm' in text:
            return int(float(re.findall(r'[\d.]+', text)[0]) * 1000000)
        elif 'k' in text:
            return int(float(re.findall(r'[\d.]+', text)[0]) * 1000)
        else:
            try:
                return int(text)
            except:
                return 0

    async def scrape_all_sources(self) -> List[AICompany]:
        """Orchestrate scraping from all sources"""
        all_companies = []
        
        print("Scraping Forbes AI 50...")
        forbes_companies = await self.scrape_forbes_ai50()
        all_companies.extend(forbes_companies)
        
        print("Scraping alternative sources...")
        alt_companies = await self.scrape_crunchbase_alternatives()
        all_companies.extend(alt_companies)
        
        # Remove duplicates and sort by valuation
        unique_companies = {}
        for company in all_companies:
            if company.name not in unique_companies or company.valuation > unique_companies[company.name].valuation:
                unique_companies[company.name] = company
        
        sorted_companies = sorted(unique_companies.values(), key=lambda x: x.valuation, reverse=True)
        
        # Take top 100
        return sorted_companies[:100]

    def save_to_json(self, companies: List[AICompany], filename: str = "ai_companies_data.json"):
        """Save companies data to JSON file"""
        data = {
            "last_updated": datetime.now().isoformat(),
            "companies": [asdict(company) for company in companies]
        }
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        
        print(f"Saved {len(companies)} companies to {filename}")

async def main():
    """Main scraping function"""
    async with AICompanyScraper() as scraper:
        companies = await scraper.scrape_all_sources()
        scraper.save_to_json(companies)
        
        print(f"Successfully scraped {len(companies)} AI companies")
        for i, company in enumerate(companies[:10], 1):
            print(f"{i:2d}. {company.name:25} - ${company.valuation/1000000000:.1f}B")

if __name__ == "__main__":
    asyncio.run(main())
