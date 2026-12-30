function setLang(l) {
  document.querySelectorAll('[data-es]').forEach(e => { e.dataset.ro ??= e.textContent; e.textContent = e.dataset[l]; });
  document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.documentElement.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
}
document.querySelectorAll('#lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
let saved; try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang(['ro', 'es', 'en'].includes(saved) ? saved : 'ro');

const eq = document.createElement('div');
eq.className = 'eq';
eq.innerHTML = '<b></b>'.repeat(24);
document.querySelector('.hero').append(eq);

const lb = document.querySelector('#lb');
document.querySelectorAll('.gallery-img').forEach(i => i.addEventListener('click', () => { lb.firstChild.src = i.src; lb.showModal(); }));
lb.onclick = () => lb.close();
