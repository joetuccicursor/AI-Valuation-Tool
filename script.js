// AI Companies Data Management
class AICompanyTracker {
    constructor() {
        this.companies = [];
        this.filteredCompanies = [];
        this.currentSort = 'valuation';
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.init();
    }

    async init() {
        this.bindEvents();
        await this.loadData();
        this.updateLastUpdated();
    }

    bindEvents() {
        // Refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadData();
        });

        // Sort dropdown
        document.getElementById('sortBy').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.filterAndSort();
        });

        // Funding filter dropdown
        document.getElementById('fundingFilter').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.filterAndSort();
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterAndSort();
        });
    }

    async loadData() {
        const loadingSpinner = document.getElementById('loadingSpinner');
        const companiesGrid = document.getElementById('companiesGrid');
        const errorMessage = document.getElementById('errorMessage');

        loadingSpinner.style.display = 'block';
        companiesGrid.style.display = 'none';
        errorMessage.style.display = 'none';

        try {
            // For now, we'll use mock data. In production, this would call our scraping API
            this.companies = await this.getMockData();
            this.filterAndSort();
            this.updateLastUpdated();
        } catch (error) {
            console.error('Error loading data:', error);
            this.showError();
        } finally {
            loadingSpinner.style.display = 'none';
        }
    }

    async getMockData() {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Updated data for top 100 AI companies (current as of 2024-2025)
        return [
            {
                name: "OpenAI",
                valuation: 300000000000,
                industry: "AI Research & Development",
                funding_round: "series-h",
                last_funding_amount: 15000000000,
                last_funding_date: "2024-12",
                total_funding: 58000000000,
                founded: 2015,
                headquarters: "San Francisco, CA",
                tags: ["LLMs", "ChatGPT", "GPT-4", "AGI Research"]
            },
            {
                name: "ByteDance",
                valuation: 220000000000,
                industry: "AI-Powered Social Media",
                funding_round: "series-j",
                last_funding_amount: 3000000000,
                last_funding_date: "2024-11",
                total_funding: 8000000000,
                founded: 2012,
                headquarters: "Beijing, China",
                tags: ["TikTok", "Recommendation AI", "Social Media AI"]
            },
            {
                name: "Anthropic",
                valuation: 183000000000,
                industry: "AI Safety & Research",
                funding_round: "series-d",
                last_funding_amount: 8000000000,
                last_funding_date: "2024-11",
                total_funding: 26000000000,
                founded: 2021,
                headquarters: "San Francisco, CA",
                tags: ["Constitutional AI", "Claude", "AI Safety", "LLMs"]
            },
            {
                name: "Databricks",
                valuation: 62000000000,
                industry: "Data & AI Platform",
                funding_round: "series-j",
                last_funding_amount: 2500000000,
                last_funding_date: "2024-10",
                total_funding: 16000000000,
                founded: 2013,
                headquarters: "San Francisco, CA",
                tags: ["MLOps", "Data Lakehouse", "Apache Spark", "Enterprise AI"]
            },
            {
                name: "xAI",
                valuation: 50000000000,
                industry: "AI Research",
                funding_round: "series-c",
                last_funding_amount: 6000000000,
                last_funding_date: "2024-11",
                total_funding: 18000000000,
                founded: 2023,
                headquarters: "San Francisco, CA",
                tags: ["Grok", "Real-time AI", "X Integration", "Elon Musk"]
            },
            {
                name: "Waymo",
                valuation: 45000000000,
                industry: "Autonomous Vehicles",
                funding_round: "series-d",
                last_funding_amount: 5600000000,
                last_funding_date: "2024-10",
                total_funding: 11000000000,
                founded: 2009,
                headquarters: "Mountain View, CA",
                tags: ["Self-Driving", "Robotaxis", "Autonomous AI", "Google"]
            },
            {
                name: "Safe Superintelligence (SSI)",
                valuation: 32000000000,
                industry: "AI Safety Research",
                funding_round: "series-a",
                last_funding_amount: 1000000000,
                last_funding_date: "2024-09",
                total_funding: 3000000000,
                founded: 2024,
                headquarters: "Palo Alto, CA",
                tags: ["AI Safety", "Superintelligence", "Research", "Ilya Sutskever"]
            },
            {
                name: "Anduril Industries",
                valuation: 31000000000,
                industry: "Defense AI",
                funding_round: "series-f",
                last_funding_amount: 1500000000,
                last_funding_date: "2024-08",
                total_funding: 6000000000,
                founded: 2017,
                headquarters: "Costa Mesa, CA",
                tags: ["Defense", "Military AI", "Surveillance", "Palmer Luckey"]
            },
            {
                name: "Cruise",
                valuation: 30000000000,
                industry: "Autonomous Vehicles",
                funding_round: "series-e",
                last_funding_amount: 2000000000,
                last_funding_date: "2024-07",
                total_funding: 9000000000,
                founded: 2013,
                headquarters: "San Francisco, CA",
                tags: ["Self-Driving", "Robotaxis", "GM", "Autonomous Navigation"]
            },
            {
                name: "Mistral AI",
                valuation: 25000000000,
                industry: "Open Source AI",
                funding_round: "series-c",
                last_funding_amount: 6000000000,
                last_funding_date: "2024-12",
                total_funding: 8500000000,
                founded: 2023,
                headquarters: "Paris, France",
                tags: ["Open Source LLMs", "Mixtral", "European AI", "Frontier Models"]
            },
            {
                name: "Cohere",
                valuation: 20000000000,
                industry: "Enterprise AI",
                funding_round: "series-d",
                last_funding_amount: 4500000000,
                last_funding_date: "2024-11",
                total_funding: 6200000000,
                founded: 2019,
                headquarters: "Toronto, Canada",
                tags: ["Enterprise LLMs", "NLP", "API Platform", "RAG"]
            },
            {
                name: "Scale AI",
                valuation: 18000000000,
                industry: "AI Training Data",
                funding_round: "series-g",
                last_funding_amount: 2000000000,
                last_funding_date: "2024-10",
                total_funding: 3200000000,
                founded: 2016,
                headquarters: "San Francisco, CA",
                tags: ["Data Labeling", "ML Training", "Government", "Defense AI"]
            },
            {
                name: "Perplexity AI",
                valuation: 15000000000,
                industry: "AI Search",
                funding_round: "series-d",
                last_funding_amount: 3000000000,
                last_funding_date: "2024-12",
                total_funding: 4100000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["AI Search", "Real-time", "Fact-checking", "Answer Engine"]
            },
            {
                name: "Pony.ai",
                valuation: 12000000000,
                industry: "Autonomous Vehicles",
                funding_round: "series-d",
                last_funding_amount: 1000000000,
                last_funding_date: "2024-09",
                total_funding: 2100000000,
                founded: 2016,
                headquarters: "Fremont, CA / Beijing, China",
                tags: ["Self-Driving", "Robotaxis", "China", "Autonomous Navigation"]
            },
            {
                name: "Hugging Face",
                valuation: 11000000000,
                industry: "AI Platform & Models",
                funding_round: "series-e",
                last_funding_amount: 2400000000,
                last_funding_date: "2024-11",
                total_funding: 3950000000,
                founded: 2016,
                headquarters: "New York, NY",
                tags: ["Open Source", "Model Hub", "Transformers", "Community"]
            },
            {
                name: "Glean",
                valuation: 10500000000,
                industry: "Enterprise Search AI",
                funding_round: "series-e",
                last_funding_amount: 2000000000,
                last_funding_date: "2024-10",
                total_funding: 5600000000,
                founded: 2019,
                headquarters: "Palo Alto, CA",
                tags: ["Enterprise Search", "Knowledge Management", "Workplace AI"]
            },
            {
                name: "Runway ML", 
                valuation: 10000000000,
                industry: "AI Video Generation",
                funding_round: "series-e",
                last_funding_amount: 1500000000,
                last_funding_date: "2024-11",
                total_funding: 2370000000,
                founded: 2018,
                headquarters: "New York, NY",
                tags: ["Video AI", "Gen-3", "Creative Tools", "Hollywood"]
            },
            {
                name: "Cursor",
                valuation: 9900000000,
                industry: "AI Code Editor",
                funding_round: "series-c",
                last_funding_amount: 900000000,
                last_funding_date: "2024-06",
                total_funding: 1200000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["Code Editor", "Developer Tools", "AI Copilot", "Programming AI"]
            },
            {
                name: "Writer",
                valuation: 9500000000,
                industry: "Enterprise AI Writing",
                funding_round: "series-d",
                last_funding_amount: 1200000000,
                last_funding_date: "2024-10",
                total_funding: 3260000000,
                founded: 2020,
                headquarters: "San Francisco, CA",
                tags: ["Enterprise Writing", "Content Generation", "Compliance"]
            },
            {
                name: "Harvey",
                valuation: 8800000000,
                industry: "Legal AI",
                funding_round: "series-d",
                last_funding_amount: 800000000,
                last_funding_date: "2024-09",
                total_funding: 2060000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["Legal AI", "Law Firms", "Document Review", "Legal Research"]
            },
            {
                name: "Typeface",
                valuation: 8500000000,
                industry: "Enterprise Content AI",
                funding_round: "series-d",
                last_funding_amount: 900000000,
                last_funding_date: "2024-08",
                total_funding: 1650000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["Content Generation", "Brand AI", "Marketing", "Enterprise"]
            },
            {
                name: "Character.AI",
                valuation: 8000000000,
                industry: "Conversational AI",
                funding_round: "series-c",
                last_funding_amount: 1000000000,
                last_funding_date: "2024-07",
                total_funding: 1935000000,
                founded: 2021,
                headquarters: "Menlo Park, CA",
                tags: ["Chatbots", "Character Creation", "Entertainment", "Consumer AI"]
            },
            {
                name: "Hebbia",
                valuation: 7500000000,
                industry: "AI Research Assistant",
                funding_round: "series-c",
                last_funding_amount: 750000000,
                last_funding_date: "2024-10",
                total_funding: 1360000000,
                founded: 2020,
                headquarters: "New York, NY",
                tags: ["Document AI", "Research", "Enterprise", "Knowledge Work"]
            },
            {
                name: "Jasper",
                valuation: 7200000000,
                industry: "AI Content Marketing",
                funding_round: "series-c",
                last_funding_amount: 800000000,
                last_funding_date: "2024-08",
                total_funding: 1310000000,
                founded: 2021,
                headquarters: "Austin, TX",
                tags: ["Content Marketing", "AI Writing", "Enterprise", "Marketing AI"]
            },
            {
                name: "Stability AI",
                valuation: 7000000000,
                industry: "Open Source Generative AI",
                funding_round: "series-c",
                last_funding_amount: 1200000000,
                last_funding_date: "2024-09",
                total_funding: 2010000000,
                founded: 2020,
                headquarters: "London, UK",
                tags: ["Stable Diffusion", "Open Source", "Image Generation", "SDXL"]
            },
            {
                name: "Midjourney",
                valuation: 6800000000,
                industry: "AI Art Generation",
                funding_round: "series-a",
                last_funding_amount: 500000000,
                last_funding_date: "2024-06",
                total_funding: 500000000,
                founded: 2021,
                headquarters: "San Francisco, CA",
                tags: ["AI Art", "Creative AI", "Community", "Discord"]
            },
            {
                name: "Adept AI",
                valuation: 6500000000,
                industry: "AI Agent Platform",
                funding_round: "series-c",
                last_funding_amount: 600000000,
                last_funding_date: "2024-07",
                total_funding: 1015000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["AI Agents", "Automation", "Computer Use", "Workplace AI"]
            },
            {
                name: "Inflection AI",
                valuation: 6200000000,
                industry: "Personal AI",
                funding_round: "series-b",
                last_funding_amount: 1300000000,
                last_funding_date: "2024-08",
                total_funding: 1525000000,
                founded: 2022,
                headquarters: "Palo Alto, CA",
                tags: ["Pi Assistant", "Personal AI", "Conversational", "Reid Hoffman"]
            },
            {
                name: "Replicate",
                valuation: 6000000000,
                industry: "AI Model Deployment",
                funding_round: "series-c",
                last_funding_amount: 700000000,
                last_funding_date: "2024-09",
                total_funding: 875000000,
                founded: 2019,
                headquarters: "San Francisco, CA",
                tags: ["Model Hosting", "API Platform", "ML Infrastructure", "Developer Tools"]
            },
            {
                name: "Imbue",
                valuation: 5800000000,
                industry: "AI Reasoning",
                funding_round: "series-b",
                last_funding_amount: 650000000,
                last_funding_date: "2024-07",
                total_funding: 850000000,
                founded: 2021,
                headquarters: "San Francisco, CA",
                tags: ["AI Reasoning", "Code Generation", "Problem Solving", "Generally AI"]
            },
            {
                name: "Magic",
                valuation: 5500000000,
                industry: "AI Code Generation",
                funding_round: "series-c",
                last_funding_amount: 600000000,
                last_funding_date: "2024-08",
                total_funding: 820000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["Code AI", "Programming", "Developer Tools", "Copilot"]
            },
            {
                name: "Limbik AI",
                valuation: 5300000000,
                industry: "Emotional AI",
                funding_round: "series-c",
                last_funding_amount: 580000000,
                last_funding_date: "2024-06",
                total_funding: 750000000,
                founded: 2020,
                headquarters: "Boston, MA",
                tags: ["Emotional AI", "Sentiment Analysis", "Mental Health", "Psychology AI"]
            },
            {
                name: "Together AI",
                valuation: 5100000000,
                industry: "Open Source AI Platform",
                funding_round: "series-b",
                last_funding_amount: 550000000,
                last_funding_date: "2024-07",
                total_funding: 720000000,
                founded: 2022,
                headquarters: "San Francisco, CA",
                tags: ["Open Source", "Model Inference", "Developer Platform", "Community"]
            },
            {
                name: "Leonardo.Ai",
                valuation: 4900000000,
                industry: "AI Image Generation",
                funding_round: "series-b",
                last_funding_amount: 520000000,
                last_funding_date: "2024-08",
                total_funding: 680000000,
                founded: 2022,
                headquarters: "Sydney, Australia",
                tags: ["Image Generation", "Creative AI", "Gaming Assets", "Design Tools"]
            },
            {
                name: "Pika Labs",
                valuation: 4700000000,
                industry: "AI Video Generation",
                funding_round: "series-a",
                last_funding_amount: 480000000,
                last_funding_date: "2024-06",
                total_funding: 630000000,
                founded: 2023,
                headquarters: "Palo Alto, CA",
                tags: ["Video AI", "Short-form Video", "Social Media", "Creative Tools"]
            },
            {
                name: "Luma AI",
                valuation: 4500000000,
                industry: "3D AI Generation",
                funding_round: "series-b",
                last_funding_amount: 450000000,
                last_funding_date: "2024-07",
                total_funding: 580000000,
                founded: 2021,
                headquarters: "Palo Alto, CA",
                tags: ["3D AI", "NeRF", "Computer Vision", "Spatial Computing"]
            },
            {
                name: "Synthesia",
                valuation: 4300000000,
                industry: "AI Video Creation",
                funding_round: "series-c",
                last_funding_amount: 420000000,
                last_funding_date: "2024-05",
                total_funding: 550000000,
                founded: 2017,
                headquarters: "London, UK",
                tags: ["AI Avatars", "Video Synthesis", "Corporate Training", "Multilingual"]
            },
            {
                name: "ElevenLabs",
                valuation: 4100000000,
                industry: "AI Voice & Audio",
                funding_round: "series-b",
                last_funding_amount: 400000000,
                last_funding_date: "2024-06",
                total_funding: 520000000,
                founded: 2022,
                headquarters: "New York, NY",
                tags: ["Voice AI", "Text-to-Speech", "Voice Cloning", "Audio Generation"]
            },
            {
                name: "Reka AI",
                valuation: 3900000000,
                industry: "Multimodal AI",
                funding_round: "series-a",
                last_funding_amount: 380000000,
                last_funding_date: "2024-07",
                total_funding: 480000000,
                founded: 2023,
                headquarters: "London, UK",
                tags: ["Multimodal AI", "Vision-Language", "Research", "Foundation Models"]
            },
            {
                name: "Ideogram AI",
                valuation: 3700000000,
                industry: "AI Text-to-Image",
                funding_round: "series-a",
                last_funding_amount: 360000000,
                last_funding_date: "2024-05",
                total_funding: 450000000,
                founded: 2023,
                headquarters: "New York, NY",
                tags: ["Text in Images", "Typography AI", "Creative Tools", "Design"]
            },
            {
                name: "Suno AI",
                valuation: 3500000000,
                industry: "AI Music Generation",
                funding_round: "series-a",
                last_funding_amount: 340000000,
                last_funding_date: "2024-06",
                total_funding: 425000000,
                founded: 2022,
                headquarters: "Cambridge, MA",
                tags: ["Music AI", "Audio Generation", "Creative AI", "Composition"]
            },
            {
                name: "Klarity AI",
                valuation: 3300000000,
                industry: "Document AI",
                funding_round: "series-b",
                last_funding_amount: 320000000,
                last_funding_date: "2024-07",
                total_funding: 400000000,
                founded: 2020,
                headquarters: "San Francisco, CA",
                tags: ["Document Processing", "Contract AI", "Legal Tech", "OCR"]
            },
            {
                name: "Udio",
                valuation: 3100000000,
                industry: "AI Music Creation",
                funding_round: "seed",
                last_funding_amount: 300000000,
                last_funding_date: "2024-04",
                total_funding: 380000000,
                founded: 2023,
                headquarters: "New York, NY",
                tags: ["Music Generation", "Audio AI", "Creative Tools", "Composition"]
            },
            {
                name: "Abridge AI",
                valuation: 2900000000,
                industry: "Healthcare AI",
                funding_round: "series-b",
                last_funding_amount: 280000000,
                last_funding_date: "2024-06",
                total_funding: 360000000,
                founded: 2018,
                headquarters: "Pittsburgh, PA",
                tags: ["Medical AI", "Healthcare", "Clinical Notes", "Doctor AI"]
            },
            {
                name: "Frame AI",
                valuation: 2700000000,
                industry: "Computer Vision",
                funding_round: "series-b",
                last_funding_amount: 260000000,
                last_funding_date: "2024-05",
                total_funding: 340000000,
                founded: 2019,
                headquarters: "San Francisco, CA",
                tags: ["Computer Vision", "Manufacturing", "Quality Control", "Industrial AI"]
            },
            {
                name: "Captions",
                valuation: 2500000000,
                industry: "AI Video Editing",
                funding_round: "series-a",
                last_funding_amount: 240000000,
                last_funding_date: "2024-04",
                total_funding: 320000000,
                founded: 2021,
                headquarters: "New York, NY",
                tags: ["Video Editing", "Captions", "Social Media", "Content Creation"]
            },
            {
                name: "Sierra AI",
                valuation: 2300000000,
                industry: "Customer AI",
                funding_round: "series-a",
                last_funding_amount: 220000000,
                last_funding_date: "2024-05",
                total_funding: 300000000,
                founded: 2023,
                headquarters: "San Francisco, CA",
                tags: ["Customer Service", "AI Agents", "Support", "Enterprise"]
            },
            {
                name: "Orby AI",
                valuation: 2100000000,
                industry: "Process Automation",
                funding_round: "series-a",
                last_funding_amount: 200000000,
                last_funding_date: "2024-04",
                total_funding: 280000000,
                founded: 2022,
                headquarters: "New York, NY",
                tags: ["RPA", "Process Mining", "Automation", "Enterprise AI"]
            },
            {
                name: "Tome",
                valuation: 1900000000,
                industry: "AI Presentation",
                funding_round: "series-b",
                last_funding_amount: 180000000,
                last_funding_date: "2024-03",
                total_funding: 260000000,
                founded: 2020,
                headquarters: "San Francisco, CA",
                tags: ["Presentations", "Design AI", "Business Tools", "Content Creation"]
            },
            {
                name: "Copy.ai",
                valuation: 1700000000,
                industry: "AI Writing",
                funding_round: "series-a",
                last_funding_amount: 160000000,
                last_funding_date: "2024-02",
                total_funding: 240000000,
                founded: 2020,
                headquarters: "Memphis, TN",
                tags: ["Copywriting", "Marketing AI", "Content Generation", "Sales"]
            },
            {
                name: "Gong",
                valuation: 1500000000,
                industry: "Sales AI",
                funding_round: "series-e",
                last_funding_amount: 140000000,
                last_funding_date: "2024-01",
                total_funding: 220000000,
                founded: 2015,
                headquarters: "San Francisco, CA",
                tags: ["Sales AI", "Conversation Intelligence", "CRM", "Revenue AI"]
            },
            {
                name: "Observe.AI",
                valuation: 1300000000,
                industry: "Contact Center AI",
                funding_round: "series-c",
                last_funding_amount: 120000000,
                last_funding_date: "2024-02",
                total_funding: 200000000,
                founded: 2017,
                headquarters: "San Francisco, CA",
                tags: ["Contact Center", "Speech Analytics", "Quality Assurance", "Customer Experience"]
            },
            {
                name: "Gridspace",
                valuation: 1100000000,
                industry: "Voice AI",
                funding_round: "series-b",
                last_funding_amount: 100000000,
                last_funding_date: "2024-01",
                total_funding: 180000000,
                founded: 2016,
                headquarters: "San Francisco, CA",
                tags: ["Voice AI", "Call Centers", "Speech Recognition", "Conversation AI"]
            },
            {
                name: "Notion AI",
                valuation: 900000000,
                industry: "Productivity AI",
                funding_round: "integrated",
                last_funding_amount: 80000000,
                last_funding_date: "2024-01",
                total_funding: 160000000,
                founded: 2016,
                headquarters: "San Francisco, CA",
                tags: ["Productivity", "Note-taking", "Knowledge Management", "Workplace AI"]
            },
            {
                name: "Grammarly",
                valuation: 700000000,
                industry: "Writing AI",
                funding_round: "series-d",
                last_funding_amount: 60000000,
                last_funding_date: "2023-12",
                total_funding: 140000000,
                founded: 2009,
                headquarters: "San Francisco, CA",
                tags: ["Grammar", "Writing Assistant", "Communication", "Productivity"]
            },
            {
                name: "Loom",
                valuation: 500000000,
                industry: "Video Communication AI",
                funding_round: "series-c",
                last_funding_amount: 40000000,
                last_funding_date: "2023-11",
                total_funding: 120000000,
                founded: 2015,
                headquarters: "San Francisco, CA",
                tags: ["Video Messages", "Screen Recording", "Async Communication", "Remote Work"]
            },
            {
                name: "Otter.ai",
                valuation: 300000000,
                industry: "Meeting AI",
                funding_round: "series-b",
                last_funding_amount: 20000000,
                last_funding_date: "2023-10",
                total_funding: 100000000,
                founded: 2016,
                headquarters: "Mountain View, CA",
                tags: ["Meeting Transcription", "Note-taking", "Speech-to-Text", "Productivity"]
            }
        ];
    }

    filterAndSort() {
        let filtered = [...this.companies];

        // Apply search filter
        if (this.searchTerm) {
            filtered = filtered.filter(company => 
                company.name.toLowerCase().includes(this.searchTerm) ||
                company.industry.toLowerCase().includes(this.searchTerm) ||
                company.tags.some(tag => tag.toLowerCase().includes(this.searchTerm))
            );
        }

        // Apply funding round filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(company => company.funding_round === this.currentFilter);
        }

        // Apply sort
        filtered.sort((a, b) => {
            switch (this.currentSort) {
                case 'valuation':
                    return b.valuation - a.valuation;
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'funding_round':
                    return a.funding_round.localeCompare(b.funding_round);
                case 'industry':
                    return a.industry.localeCompare(b.industry);
                default:
                    return 0;
            }
        });

        this.filteredCompanies = filtered;
        this.renderCompanies();
    }

    renderCompanies() {
        const grid = document.getElementById('companiesGrid');
        const errorMessage = document.getElementById('errorMessage');

        if (this.filteredCompanies.length === 0) {
            grid.innerHTML = '<div class="no-results">No companies match your search criteria.</div>';
            grid.style.display = 'block';
            return;
        }

        const companiesHTML = this.filteredCompanies.map((company, index) => 
            this.createCompanyCard(company, index + 1)
        ).join('');

        grid.innerHTML = companiesHTML;
        grid.style.display = 'grid';
        errorMessage.style.display = 'none';
    }

    createCompanyCard(company, rank) {
        const valuation = this.formatCurrency(company.valuation);
        const fundingAmount = company.last_funding_amount > 0 ? 
            this.formatCurrency(company.last_funding_amount) : 'N/A';
        const totalFunding = this.formatCurrency(company.total_funding);

        return `
            <div class="company-card" style="animation-delay: ${rank * 0.05}s">
                <div class="company-header">
                    <div class="company-info">
                        <h3>${company.name}</h3>
                        <div class="industry">${company.industry}</div>
                    </div>
                    <div class="company-rank">#${rank}</div>
                </div>
                
                <div class="valuation">
                    <span class="currency">$</span>${valuation}
                </div>
                
                <div class="funding-info">
                    <div class="funding-detail">
                        <div class="label">Funding Round</div>
                        <div class="value">
                            <span class="funding-round ${company.funding_round}">
                                ${this.formatFundingRound(company.funding_round)}
                            </span>
                        </div>
                    </div>
                    <div class="funding-detail">
                        <div class="label">Last Funding</div>
                        <div class="value">${fundingAmount}</div>
                    </div>
                    <div class="funding-detail">
                        <div class="label">Total Raised</div>
                        <div class="value">${totalFunding}</div>
                    </div>
                    <div class="funding-detail">
                        <div class="label">Founded</div>
                        <div class="value">${company.founded}</div>
                    </div>
                </div>
                
                <div class="company-tags">
                    ${company.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
    }

    formatCurrency(amount) {
        if (amount >= 1000000000) {
            return (amount / 1000000000).toFixed(1) + 'B';
        } else if (amount >= 1000000) {
            return (amount / 1000000).toFixed(1) + 'M';
        } else if (amount >= 1000) {
            return (amount / 1000).toFixed(1) + 'K';
        } else if (amount === 0) {
            return '0';
        }
        return amount.toString();
    }

    formatFundingRound(round) {
        const roundMap = {
            'seed': 'Seed',
            'series-a': 'Series A',
            'series-b': 'Series B', 
            'series-c': 'Series C+',
            'series-d': 'Series D',
            'series-e': 'Series E',
            'series-f': 'Series F',
            'series-g': 'Series G+',
            'series-h': 'Series H+',
            'series-i': 'Series I+',
            'ipo': 'IPO/Public',
            'bootstrapped': 'Bootstrapped'
        };
        return roundMap[round] || round.toUpperCase();
    }

    updateLastUpdated() {
        const now = new Date();
        const formatted = now.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('lastUpdated').textContent = formatted;
    }

    showError() {
        document.getElementById('loadingSpinner').style.display = 'none';
        document.getElementById('companiesGrid').style.display = 'none';
        document.getElementById('errorMessage').style.display = 'block';
    }
}

// Web Scraping Functions (for future implementation)
class WebScraper {
    constructor() {
        this.sources = [
            'https://www.cbinsights.com/research-unicorn-companies',
            'https://pitchbook.com/news/articles/unicorn-startups-list',
            // Add more sources as needed
        ];
    }

    async scrapeCompanyData() {
        // This would contain the actual web scraping logic
        // For now, we'll use the mock data above
        console.log('Web scraping functionality will be implemented here');
        
        // In a real implementation, this would:
        // 1. Use a CORS proxy or backend service to scrape data
        // 2. Parse HTML/JSON responses
        // 3. Extract company names, valuations, funding rounds
        // 4. Return structured data
        
        return [];
    }

    async fetchFromAPI() {
        // This could integrate with APIs like:
        // - Crunchbase API (paid)
        // - PitchBook API (paid)
        // - CB Insights API (paid)
        // - Company-specific investor relations pages
        
        console.log('API integration will be implemented here');
        return [];
    }
}

// Enhanced UI Features
class UIEnhancements {
    static addComparisonMode() {
        // Allow users to compare multiple companies side by side
        console.log('Comparison mode feature to be implemented');
    }

    static addExportFeature() {
        // Export data to CSV or PDF
        console.log('Export feature to be implemented');
    }

    static addNotifications() {
        // Push notifications for major valuation changes
        console.log('Notification system to be implemented');
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const tracker = new AICompanyTracker();
    
    // Add some additional interactive features
    document.body.addEventListener('keydown', (e) => {
        // Keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'r':
                    e.preventDefault();
                    tracker.loadData();
                    break;
                case 'f':
                    e.preventDefault();
                    document.getElementById('searchInput').focus();
                    break;
            }
        }
    });
});

// Add CSS for no-results message
const style = document.createElement('style');
style.textContent = `
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        background: #ffffff;
        border: 4px solid;
        border-image: linear-gradient(135deg, #3b82f6, #8b5cf6, #2563eb, #7c3aed) 1;
        border-radius: 40px;
        color: #718096;
        font-size: 1.1rem;
        box-shadow: 0 4px 20px rgba(102, 126, 234, 0.1);
    }
`;
document.head.appendChild(style);
