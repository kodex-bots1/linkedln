  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  document.querySelectorAll('.post-action').forEach(btn => {
    if (btn.textContent.trim().startsWith('Like')) {
      btn.addEventListener('click', function() {
        this.classList.toggle('liked');
        const svg = this.querySelector('svg');
        if (this.classList.contains('liked')) {
          svg.setAttribute('fill', '#0a66c2');
          svg.setAttribute('stroke', '#0a66c2');
        } else {
          svg.setAttribute('fill', 'none');
          svg.setAttribute('stroke', 'currentColor');
        }
      });
    }
  });

  document.querySelector('.compose-input').addEventListener('click', function() {
    this.style.borderColor = '#0a66c2';
    this.style.color = '#191919';
  });