# Background Images Required

This project requires two background images to be placed in the `/public` folder:

## Required Images

### 1. Hero Background (`/public/hero-bg.jpg`)
- **Used for**: Homepage hero section
- **Recommended size**: 1920x1080px or higher
- **Format**: JPG/JPEG for best performance
- **Content suggestions**: 
  - Scientific laboratory or research facility
  - Molecular structures or chemical diagrams
  - Abstract scientific imagery
  - Dark-toned images work best with the overlay

### 2. Contact Background (`/public/contact-bg.jpg`)
- **Used for**: Contact page background
- **Recommended size**: 1920x1080px or higher  
- **Format**: JPG/JPEG for best performance
- **Content suggestions**:
  - University campus or building exterior
  - Office or laboratory interior
  - Scientific equipment
  - Should be different from hero-bg.jpg

## Technical Requirements

- **Aspect ratio**: 16:9 preferred
- **File size**: Keep under 2MB for web performance
- **Resolution**: High enough for 4K displays (3840x2160px ideal)
- **Color tone**: Darker images work better with the dark overlay

## Alternative Options

If you don't have custom images, you can:

1. **Use placeholder services**:
   - `https://picsum.photos/1920/1080` (random images)
   - `https://unsplash.it/1920/1080` (Unsplash images)

2. **Free stock photo sources**:
   - Unsplash.com (science/laboratory/university keywords)
   - Pexels.com
   - Pixabay.com

3. **Temporary solution**: 
   - Create solid color backgrounds using CSS gradients
   - Use the existing dark theme colors

## Implementation

The images are referenced in:
- `src/app/globals.css` - CSS background definitions
- Component styles using `bg-hero` and `bg-contact` classes
- Inline styles in Contact page component

Make sure the images are optimized for web use before placing them in the public folder.
