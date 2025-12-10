// script.js — Ultra Mítico behaviors

// 1) Año en footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2) Iniciar carousel de Bootstrap con opciones
const heroEl = document.querySelector('#promoCarousel');
if(heroEl) {
  const carousel = new bootstrap.Carousel(heroEl, {
    interval: 3500,
    ride: 'carousel',
    pause: 'hover',
    touch: true
  });
}

// 3) Partículas ligeras con canvas (fondo dinámico)
(function(){
  const canvas = document.getElementById('particles-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  const particles = [];
  const COUNT = Math.max(30, Math.floor((w*h)/90000)); // escala según pantalla

  function rand(min,max){ return Math.random()*(max-min)+min; }

  function Particle(){
    this.x = rand(0,w);
    this.y = rand(0,h);
    this.vx = rand(-0.3,0.3);
    this.vy = rand(-0.15,0.15);
    this.size = rand(0.6,2.4);
    this.alpha = rand(0.05,0.22);
    this.hue = rand(190, 250);
  }
  Particle.prototype.draw = function(){
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = `hsl(${this.hue} 70% 70%)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  };
  function init(){ particles.length=0; for(let i=0;i<COUNT;i++) particles.push(new Particle()); }
  function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; init(); }
  window.addEventListener('resize', resize);
  init();

  function loop(){
    ctx.clearRect(0,0,w,h);
    // ligero gradiente de brillo
    const g = ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0, 'rgba(7,16,25,0.02)');
    g.addColorStop(1, 'rgba(7,16,25,0.06)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h);

    for(let p of particles){
      p.x += p.vx;
      p.y += p.vy;
      if(p.x < -10) p.x = w + 10;
      if(p.x > w + 10) p.x = -10;
      if(p.y < -10) p.y = h + 10;
      if(p.y > h + 10) p.y = -10;
      p.draw();
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

// 4) Tilt 3D ligero en tarjetas (mouse)
(function(){
  const tilts = document.querySelectorAll('.tilt');
  tilts.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rx = (+1)*(dy / rect.height) * 10; // rot X
      const ry = (-1)*(dx / rect.width) * 12;  // rot Y
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .45s cubic-bezier(.2,.8,.2,1)';
      setTimeout(()=> card.style.transition = '', 460);
    });
  });
})();

// 5) Accessibility: keyboard control for carousel (left / right arrows)
document.addEventListener('keydown', (e) => {
  const el = document.querySelector('#promoCarousel');
  if(!el) return;
  if(e.key === 'ArrowLeft') bootstrap.Carousel.getInstance(el)?.prev();
  if(e.key === 'ArrowRight') bootstrap.Carousel.getInstance(el)?.next();
});
