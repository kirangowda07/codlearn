const express = require('express');
const router = express.Router();
const { uploadThumbnail, uploadVideo, cloudinary } = require('../utils/cloudinary');

/**
 * POST /api/upload/thumbnail
 * Body: multipart/form-data  field name: "thumbnail"
 * Returns: { url, public_id }
 */
router.post('/thumbnail', uploadThumbnail.single('thumbnail'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    res.json({
      url: req.file.path,         // Cloudinary secure_url
      public_id: req.file.filename // Cloudinary public_id
    });
  } catch (error) {
    console.error('Thumbnail upload error:', error);
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

/**
 * POST /api/upload/video
 * Body: multipart/form-data  field name: "video"
 * Returns: { url, public_id, duration }
 */
router.post('/video', uploadVideo.single('video'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    // Fetch extra metadata (duration) from Cloudinary
    const resource = await cloudinary.api.resource(req.file.filename, {
      resource_type: 'video',
    });

    const durationSeconds = Math.round(resource.duration || 0);
    const mm = Math.floor(durationSeconds / 60).toString().padStart(2, '0');
    const ss = (durationSeconds % 60).toString().padStart(2, '0');
    const durationStr = `${mm}:${ss}`;

    res.json({
      url: req.file.path,
      public_id: req.file.filename,
      duration: durationStr,
    });
  } catch (error) {
    console.error('Video upload error:', error);
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

/**
 * DELETE /api/upload/:public_id
 * Deletes an asset from Cloudinary by public_id (pass resource_type as query param)
 */
router.delete('/:public_id', async (req, res) => {
  try {
    const { public_id } = req.params;
    const resourceType = req.query.resource_type || 'image';
    const result = await cloudinary.uploader.destroy(public_id, {
      resource_type: resourceType,
    });
    res.json({ result });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Delete failed', error: error.message });
  }
});

module.exports = router;
