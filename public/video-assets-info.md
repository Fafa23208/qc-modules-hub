# Video Assets Required for Hero Section

This project requires video files and poster images for the homepage hero background.

## Required Files

### 1. Hero Video (`/public/hero.mp4`)
- **Format**: MP4 (H.264 codec recommended)
- **Resolution**: 1920x1080px (1080p) or 1280x720px (720p)
- **Duration**: 10-30 seconds (will loop)
- **File size**: < 8MB for optimal loading
- **Frame rate**: 24-30 fps
- **Content suggestions**:
  - Scientific laboratory or research scenes
  - Molecular visualizations or animations
  - Chemical reactions or simulations
  - Abstract scientific motion graphics
  - University campus or laboratory environments

### 2. Hero Video WebM (Optional) (`/public/hero.webm`)
- **Format**: WebM (VP9 codec)
- **Same specifications as MP4**
- **Purpose**: Better compression and quality for modern browsers
- **Fallback**: MP4 will be used if WebM is not available

### 3. Hero Poster Image (`/public/hero-poster.jpg`)
- **Format**: JPEG
- **Resolution**: 1920x1080px
- **Purpose**: 
  - Shown while video loads
  - Used when `prefers-reduced-motion` is enabled
  - Fallback for browsers that don't support video
- **Content**: Representative frame from the video

## Technical Requirements

- **Autoplay compatibility**: Videos must be muted for autoplay to work
- **Mobile optimization**: Use H.264 baseline profile for better compatibility
- **Accessibility**: Poster image should represent the video content
- **Performance**: Optimize videos for web delivery

## Free Video Sources

If you don't have custom videos, you can use:

1. **Stock Video Websites**:
   - Pexels.com (free stock videos)
   - Pixabay.com
   - Unsplash.com (some video content)

2. **Science/Laboratory Keywords**:
   - "laboratory research"
   - "chemistry lab"
   - "molecular animation"
   - "scientific equipment"
   - "university campus"

3. **Temporary Placeholder**:
   - Create a simple animated gradient background
   - Use the existing background image until video is ready

## Video Optimization Tools

- **FFmpeg** (command line):
  ```bash
  # Convert and optimize video
  ffmpeg -i input.mov -c:v libx264 -crf 28 -c:a aac -b:a 128k -movflags +faststart hero.mp4
  
  # Create WebM version
  ffmpeg -i input.mov -c:v libvpx-vp9 -crf 30 -b:v 2M hero.webm
  ```

- **Online Tools**:
  - CloudConvert.com
  - HandBrake (free desktop app)

## Implementation Notes

- Videos are loaded and played automatically on capable devices
- On mobile devices with data saving or reduced motion preferences, only the poster image is shown
- The video hero component handles all browser compatibility and accessibility concerns
- Dark overlay (60% black) is applied over the video to ensure text readability

## Current Fallback

Until you add the video files, the component will gracefully fall back to:
1. Show the poster image if available
2. Show a dark background if no assets are provided
3. Maintain all accessibility and performance features

Place the video files in the `/public` directory and they will be automatically detected and used.
