// Menú automático: toma todas las secciones con data-nav
const nav = document.getElementById('nav');
document.querySelectorAll('section[data-nav]').forEach(s => {
  const a = document.createElement('a');
  a.href = '#' + s.id; a.textContent = s.dataset.nav; nav.appendChild(a);
});
document.getElementById('year').textContent = new Date().getFullYear();

// Regado de elementos por toda la página: reparte copias de los 4 dibujos de forma pareja
// y esquiva al gato y a los 4 principales. Para más o menos elementos cambia 'skip' (0 a 1).
const layer = document.getElementById('scatter');
const sources = [...document.querySelectorAll('.stage .toy')];
function scatter(){
  layer.innerHTML = '';
  const W = document.body.clientWidth, H = document.body.scrollHeight;
  const small = W < 600, row = small ? 200 : 170, cols = small ? 3 : 6, skip = .45;
  const avoid = [...document.querySelectorAll('.stage .toy,.hero .logo')].map(e => {
    const r = e.getBoundingClientRect();
    return {l:r.left-12, r:r.right+12, t:r.top+scrollY-12, b:r.bottom+scrollY+12};
  });
  let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;
  let k = 0;
  for (let y = 90; y < H - 60; y += row) {
    for (let c = 0; c < cols; c++) {
      if (rnd() < skip) continue;
      const size = (small ? 32 : 38) + rnd() * (small ? 22 : 34);
      const x = (c + rnd() * .6) * (W / cols), yy = y + rnd() * (row - size);
      if (avoid.some(a => x < a.r && x + size > a.l && yy < a.b && yy + size > a.t)) continue;
      const el = sources[k++ % sources.length].cloneNode(true);
      el.setAttribute('class', 'bg');
      el.style.cssText = `left:${x}px;top:${yy}px;width:${size}px;--x:${(rnd()*14-7).toFixed(1)}px;--y:${(rnd()*14-7).toFixed(1)}px;--r:${(rnd()*10+3).toFixed(0)}deg;--t:${(5+rnd()*4).toFixed(1)}s;animation-delay:-${(rnd()*6).toFixed(1)}s`;
      layer.appendChild(el);
    }
  }
}
let lastW = 0, timer;
addEventListener('load', () => { lastW = document.body.clientWidth; scatter(); });
document.fonts && document.fonts.ready.then(scatter);
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(() => { if (document.body.clientWidth !== lastW) { lastW = document.body.clientWidth; scatter(); } }, 200);
});
// El formulario abre tu correo con el mensaje listo (hasta conectar un servicio de envío)
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = encodeURIComponent(f.get('mensaje') + '\n\n' + f.get('nombre') + ' (' + f.get('correo') + ')');
  location.href = 'mailto:hola@catcha.co?subject=' + encodeURIComponent('Contacto desde la web: ' + f.get('nombre')) + '&body=' + body;
});
