const slider = document.querySelector('.slider');
const audio = document.getElementById('backgroundAudio');
const audioToggle = document.getElementById('audioToggle');
let audioWasMuted = false;

function activate(e) {
  const items = document.querySelectorAll('.item');
  
  // Check if it's a slider button click
  if (e.target.matches('.next') || e.target.matches('.prev')) {
    // Store muted state
    audioWasMuted = audio.paused;
    
    // Unmute audio while sliding
    if (audioWasMuted) {
      audio.play().catch(function(error) {
        console.log('Audio play error:', error);
      });
      audioToggle.classList.remove('muted');
      audioToggle.innerHTML = '<ion-icon name="volume-high-outline"></ion-icon>';
    }
    
    // Slide animation
    e.target.matches('.next') && slider.append(items[0])
    e.target.matches('.prev') && slider.prepend(items[items.length-1]);
    
    // Audio stays unmuted after slide transition - no need to restore muted state
  }
}

// Audio toggle functionality
audioToggle.addEventListener('click', function() {
  if (audio.paused) {
    audio.play();
    audioToggle.classList.remove('muted');
    audioToggle.innerHTML = '<ion-icon name="volume-high-outline"></ion-icon>';
  } else {
    audio.pause();
    audioToggle.classList.add('muted');
    audioToggle.innerHTML = '<ion-icon name="volume-mute-outline"></ion-icon>';
  }
});

// Auto-play audio on page load
window.addEventListener('load', function() {
  audio.play().catch(function(error) {
    console.log('Audio autoplay prevented:', error);
  });
});

// Click anywhere to start audio if needed (browser autoplay policy)
document.addEventListener('click', function() {
  if (audio.paused) {
    audio.play().catch(function(error) {
      console.log('Audio play error:', error);
    });
  }
}, { once: true });

document.addEventListener('click', activate, false);