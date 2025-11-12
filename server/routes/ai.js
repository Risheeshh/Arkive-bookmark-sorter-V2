const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const OpenAI = require('openai');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Extract domain from URL
const extractDomain = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch (error) {
    return url;
  }
};

// Get favicon URL
const getFaviconUrl = (domain) => {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
};

// Scrape website content
const scrapeWebsite = async (url) => {
  try {
    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    const $ = cheerio.load(response.data);
    
    // Extract title
    const title = $('title').text() || $('h1').first().text() || 'Untitled';
    
    // Extract description
    const description = $('meta[name="description"]').attr('content') || 
                       $('meta[property="og:description"]').attr('content') ||
                       $('p').first().text().substring(0, 200) || '';
    
    // Extract image
    const image = $('meta[property="og:image"]').attr('content') ||
                  $('meta[name="twitter:image"]').attr('content') ||
                  $('img').first().attr('src') || null;
    
    // Extract content for AI analysis
    const content = $('body').text().replace(/\s+/g, ' ').trim().substring(0, 2000);
    
    return {
      title: title.trim(),
      description: description.trim(),
      image,
      content
    };
  } catch (error) {
    console.error('Scraping error:', error.message);
    return {
      title: 'Untitled',
      description: '',
      image: null,
      content: ''
    };
  }
};

// Analyze content with AI
const analyzeContent = async (title, description, content, url) => {
  try {
    const prompt = `
    Analyze the following website content and provide:
    1. A genre categorization
    2. Suggested tags (3-5 relevant tags)

    Website URL: ${url}
    Title: ${title}
    Description: ${description}
    Content: ${content.substring(0, 1000)}

    Genre options:
    - Tech (technology, programming, software, gadgets)
    - Design (design, art, creativity, UI/UX)
    - News (current events, politics, world news)
    - Tools (utilities, productivity, software tools)
    - Education (learning, courses, tutorials, academic)
    - Social (social media, networking, community)
    - Entertainment (movies, music, games, fun)
    - Business (business, finance, entrepreneurship)
    - Health (health, fitness, medical, wellness)
    - Science (science, research, discoveries)
    - Sports (sports, athletics, fitness)
    - Travel (travel, tourism, destinations)
    - Food (food, cooking, recipes, restaurants)
    - Other (anything else)

    Respond in this exact format:
    genre|confidence|tag1,tag2,tag3,tag4,tag5

    Example: Tech|0.9|programming,web development,javascript,frontend,coding
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 100,
      temperature: 0.3,
    });

    const response = completion.choices[0].message.content.trim();
    const [genre, confidenceStr, tagsStr] = response.split('|');
    
    const tags = tagsStr ? tagsStr.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
    return {
      genre: genre.trim(),
      confidence: parseFloat(confidenceStr) || 0.5,
      tags: tags.slice(0, 5) // Limit to 5 tags
    };
  } catch (error) {
    console.error('AI analysis error:', error.message);
    // Fallback categorization based on domain/keywords
    return fallbackCategorization(title, description, url);
  }
};

// Fallback categorization when AI fails
const fallbackCategorization = (title, description, url) => {
  const text = `${title} ${description} ${url}`.toLowerCase();
  
  const keywords = {
    'Tech': ['tech', 'programming', 'software', 'developer', 'code', 'github', 'stackoverflow'],
    'Design': ['design', 'art', 'creative', 'ui', 'ux', 'behance', 'dribbble'],
    'News': ['news', 'politics', 'world', 'breaking', 'bbc', 'cnn', 'reuters'],
    'Tools': ['tool', 'utility', 'productivity', 'app', 'software'],
    'Education': ['learn', 'course', 'tutorial', 'education', 'academic', 'university'],
    'Social': ['social', 'facebook', 'twitter', 'instagram', 'linkedin', 'community'],
    'Entertainment': ['movie', 'music', 'game', 'entertainment', 'fun', 'youtube'],
    'Business': ['business', 'finance', 'entrepreneur', 'startup', 'market'],
    'Health': ['health', 'fitness', 'medical', 'wellness', 'nutrition'],
    'Science': ['science', 'research', 'study', 'discovery', 'nature'],
    'Sports': ['sport', 'athletic', 'fitness', 'football', 'basketball'],
    'Travel': ['travel', 'tourism', 'destination', 'vacation', 'hotel'],
    'Food': ['food', 'cooking', 'recipe', 'restaurant', 'chef']
  };

  for (const [genre, genreKeywords] of Object.entries(keywords)) {
    if (genreKeywords.some(keyword => text.includes(keyword))) {
      return { 
        genre, 
        confidence: 0.6,
        tags: genreKeywords.slice(0, 3) // Use genre keywords as tags
      };
    }
  }

  return { 
    genre: 'Other', 
    confidence: 0.3,
    tags: ['general', 'misc', 'other']
  };
};

// Analyze URL and return metadata
router.post('/analyze', auth, async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Scrape website
    const scrapedData = await scrapeWebsite(url);
    
    // Analyze content with AI
    const aiAnalysis = await analyzeContent(
      scrapedData.title,
      scrapedData.description,
      scrapedData.content,
      url
    );

    // Get domain and favicon
    const domain = extractDomain(url);
    const favicon = getFaviconUrl(domain);

    res.json({
      title: scrapedData.title,
      description: scrapedData.description,
      image: scrapedData.image,
      favicon,
      domain,
      genre: aiAnalysis.genre,
      confidence: aiAnalysis.confidence,
      tags: aiAnalysis.tags
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze URL' });
  }
});

module.exports = router; 