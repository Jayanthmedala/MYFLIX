// Get modal elements
const modal = document.getElementById('video-modal');
const videoFrame = document.getElementById('video-frame');
const closeBtn = document.querySelector('.close-btn');

// Open modal on poster click
document.querySelectorAll('.poster').forEach(poster => {
  poster.addEventListener('click', () => {
    const videoUrl = poster.getAttribute('data-video');
    if (videoUrl) {
      videoFrame.src = videoUrl + "?autoplay=1";
      modal.classList.remove('hidden');
    }
  });
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
  videoFrame.src = ""; // stop the video
});
