// Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    let filter = btn.dataset.filter;

    items.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.style.display = '';
        item.classList.add('animated');
      } else {
        item.style.display = 'none';
        item.classList.remove('animated');
      }
    });
  });
});

// Video Modal (Lightbox)
const thumbs = document.querySelectorAll('.video-thumb');
const modal = document.getElementById('modal');
const modalVideo = document.getElementById('modalVideo');
const closeBtn = document.getElementById('closeBtn');

thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    modal.classList.add('active');
    modalVideo.src = thumb.getAttribute('data-video');
    modalVideo.play();
  });
});

closeBtn.onclick = function() {
  modal.classList.remove('active');
  modalVideo.pause();
  modalVideo.src = '';
}
// Click outside video closes modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeBtn.onclick();
  }
});
// Optional: Close on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBtn.onclick();
  }
});