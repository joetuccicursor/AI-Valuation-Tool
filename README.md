# AI Company Valuation Tracker

A modern web application that tracks the top 100 AI companies by valuation, displaying their current market valuations and funding rounds in real-time.

## Features

- **Real-time Data**: Monitor up-to-date valuations and funding information
- **Modern UI**: Beautiful, responsive design with gradient backgrounds and smooth animations
- **Advanced Filtering**: Sort by valuation, name, funding round, or industry
- **Search Functionality**: Quick search across company names, industries, and tags
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Auto Refresh**: Periodic data updates to keep information current

## Quick Start

### Option 1: Simple HTML Server
```bash
# Navigate to the project directory
cd "/Users/joe/Cursor/AI Val Tracking"

# Open index.html in your browser
open index.html
```

### Option 2: Python Server with API (Recommended)
```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the server
python server.py

# Open in browser
open http://localhost:8000
```

## Data Sources

The application aggregates data from multiple public sources:
- Forbes AI 50 lists
- TechCrunch funding announcements
- VentureBeat AI coverage
- Company press releases
- Public filing information

## Project Structure

```
AI Val Tracking/
├── index.html          # Main web application
├── styles.css          # Modern CSS styling
├── script.js           # Frontend JavaScript logic
├── scraper.py          # Web scraping functionality
├── server.py           # Python HTTP server with API
├── requirements.txt    # Python dependencies
└── README.md          # This file
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python 3.7+
- **Web Scraping**: BeautifulSoup4, aiohttp
- **Styling**: CSS Grid, Flexbox, CSS Custom Properties
- **Fonts**: Inter (Google Fonts)
- **Icons**: Font Awesome

## Features in Detail

### Modern Design
- Glass-morphism effects with backdrop filters
- Gradient backgrounds and smooth animations
- Clean typography with Inter font family
- Responsive card-based layout
- Hover effects and micro-interactions

### Data Management
- Automatic data refresh every hour
- Fallback to cached data when sources are unavailable
- Error handling and user feedback
- Data validation and deduplication

### User Experience
- Keyboard shortcuts (Ctrl/Cmd+R to refresh, Ctrl/Cmd+F to search)
- Loading states and progress indicators
- Mobile-first responsive design
- Accessibility features

## API Endpoints

When using the Python server:

- `GET /api/companies` - Fetch all company data
- `GET /api/refresh` - Trigger manual data refresh

## Customization

### Adding New Data Sources
Edit `scraper.py` and add new scraping functions:

```python
async def scrape_new_source(self):
    # Your scraping logic here
    pass
```

### Styling Changes
All styles are in `styles.css`. Key CSS variables:
- Primary colors: `#667eea`, `#764ba2`
- Background gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Font family: `'Inter', sans-serif`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Legal Considerations

This application respects robots.txt files and implements proper delays between requests. Always ensure compliance with website terms of service when scraping data.

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or questions, please open a GitHub issue or contact the development team.
# AI-Valuation-Tool
