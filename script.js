{
  const FONE = '5561994038978';
  const zap = texto => `https://wa.me/${FONE}?text=${encodeURIComponent(texto)}`;
  const $ = id => document.getElementById(id), limite = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // Tratamentos: edite nome, texto e desenho aqui
  const dente = 'M42 14C28 4 10 12 10 32c0 14 6 20 8 34 2 12 3 24 9 24 8 0 5-26 15-26s7 26 15 26c6 0 7-12 9-24 2-14 8-20 8-34C74 12 56 4 42 14Z';
  const tratamentos = [
    ['Implantes', 'Para repor dentes perdidos e voltar a mastigar e sorrir com segurança.',
      '<path d="M42 8C28 0 14 8 14 24c0 10 6 16 12 18h32c6-2 12-8 12-18C70 8 56 0 42 8Z"/><path class="d" d="M34 50h16M31 58l22 5M32 67l20 5M34 76l16 4M37 86l5 5 5-5"/>'],
    ['Estética', 'Cor, forma e harmonia do sorriso, com planejamento pensado para o seu rosto.',
      `<path d="${dente}"/><path class="f" d="M50 20c2 11 5 14 16 16-11 2-14 5-16 16-2-11-5-14-16-16 11-2 14-5 16-16Z"/>`],
    ['Ortodontia', 'Correção do alinhamento dos dentes e da mordida, em crianças e adultos.',
      `<path d="${dente}"/><path class="d" d="M0 38h30M54 38h30"/><rect class="d" x="30" y="27" width="24" height="22" rx="4"/><path class="d" d="M42 27v22"/>`],
    ['Odontopediatria', 'Cuidado desde cedo, com paciência e carinho, para prevenir antes de tratar.',
      `<path d="${dente}"/><path class="d" d="M29 42c5 11 21 11 26 0"/><circle class="f" cx="31" cy="30" r="4"/><circle class="f" cx="53" cy="30" r="4"/>`],
    ['Ortopedia facial', 'Acompanha o crescimento dos ossos da face, com aparelhos como o Hyrax.',
      '<path d="M10 88C6 44 14 8 42 8s36 36 32 80"/><path d="M26 88c-2-30 2-58 16-58s18 28 16 58"/><path class="d" d="M12 56h18M54 56h18M12 72h18M54 72h18"/><rect class="d" x="30" y="50" width="24" height="28" rx="5"/>'],
    ['Saúde da gengiva', 'Avaliação e cuidado da gengivite e da periodontite, que podem avançar sem dor.',
      `<path d="${dente}"/><path class="d" d="M0 58c8-10 14-10 20 0 8 9 14-8 22-8s14 17 22 8c6-10 12-10 20 0"/>`]
  ];
  $('lista').innerHTML = tratamentos.map(([nome, texto, arte]) =>
    `<a href="${zap(`Olá! Vim pelo site e quero saber mais sobre ${nome.toLowerCase()}.`)}" target="_blank" rel="noopener">
      <svg class="arte" viewBox="-2 0 88 96" aria-hidden="true">${arte}</svg><h3>${nome}</h3><p>${texto}</p><svg class="ir" aria-hidden="true"><use href="#seta"/></svg></a>`).join('');

  for (const a of document.querySelectorAll('[data-zap]')) {
    a.href = zap(a.dataset.zap); a.target = '_blank'; a.rel = 'noopener';
  }

  // Sinais marcados montam a mensagem do WhatsApp (o que aparece no balão é o que será enviado)
  const form = $('form'), enviar = $('enviar'), percebi = $('percebi');
  const OLA = 'Olá! Vim pelo site e gostaria de agendar uma avaliação.';
  $('ola').textContent = OLA;
  const escrever = () => {
    const itens = [...form.querySelectorAll(':checked')].map(i => i.value), antes = [...percebi.children].map(l => l.textContent);
    percebi.replaceChildren(...itens.map(t => {
      const li = document.createElement('li');
      li.textContent = t; if (!antes.includes(t)) li.className = 'novo';
      return li;
    }));
    $('vazio').hidden = itens.length > 0;
    $('rotulo').textContent = itens.length ? `Enviar com ${itens.length} ${itens.length > 1 ? 'sinais' : 'sinal'}` : 'Enviar pelo WhatsApp';
    enviar.href = zap(OLA + (itens.length ? `\n\nO que percebi:\n${itens.map(t => `• ${t}`).join('\n')}` : ''));
  };
  enviar.target = '_blank'; enviar.rel = 'noopener';
  form.addEventListener('change', escrever);
  escrever();
  // O botão flutuante sai da frente enquanto a conversa está na tela
  new IntersectionObserver(([i]) => document.body.classList.toggle('na-conversa', i.isIntersecting)).observe(enviar.parentElement);

  // Vídeos da equipe: só carregam e tocam depois do play, um de cada vez, e voltam para a capa no fim
  const retratos = document.querySelector('.retratos');
  const parar = () => {
    retratos.classList.remove('tocando');
    retratos.querySelector('.ativa')?.classList.remove('ativa');
    const v = retratos.querySelector('video');
    if (v) { v.pause(); v.remove(); }
  };
  retratos.addEventListener('click', e => {
    const botao = e.target.closest('.assistir');
    if (!botao) return;
    parar();
    const cartao = botao.parentElement, v = document.createElement('video');
    v.controls = true; v.playsInline = true; v.src = cartao.dataset.video;
    v.setAttribute('aria-label', botao.getAttribute('aria-label').replace('Assistir ao v', 'V'));
    v.onended = () => { parar(); botao.focus({ preventScroll: true }); };
    v.onerror = parar;
    cartao.append(v);
    cartao.parentElement.classList.add('ativa'); retratos.classList.add('tocando');
    v.play().catch(() => {});
    v.focus({ preventScroll: true });
    // No celular, traz o cartão inteiro para a tela
    const c = cartao.parentElement.getBoundingClientRect(), g = retratos.getBoundingClientRect();
    retratos.scrollBy({ left: c.left - g.left - (g.width - c.width) / 2, behavior: anima ? 'smooth' : 'auto' });
  });
  // Pausa se a pessoa rolar para longe
  new IntersectionObserver(([i]) => { if (!i.isIntersecting) retratos.querySelector('video')?.pause(); }).observe(retratos);

  // Menu no celular
  const menu = $('menu'), nav = $('nav');
  const abrir = sim => { nav.classList.toggle('aberto', sim); menu.setAttribute('aria-expanded', sim); menu.textContent = sim ? 'Fechar' : 'Menu'; };
  menu.addEventListener('click', () => abrir(!nav.classList.contains('aberto')));
  nav.addEventListener('click', () => abrir(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

  // Topo: descobre a seção que está atrás dele e troca as cores
  const topo = document.querySelector('header'), partes = [['branco', $('tratamentos')], ['ouro', $('sinais')], ['fim', $('contato')]];
  const corDoTopo = () => {
    const y = topo.offsetTop + topo.offsetHeight / 2;
    const achou = partes.find(([, s]) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
    const cor = achou ? achou[0] : 'escuro';
    if (topo.dataset.cor !== cor) topo.dataset.cor = cor;
  };

  // ---------- Cena ligada à rolagem ----------
  const TOTAL = 120;                      // quadros do vídeo (a versão de celular usa um a cada dois)
  const PARADAS = [0, 44, 65, 88, 117];   // quadros em que o dente está de frente, um por texto
  const AFASTAR = .82;                    // distância da cena no computador: 1 preenche a tela, menor afasta
  const anima = document.documentElement.classList.contains('anima');
  const canvas = $('cena'), ctx = canvas.getContext('2d', { alpha: false });
  const historia = document.querySelector('.historia'), contato = document.querySelector('.contato');
  const passos = [...document.querySelectorAll('.passo')], botoes = [...$('fases').children];
  const emPe = matchMedia('(max-aspect-ratio:1/1)'), toque = matchMedia('(pointer:coarse)').matches;
  const palco = document.querySelector('.palco');
  let quadros = [], L = 0, A = 0, atual = 0, alvo = 0, desenhado = -1, rodando = false, carga = 0;
  let posAntes = -1, sombraAntes = -1, eraCena, rolou = true;

  // Carrega o primeiro quadro, depois alguns espalhados e por fim o resto: a cena responde antes de tudo chegar
  const carregar = async () => {
    const vez = ++carga, pe = emPe.matches, n = pe ? TOTAL / 2 : TOTAL, lista = [];
    quadros.forEach(q => q.close?.());
    quadros = new Array(n); desenhado = -1;
    const pegar = i => new Promise(ok => {
      const img = new Image();
      img.onload = async () => {
        let pronta = img;
        // No celular o quadro já fica descompactado e no tamanho de uso: desenhar durante a rolagem sai quase de graça
        if (pe) try { pronta = await createImageBitmap(img, { resizeWidth: 608, resizeHeight: 576, resizeQuality: 'high' }); } catch { /* segue com a imagem comum */ }
        if (vez === carga) { quadros[i] = pronta; if (i === 0 || Math.abs(i - atual / (TOTAL - 1) * (n - 1)) < 8) { desenhado = -1; rodar(); } }
        else pronta.close?.();
        ok();
      };
      img.onerror = ok;
      img.src = `img/cena/${pe ? 'm' : 'd'}${String(i).padStart(3, '0')}.webp`;
    });
    await pegar(0);
    if (!anima) return;
    for (const passo of [8, 4, 2, 1]) for (let i = 0; i < n; i += passo) if (!lista.includes(i) && i) lista.push(i);
    const fila = async () => { while (lista.length && vez === carga) await pegar(lista.shift()); };
    for (let k = 0; k < 6; k++) fila();
  };

  // Borda fixa em volta do vídeo, feita uma vez com o primeiro quadro (sem faíscas): as faíscas somem antes de chegar nela
  let moldura, medida = '';
  const folha = () => { const c = document.createElement('canvas'); c.width = L; c.height = A; return [c, c.getContext('2d')]; };
  const faixa = (c, x0, y0, x1, y1, cores) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    for (const [p, cor] of cores) g.addColorStop(p, cor);
    c.fillStyle = g; c.fillRect(0, 0, L, A);
  };
  const borda = (img, x, y, W, H) => {
    const chave = [L, A, x, y, W, H].join();
    if (chave === medida) return moldura;
    medida = chave;
    const w = img.naturalWidth, h = img.naturalHeight, [tela, t] = folha(), [furo, f] = folha();
    // Parte de uma cópia minúscula e suavizada do quadro: esticar a imagem original deixaria riscos da compressão
    const mini = document.createElement('canvas'), m = mini.getContext('2d'), mw = 64, mh = 36;
    mini.width = mw; mini.height = mh;
    m.imageSmoothingQuality = t.imageSmoothingQuality = 'high';
    m.drawImage(img, 0, 0, mw, mh);
    t.fillStyle = '#03201f'; t.fillRect(0, 0, L, A);
    t.drawImage(mini, x, y, W, H);
    if (y > 0) t.drawImage(mini, 0, 0, mw, 1, x, 0, W, y + 1);
    if (x > 0) {
      t.drawImage(tela, x + 1, 0, 1, A, 0, 0, x + 1, A);
      t.drawImage(tela, x + W - 2, 0, 1, A, x + W - 1, 0, L - x - W + 1, A);
    }
    if (y > 0) faixa(t, 0, 0, 0, y + H * .12, [[0, '#021a19'], [.35, '#021a19d9'], [1, '#021a1900']]);
    // Abre o miolo com contorno suave, por onde o vídeo aparece
    faixa(f, 0, y, 0, y + H * .15, [[0, y > 0 ? '#0000' : '#000'], [1, '#000']]);
    if (x > 0) {
      f.globalCompositeOperation = 'destination-in';
      const s = W * .1 / L, a = x / L;
      faixa(f, 0, 0, L, 0, [[a, '#0000'], [a + s, '#000'], [1 - a - s, '#000'], [1 - a, '#0000']]);
    }
    t.globalCompositeOperation = 'destination-out'; t.drawImage(furo, 0, 0);
    t.globalCompositeOperation = 'source-over';
    if (x > 0) {
      const fim = x + W * .12, meio = x / fim * .7, escuro = [[0, '#03201f'], [meio, '#03201fd0'], [1, '#03201f00']];
      faixa(t, 0, 0, fim, 0, escuro); faixa(t, L, 0, L - fim, 0, escuro);
    }
    // Grão quase invisível, para os tons escuros não formarem degraus
    const grao = document.createElement('canvas'), n = grao.getContext('2d'), d = n.createImageData(grao.width = 160, grao.height = 160);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() < .5 ? 0 : 255; d.data[i + 3] = Math.random() * 7; }
    n.putImageData(d, 0, 0);
    t.fillStyle = t.createPattern(grao, 'repeat'); t.fillRect(0, 0, L, A);
    return moldura = tela;
  };

  const desenhar = () => {
    const n = quadros.length, i = Math.round(atual / (TOTAL - 1) * (n - 1));
    let img;
    for (let d = 0; d < n && !img; d++) img = quadros[i - d] || quadros[i + d];
    if (!img) return;
    const chave = quadros.indexOf(img);
    if (chave === desenhado) return;
    desenhado = chave;
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    if (emPe.matches) {
      const e = Math.max(L / w, Math.min(L * 1.152 / w, A * .57 / h)), alt = h * e, y = A - alt;
      ctx.fillStyle = '#03201f'; ctx.fillRect(0, 0, L, A);
      ctx.drawImage(img, (L - w * e) / 2, y, w * e, alt);
      const g = ctx.createLinearGradient(0, y - 1, 0, y + alt * .3);
      g.addColorStop(0, '#03201f'); g.addColorStop(1, '#03201f00');
      ctx.fillStyle = g; ctx.fillRect(0, y - 1, L, alt * .3 + 1);
    } else {
      // Mais afastada que a tela cheia: a mão nasce embaixo e as bordas do vídeo se prolongam até sumir no escuro
      const e = Math.min(Math.max(L / w, A / h) * AFASTAR, A * .88 / h), W = Math.round(w * e), H = Math.round(h * e);
      const x = Math.round((L - W) / 2), y = A - H;
      ctx.drawImage(img, x, y, W, H);
      if (quadros[0]) ctx.drawImage(borda(quadros[0], x, y, W, H), 0, 0);
    }
  };

  const medir = () => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement, d = Math.min(devicePixelRatio || 1, toque ? 1.25 : 1.5);
    if (canvas.width === Math.round(w * d) && canvas.height === Math.round(h * d)) return;
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
    L = canvas.width; A = canvas.height; desenhado = -1;
  };

  // O giro desacelera perto de cada parada, para dar tempo de ler
  const suave = toque ? t => t * t * (3 - 2 * t) : t => t * t * t * (t * (t * 6 - 15) + 10);
  const ler = () => {
    // Altura fixa: não muda quando a barra de endereço do celular aparece ou some
    const tela = anima ? palco.offsetHeight : innerHeight, r = historia.getBoundingClientRect(), c = contato.getBoundingClientRect();
    const pos = limite(-r.top / (r.height - tela)) * (PARADAS.length - 1);
    const naAbertura = c.top >= tela;
    const sombra = naAbertura ? limite(1 - pos * 2) : 0;
    if (sombra !== sombraAntes) canvas.parentElement.style.setProperty('--topo', sombraAntes = sombra);
    if (!naAbertura) {
      // No fim da página o dente desce de volta para a mão
      alvo = 44 * (1 - limite((tela - c.top) / Math.min(tela, c.height)));
    } else {
      const s = Math.min(Math.floor(pos), PARADAS.length - 2);
      alvo = PARADAS[s] + (PARADAS[s + 1] - PARADAS[s]) * suave(pos - s);
    }
    const naCena = r.bottom > tela * .5;
    if (naCena !== eraCena) document.body.classList.toggle('na-cena', eraCena = naCena);
    const fica = 1 - limite((tela - r.bottom) / tela / .09);   // ao sair da cena, o texto some antes de chegar ao menu
    if (!anima || pos + fica === posAntes) return;
    posAntes = pos + fica;
    passos.forEach((p, i) => {
      const d = pos - i, o = i ? limite((.5 - Math.abs(d)) / .14) * fica : limite((.26 - d) / .16);   // o título sai antes de o dente subir
      if (!o && !p.classList.contains('ativo')) return;
      p.classList.toggle('ativo', o > 0);
      p.style.opacity = o;
      p.style.transform = `translateY(${-d * 90}px)`;
    });
    botoes.forEach((b, i) => {
      b.classList.toggle('on', Math.abs(pos - i - 1) < .42);
      const chegada = limite((pos - i - .55) * 4);          // a fase surge quando o dente completa a volta
      b.style.setProperty('--v', limite(pos - i));          // o traço enche durante o avanço
      b.style.setProperty('--s', chegada);
      b.style.setProperty('--o', chegada * (1 - .5 * limite((pos - i - 1.4) * 5)));   // as que já passaram ficam suaves
    });
  };

  const rodar = () => { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } };
  const quadro = () => {
    // Lê a rolagem uma única vez por quadro da tela
    if (rolou) { rolou = false; corDoTopo(); if (anima) ler(); }
    const falta = alvo - atual;
    atual = Math.abs(falta) < .2 || Math.abs(falta) > 60 ? alvo : atual + falta * (toque ? .34 : .16);
    desenhar();
    if (atual === alvo) rodando = false; else requestAnimationFrame(quadro);
  };

  botoes.forEach((b, i) => b.addEventListener('click', () =>
    scrollTo({ top: historia.offsetTop + (historia.offsetHeight - palco.offsetHeight) * (i + 1) / (PARADAS.length - 1) })));
  addEventListener('scroll', () => { rolou = true; rodar(); }, { passive: true });
  addEventListener('resize', () => { medir(); ler(); rolou = true; rodar(); });
  emPe.addEventListener('change', carregar);
  medir(); ler(); corDoTopo(); carregar();
}
