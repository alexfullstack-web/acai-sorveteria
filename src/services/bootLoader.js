import { asset } from '../utils/format.js';

/**
 * Controla a tela de carregamento definida no index.html.
 * O progresso reflete o carregamento REAL (JS → fontes → imagem do hero).
 * Não há atraso artificial: assim que tudo carrega, o loading sai.
 * Um teto de segurança (4s) evita prender o usuário em rede lenta.
 */
const el = () => document.getElementById('boot');
const bar = () => document.getElementById('boot-progress');

export const bootLoader = {
  progress(p) {
    const b = bar();
    if (b) b.style.width = `${Math.min(100, p)}%`;
  },
  finish() {
    const node = el();
    if (!node || node.dataset.finished) return;
    node.dataset.finished = '1';
    this.progress(100);
    requestAnimationFrame(() => node.classList.add('done'));
    setTimeout(() => node.remove(), 700);
  },
  waitForAssets(images = []) {
    let done = 0;
    const total = images.length + 1;
    const step = () => {
      done += 1;
      this.progress(45 + (done / total) * 55);
      if (done >= total) this.finish();
    };
    (document.fonts?.ready ?? Promise.resolve()).then(step, step);
    images.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = step;
      img.src = asset(src);
    });
    setTimeout(() => this.finish(), 4000);
  },
};
