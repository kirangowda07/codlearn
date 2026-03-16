const express = require('express');
const router = express.Router();
const axios = require('axios');

// Get YouTube video info
router.get('/video/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    
    // YouTube oEmbed API for basic video info
    const response = await axios.get(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    );
    
    res.json({
      videoId,
      title: response.data.title,
      author: response.data.author_name,
      thumbnail: response.data.thumbnail_url,
      embedUrl: `https://www.youtube.com/embed/${videoId}`
    });
    
  } catch (error) {
    console.error('YouTube API error:', error);
    res.status(500).json({ message: 'Failed to fetch video info' });
  }
});

// Search YouTube videos (requires API key)
router.post('/search', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!process.env.YOUTUBE_API_KEY) {
      return res.status(400).json({ 
        message: 'YouTube API key not configured' 
      });
    }
    
    const response = await axios.get(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=10&key=${process.env.YOUTUBE_API_KEY}`
    );
    
    const videos = response.data.items.map(item => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high.url,
      channel: item.snippet.channelTitle
    }));
    
    res.json(videos);
    
  } catch (error) {
    console.error('YouTube search error:', error);
    res.status(500).json({ message: 'Failed to search videos' });
  }
});

module.exports = router;
