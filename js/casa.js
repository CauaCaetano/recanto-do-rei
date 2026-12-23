// A porta abre com a rolagem, e a pessoa passa por ela até o vale.
const s = document.querySelector('.passagem'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (s) {
  const palco = s.querySelector('.umbral'), par = s.querySelector('.parede'), vao = s.querySelector('.vao'), folha = s.querySelector('.folha-p'), um = s.querySelector('.um'), dois = s.querySelector('.dois'), vista = s.querySelector('.vista');
  const faixa = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a))), liso = x => x * x * (3 - 2 * x); let m = null;
  const mede = () => { par.style.transform = 'none'; const p = palco.getBoundingClientRect(), r = vao.getBoundingClientRect(); m = { S: Math.max(p.width / r.width, p.height / r.height) * 1.16, x: p.left + p.width / 2 - (r.left + r.width / 2), y: p.top + p.height / 2 - (r.top + r.height / 2) }; pinta(); };
  function pinta() { if (!m) return; const r = s.getBoundingClientRect(), p = calmo ? .3 : faixa(0, r.height - palco.offsetHeight, -r.top), a = liso(faixa(.02, .46, p)), z = faixa(.34, .84, p) ** 2.1, e = Math.pow(m.S, z), t = liso(faixa(.34, .8, p));
    folha.style.transform = `rotateY(${-14 - 92 * a}deg)`; folha.style.visibility = z > .75 ? 'hidden' : ''; par.style.transform = `translate(${m.x * t}px,${m.y * t}px) scale(${e})`; par.style.visibility = z >= 1 ? 'hidden' : '';
    um.style.opacity = 1 - faixa(.2, .38, p); um.style.visibility = p > .38 ? 'hidden' : ''; dois.style.opacity = faixa(.84, .94, p); vista.style.transform = `scale(${1.18 - .18 * liso(faixa(.3, 1, p))})`; }
  if (calmo) s.style.height = '100lvh'; mede(); addEventListener('resize', mede); addEventListener('scroll', pinta, { passive: true });
}
