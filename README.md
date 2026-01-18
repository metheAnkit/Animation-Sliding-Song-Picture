# Image Slider with Music

An interactive animated image slider featuring poetic Urdu verses about love, emotions, and relationships. The project combines beautiful image animations with background music for an immersive experience.

## Features

- **Smooth Image Carousel**: Animated image transitions with sliding effect
- **Background Music**: Background audio that plays while browsing through images
- **Audio Controls**: Toggle button to mute/unmute background music
- **Responsive Design**: Beautiful card-based layout with smooth animations
- **Poetic Content**: Eight themed cards featuring Urdu poetry on topics like:
  - Taqdeer (Fate)
  - Intezaar (Waiting)
  - Aks-Memory
  - Arzoo (Desire)
  - Khamoshi (Silence)
  - Raza
  - Didaar (Meeting)
  - Ishq (Love)

## Project Structure

```
Animation Sliding Song Picture/
├── index.html          # HTML structure
├── style.css           # Styling and animations
├── main.js             # JavaScript functionality
├── images/             # Image files (img1.jpg through img8.jpg)
├── audio.mp3           # Background audio file
└── README.md           # Project documentation
```

## Technologies Used

- **HTML5**: Semantic markup and audio element
- **CSS3**: Advanced animations, transitions, and responsive styling
- **JavaScript**: DOM manipulation and event handling
- **Ionicons**: Icon library for navigation and audio controls

## How to Use

1. Open `index.html` in a web browser
2. Use the arrow buttons (← →) to navigate through the image cards
3. Click the audio icon to toggle background music on/off
4. Hover over or interact with cards to view the poetic verses

## Navigation

- **Next Button** (→): Slide to the next image
- **Previous Button** (←): Slide to the previous image
- **Audio Toggle**: Mute/unmute background music

## Features Explained

### Image Carousel
- Images automatically arrange in a carousel-like layout
- Smooth CSS transitions for navigation
- Active image displayed at full screen with content overlay

### Audio Integration
- Background music plays automatically on page load
- Unmutes when navigating between slides
- Toggle control to manually manage audio playback
- Handles browser autoplay policies gracefully

### Responsive Layout
- Grid-based positioning using CSS
- Content overlays scale responsively
- Touch-friendly navigation controls

## Browser Compatibility

Works best in modern browsers that support:
- CSS Grid and Flexbox
- CSS Transitions and Animations
- HTML5 Audio Element
- JavaScript ES6

## Notes

- Ensure all image files (img1.jpg - img8.jpg) are placed in the `images/` folder
- Make sure `audio.mp3` is in the project root directory
- Some browsers may require user interaction to autoplay audio due to autoplay policies

## Future Enhancements

- Add swipe gestures for mobile devices
- Implement keyboard navigation (arrow keys)
- Add transition effect options
- Include fullscreen mode
- Add playlist functionality

---

Created as an artistic project combining visual poetry with music.
