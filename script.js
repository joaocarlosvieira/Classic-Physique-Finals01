document.addEventListener('DOMContentLoaded', () => {

  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'theme-toggle';
  toggleBtn.innerHTML = '☀️';
  toggleBtn.title = 'Alternar modo claro/escuro';
  document.body.appendChild(toggleBtn);

  let darkMode = true;
  toggleBtn.addEventListener('click', () => {
    darkMode = !darkMode;
    document.body.classList.toggle('light-mode', !darkMode);
    toggleBtn.innerHTML = darkMode ? '☀️' : '🌙';
  });

  const animTargets = document.querySelectorAll(
    '.atleta-card, .card-galeria, .card-recorde, .video-box, table, #contato .row'
  );
  animTargets.forEach(el => el.classList.add('scroll-hidden'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animTargets.forEach(el => observer.observe(el));

  const navbar = document.getElementById('navbar-principal');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  const hora = new Date().getHours();
  let saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  const msgDiv = document.createElement('div');
  msgDiv.id = 'saudacao';
  msgDiv.textContent = `${saudacao}, fã de Classic Physique! 💪`;
  document.querySelector('#contato .container').prepend(msgDiv);

  const form = document.querySelector('#contato form');
  if (form) {
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome');
      const email = document.getElementById('email');
      const mensagem = document.getElementById('mensagem');
      let valido = true;

      [nome, email, mensagem].forEach(campo => campo.classList.remove('campo-erro', 'campo-ok'));

      if (nome.value.trim().length < 2) {
        nome.classList.add('campo-erro');
        valido = false;
      } else {
        nome.classList.add('campo-ok');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.classList.add('campo-erro');
        valido = false;
      } else {
        email.classList.add('campo-ok');
      }

      if (mensagem.value.trim().length < 10) {
        mensagem.classList.add('campo-erro');
        valido = false;
      } else {
        mensagem.classList.add('campo-ok');
      }

      const feedbackEl = document.getElementById('form-feedback');
      if (valido) {
        feedbackEl.textContent = '✅ Mensagem enviada com sucesso! Obrigado pelo contato.';
        feedbackEl.className = 'feedback-ok';
        form.reset();
        [nome, email, mensagem].forEach(c => c.classList.remove('campo-ok'));
      } else {
        feedbackEl.textContent = '❌ Por favor, preencha todos os campos corretamente.';
        feedbackEl.className = 'feedback-erro';
      }
    });

    
    const feedbackDiv = document.createElement('div');
    feedbackDiv.id = 'form-feedback';
    form.appendChild(feedbackDiv);
  }


  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.innerHTML = `
    <div id="lightbox-inner">
      <button id="lightbox-close">✕</button>
      <img id="lightbox-img" src="" alt="">
      <p id="lightbox-caption"></p>
    </div>`;
  document.body.appendChild(lightbox);

  document.querySelectorAll('.card-galeria img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      document.getElementById('lightbox-img').src = img.src;
      document.getElementById('lightbox-caption').textContent =
        img.closest('figure').querySelector('figcaption').textContent;
      lightbox.classList.add('ativo');
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.remove('ativo'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('ativo'); });


  const votosSection = document.createElement('section');
  votosSection.id = 'votos';
  votosSection.className = 'py-5';
  votosSection.innerHTML = `
    <div class="container">
      <h2 class="titulo-secao mb-4">Quem é o Melhor?</h2>
      <p class="mb-4" style="color:var(--texto-muted)">Vote no seu favorito e veja o placar em tempo real!</p>
      <div class="row g-4 justify-content-center">
        <div class="col-12 col-md-5">
          <div class="card-voto">
            <div class="voto-nome">Chris Bumstead</div>
            <div class="voto-badge azul">CBUM</div>
            <button class="btn-voto btn-voto-azul" id="voto-cbum">👊 Votar no CBUM</button>
            <div class="voto-contador" id="count-cbum">0 votos</div>
            <div class="voto-barra-wrap"><div class="voto-barra voto-barra-azul" id="barra-cbum" style="width:50%"></div></div>
          </div>
        </div>
        <div class="col-12 col-md-5">
          <div class="card-voto card-voto-verde">
            <div class="voto-nome">Ramon Dino</div>
            <div class="voto-badge verde">ATUAL CAMPEÃO</div>
            <button class="btn-voto btn-voto-verde" id="voto-ramon">👊 Votar no Ramon</button>
            <div class="voto-contador" id="count-ramon">0 votos</div>
            <div class="voto-barra-wrap"><div class="voto-barra voto-barra-verde" id="barra-ramon" style="width:50%"></div></div>
          </div>
        </div>
      </div>
      <p id="voto-msg" class="text-center mt-4" style="color:#90caf9; font-weight:600; min-height:1.5em;"></p>
    </div>`;

  document.getElementById('tabela').after(votosSection);

  let votosCbum = 0, votosRamon = 0;
  function atualizarVotos() {
    const total = votosCbum + votosRamon || 1;
    document.getElementById('count-cbum').textContent = `${votosCbum} voto${votosCbum !== 1 ? 's' : ''}`;
    document.getElementById('count-ramon').textContent = `${votosRamon} voto${votosRamon !== 1 ? 's' : ''}`;
    document.getElementById('barra-cbum').style.width = `${(votosCbum / total * 100).toFixed(1)}%`;
    document.getElementById('barra-ramon').style.width = `${(votosRamon / total * 100).toFixed(1)}%`;
    const msg = document.getElementById('voto-msg');
    if (votosCbum > votosRamon) msg.textContent = `CBUM está na frente com ${(votosCbum/total*100).toFixed(0)}% dos votos! 🏆`;
    else if (votosRamon > votosCbum) msg.textContent = `Ramon Dino está na frente com ${(votosRamon/total*100).toFixed(0)}% dos votos! 🏆`;
    else msg.textContent = 'Empate técnico! Está no fio da navalha! ⚔️';
  }

  document.getElementById('voto-cbum').addEventListener('click', () => { votosCbum++; atualizarVotos(); });
  document.getElementById('voto-ramon').addEventListener('click', () => { votosRamon++; atualizarVotos(); });

  const starsSection = document.createElement('section');
  starsSection.id = 'avaliacao';
  starsSection.className = 'py-5';
  starsSection.innerHTML = `
    <div class="container">
      <h2 class="titulo-secao mb-4">Avalie o Site</h2>
      <div class="stars-wrap">
        ${[1,2,3,4,5].map(n => `<span class="star" data-val="${n}">★</span>`).join('')}
        <span id="star-msg"></span>
      </div>
    </div>`;
  document.getElementById('votos').after(starsSection);

  const stars = document.querySelectorAll('.star');
  const starMsgs = ['Muito ruim 😢','Ruim 😕','Regular 😐','Bom 😊','Excelente! 🤩'];
  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const v = +star.dataset.val;
      stars.forEach(s => s.classList.toggle('star-hover', +s.dataset.val <= v));
    });
    star.addEventListener('mouseout', () => stars.forEach(s => s.classList.remove('star-hover')));
    star.addEventListener('click', () => {
      const v = +star.dataset.val;
      stars.forEach(s => {
        s.classList.toggle('star-ativa', +s.dataset.val <= v);
        s.classList.remove('star-hover');
      });
      document.getElementById('star-msg').textContent = starMsgs[v - 1];
    });
  });


  const curiosidades = [
    '💡 Chris Bumstead tem IgA Nefropatia, doença autoimune que ataca os rins, e mesmo assim venceu 6 Olympias!',
    '💡 Ramon Dino nasceu no Acre e é o primeiro brasileiro a vencer uma categoria masculina no Mr. Olympia.',
    '💡 CBUM encerrou a carreira invicto no Mr. Olympia — saiu pela porta da frente em 2024.',
    '💡 O Classic Physique foi criado em 2016 pela IFBB para resgatar a estética da era dourada do bodybuilding.',
    '💡 Chris Bumstead tem mais de 25 milhões de seguidores no Instagram — um dos atletas mais seguidos do esporte.',
    '💡 Ramon Dino é patrocinado pela Max Titanium, maior marca de suplementos do Brasil.',
    '💡 Bumstead e Ramon Dino nasceram com apenas 7 dias de diferença — ambos em fevereiro de 1995!',
    '💡 O Mr. Olympia é realizado anualmente em Las Vegas desde os anos 1990.',
    '💡 Arnold Schwarzenegger venceu o Mr. Olympia 7 vezes — CBUM está a 1 título de igualar esse recorde geral.',
    '💡 O Classic Physique exige proporção estética: cintura fina, ombros largos e definição muscular equilibrada.',
  ];

  const curiosSection = document.createElement('section');
  curiosSection.id = 'curiosidades';
  curiosSection.className = 'py-5';
  curiosSection.innerHTML = `
    <div class="container text-center">
      <h2 class="titulo-secao mb-4">Curiosidades</h2>
      <div id="curio-box" class="curio-box"></div>
      <button class="btn-curio mt-4" id="btn-curio">🎲 Nova Curiosidade</button>
    </div>`;
  document.getElementById('avaliacao').after(curiosSection);

  let ultimaCurio = -1;
  function mostrarCuriosidade() {
    let idx;
    do { idx = Math.floor(Math.random() * curiosidades.length); } while (idx === ultimaCurio);
    ultimaCurio = idx;
    const box = document.getElementById('curio-box');
    box.style.opacity = '0';
    setTimeout(() => { box.textContent = curiosidades[idx]; box.style.opacity = '1'; }, 200);
  }
  mostrarCuriosidade();
  document.getElementById('btn-curio').addEventListener('click', mostrarCuriosidade);


  const perguntas = [
    {
      p: 'Quantas vezes Chris Bumstead venceu o Mr. Olympia?',
      ops: ['4 vezes', '5 vezes', '6 vezes', '7 vezes'],
      r: 2
    },
    {
      p: 'De qual país é Ramon Dino?',
      ops: ['Argentina', 'Brasil', 'Portugal', 'México'],
      r: 1
    },
    {
      p: 'Em que ano foi criada a categoria Classic Physique?',
      ops: ['2010', '2014', '2016', '2018'],
      r: 2
    },
    {
      p: 'Qual doença Chris Bumstead tem?',
      ops: ['Diabetes Tipo 1', 'IgA Nefropatia', 'Hipertensão Arterial', 'Artrite Reumatoide'],
      r: 1
    },
    {
      p: 'Qual é o peso de competição de Ramon Dino?',
      ops: ['95 kg', '98 kg', '103 kg', '110 kg'],
      r: 2
    },
  ];

  const quizSection = document.createElement('section');
  quizSection.id = 'quiz';
  quizSection.className = 'py-5';
  quizSection.innerHTML = `
    <div class="container">
      <h2 class="titulo-secao mb-4">Quiz — Você conhece o Classic Physique?</h2>
      <div id="quiz-box">
        <div id="quiz-progresso"></div>
        <div id="quiz-pergunta" class="quiz-pergunta"></div>
        <div id="quiz-opcoes" class="quiz-opcoes"></div>
        <div id="quiz-feedback" class="quiz-feedback"></div>
        <button id="quiz-next" class="btn-quiz-next" style="display:none">Próxima →</button>
        <div id="quiz-resultado" style="display:none"></div>
      </div>
    </div>`;
  document.getElementById('curiosidades').after(quizSection);

  let qIdx = 0, qAcertos = 0, qRespondida = false;

  function carregarPergunta() {
    if (qIdx >= perguntas.length) { mostrarResultadoQuiz(); return; }
    const q = perguntas[qIdx];
    qRespondida = false;
    document.getElementById('quiz-progresso').textContent = `Pergunta ${qIdx + 1} de ${perguntas.length}`;
    document.getElementById('quiz-pergunta').textContent = q.p;
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-next').style.display = 'none';
    const ops = document.getElementById('quiz-opcoes');
    ops.innerHTML = '';
    q.ops.forEach((op, i) => {
      const btn = document.createElement('button');
      btn.className = 'btn-opcao';
      btn.textContent = op;
      btn.addEventListener('click', () => {
        if (qRespondida) return;
        qRespondida = true;
        const feedback = document.getElementById('quiz-feedback');
        if (i === q.r) {
          btn.classList.add('opcao-certa');
          feedback.textContent = '✅ Correto!';
          feedback.style.color = '#6ee7b7';
          qAcertos++;
        } else {
          btn.classList.add('opcao-errada');
          ops.querySelectorAll('.btn-opcao')[q.r].classList.add('opcao-certa');
          feedback.textContent = '❌ Incorreto! A resposta certa está destacada.';
          feedback.style.color = '#f87171';
        }
        document.getElementById('quiz-next').style.display = 'inline-block';
      });
      ops.appendChild(btn);
    });
  }

  function mostrarResultadoQuiz() {
    document.getElementById('quiz-pergunta').style.display = 'none';
    document.getElementById('quiz-opcoes').style.display = 'none';
    document.getElementById('quiz-feedback').style.display = 'none';
    document.getElementById('quiz-next').style.display = 'none';
    document.getElementById('quiz-progresso').style.display = 'none';
    const res = document.getElementById('quiz-resultado');
    res.style.display = 'block';
    const pct = Math.round(qAcertos / perguntas.length * 100);
    let emoji = pct === 100 ? '🏆' : pct >= 60 ? '💪' : '📚';
    res.innerHTML = `
      <div class="quiz-resultado-box">
        <div style="font-size:3rem">${emoji}</div>
        <div class="quiz-res-titulo">Você acertou ${qAcertos} de ${perguntas.length}!</div>
        <div class="quiz-res-sub">${pct}% de aproveitamento</div>
        <div class="quiz-res-msg">${pct === 100 ? 'Impressionante! Você é um verdadeiro expert!' : pct >= 60 ? 'Muito bem! Você manja do assunto.' : 'Que tal reler o site? 😄'}</div>
        <button class="btn-quiz-next" id="quiz-reiniciar">🔄 Tentar Novamente</button>
      </div>`;
    document.getElementById('quiz-reiniciar').addEventListener('click', () => {
      qIdx = 0; qAcertos = 0;
      ['quiz-pergunta','quiz-opcoes','quiz-feedback','quiz-progresso'].forEach(id =>
        document.getElementById(id).style.display = '');
      res.style.display = 'none';
      carregarPergunta();
    });
  }

  document.getElementById('quiz-next').addEventListener('click', () => { qIdx++; carregarPergunta(); });
  carregarPergunta();

 
  const sorteioSection = document.createElement('section');
  sorteioSection.id = 'sorteio';
  sorteioSection.className = 'py-5';
  sorteioSection.innerHTML = `
    <div class="container text-center">
      <h2 class="titulo-secao mb-2">Sorteador de Campeão</h2>
      <p style="color:var(--texto-muted)" class="mb-4">Se a decisão fosse aleatória, quem seria o Olympia deste ano?</p>
      <button class="btn-sortear" id="btn-sortear">🎰 Sortear Campeão</button>
      <div id="sorteio-resultado" class="sorteio-resultado mt-4"></div>
    </div>`;
  document.getElementById('quiz').after(sorteioSection);

  const atletas = [
    { nome: 'Chris Bumstead', emoji: '🇨🇦', cor: '#1565c0', frase: 'O GOAT voltou! CBUM é eterno!' },
    { nome: 'Ramon Dino', emoji: '🇧🇷', cor: '#0a7a45', frase: 'Brasil no topo! Ramon Dino venceu!' },
  ];

  document.getElementById('btn-sortear').addEventListener('click', () => {
    const res = document.getElementById('sorteio-resultado');
    res.style.opacity = '0';
    res.textContent = '...';
    let count = 0;
    const intervalo = setInterval(() => {
      const r = atletas[Math.floor(Math.random() * atletas.length)];
      res.textContent = `${r.emoji} ${r.nome}`;
      count++;
      if (count > 15) {
        clearInterval(intervalo);
        const final = atletas[Math.floor(Math.random() * atletas.length)];
        res.innerHTML = `<span style="color:${final.cor}">${final.emoji} ${final.nome} 🏆</span><br><small>${final.frase}</small>`;
        res.style.opacity = '1';
      }
    }, 80);
  });



  const countdown = document.createElement('div');
  countdown.id = 'countdown';
  countdown.innerHTML = `
    <div class="container text-center py-4">
      <div class="countdown-titulo">⏳ Próximo Mr. Olympia 2026</div>
      <div class="countdown-wrap">
        <div class="cd-box"><span id="cd-dias">--</span><small>Dias</small></div>
        <div class="cd-sep">:</div>
        <div class="cd-box"><span id="cd-horas">--</span><small>Horas</small></div>
        <div class="cd-sep">:</div>
        <div class="cd-box"><span id="cd-min">--</span><small>Min</small></div>
        <div class="cd-sep">:</div>
        <div class="cd-box"><span id="cd-seg">--</span><small>Seg</small></div>
      </div>
    </div>`;
  document.querySelector('footer').before(countdown);

  
  const olympia2026 = new Date('2026-10-09T09:00:00');
  function atualizarCountdown() {
    const diff = olympia2026 - new Date();
    if (diff <= 0) { document.getElementById('countdown').innerHTML = '<p class="text-center py-4" style="color:#90caf9">O Olympia está acontecendo AGORA! 🏆</p>'; return; }
    const dias = Math.floor(diff / 86400000);
    const horas = Math.floor((diff % 86400000) / 3600000);
    const min = Math.floor((diff % 3600000) / 60000);
    const seg = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-dias').textContent = String(dias).padStart(2,'0');
    document.getElementById('cd-horas').textContent = String(horas).padStart(2,'0');
    document.getElementById('cd-min').textContent = String(min).padStart(2,'0');
    document.getElementById('cd-seg').textContent = String(seg).padStart(2,'0');
  }
  atualizarCountdown();
  setInterval(atualizarCountdown, 1000);



  const tabelaSection = document.getElementById('tabela');
  const buscaDiv = document.createElement('div');
  buscaDiv.className = 'mb-3';
  buscaDiv.innerHTML = `<input type="text" id="busca-tabela" class="form-control" placeholder="🔍 Buscar na tabela..." style="max-width:320px">`;
  tabelaSection.querySelector('.table-responsive').before(buscaDiv);

  document.getElementById('busca-tabela').addEventListener('input', function () {
    const termo = this.value.toLowerCase();
    document.querySelectorAll('#tabela tbody tr').forEach(tr => {
      tr.style.display = tr.textContent.toLowerCase().includes(termo) ? '' : 'none';
    });
  });


 
  document.querySelectorAll('#tabela tbody tr').forEach(tr => {
    tr.style.cursor = 'pointer';
    tr.addEventListener('click', () => {
      document.querySelectorAll('#tabela tbody tr').forEach(r => r.classList.remove('linha-selecionada'));
      tr.classList.add('linha-selecionada');
    });
  });


  
  document.querySelectorAll('.card-recorde').forEach(card => {
    const itens = card.querySelectorAll('li');
    if (itens.length <= 3) return;
    itens.forEach((li, i) => { if (i >= 3) li.classList.add('recorde-oculto'); });
    const btnVer = document.createElement('button');
    btnVer.className = 'btn-ver-mais';
    btnVer.textContent = '+ Ver mais';
    let aberto = false;
    btnVer.addEventListener('click', () => {
      aberto = !aberto;
      card.querySelectorAll('.recorde-oculto').forEach(li => li.style.display = aberto ? 'list-item' : 'none');
      btnVer.textContent = aberto ? '− Ver menos' : '+ Ver mais';
    });
    card.querySelectorAll('.recorde-oculto').forEach(li => li.style.display = 'none');
    card.appendChild(btnVer);
  });



  const frases = [
    '"O que te faz diferente te torna especial." — Chris Bumstead',
    '"Cada repetição é um passo mais perto do sonho." — Ramon Dino',
    '"A dor de hoje é a vitória de amanhã."',
    '"Discipline is doing it even when you don\'t feel like it." — CBUM',
    '"Acredite no processo, confie na jornada."',
  ];

  const fraseDiv = document.createElement('div');
  fraseDiv.id = 'frase-motivacional';
  fraseDiv.innerHTML = `<div class="container text-center py-4"><blockquote id="frase-texto"></blockquote></div>`;
  document.getElementById('sobre').before(fraseDiv);

  let fraseIdx = 0;
  function trocarFrase() {
    const el = document.getElementById('frase-texto');
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = frases[fraseIdx % frases.length];
      el.style.opacity = '1';
      fraseIdx++;
    }, 400);
  }
  trocarFrase();
  setInterval(trocarFrase, 5000);


  let sequencia = '';
  const senhaSecreta = 'cbum';
  document.addEventListener('keydown', (e) => {
    sequencia += e.key.toLowerCase();
    if (sequencia.length > senhaSecreta.length) sequencia = sequencia.slice(-senhaSecreta.length);
    if (sequencia === senhaSecreta) {
      mostrarEasterEgg();
      sequencia = '';
    }
  });

  function mostrarEasterEgg() {
    const egg = document.createElement('div');
    egg.id = 'easter-egg';
    egg.innerHTML = `
      <div id="easter-inner">
        <div style="font-size:4rem">🏆</div>
        <h3>EASTER EGG ENCONTRADO!</h3>
        <p>Você digitou o código secreto <strong>CBUM</strong>!</p>
        <p>"A lenda foi descoberta. CBUM é eterno!" 💪</p>
        <button onclick="document.getElementById('easter-egg').remove()">Fechar</button>
      </div>`;
    document.body.appendChild(egg);
    setTimeout(() => egg.remove(), 6000);
  }


  const fotosCbum = [
    './img/Chris Bumstead CBUM.jpg',
    './img/download (6).jpg',
    './img/d90839ca-79e9-4858-8535-206962d7470a.jpg',
  ];
  const fotosRamon = [
    './img/Ramon dino Braço 💀.jpg',
    './img/Ramon Dino bodybuilding_.jpg',
  ];

  function configurarTrocaFoto(imgEl, fotos) {
    let idx = 0;
    const wrap = imgEl.closest('.atleta-img-wrap');
    const hint = document.createElement('div');
    hint.className = 'troca-hint';
    hint.textContent = '🖼 Clique para trocar foto';
    wrap.appendChild(hint);

    imgEl.style.cursor = 'pointer';
    imgEl.addEventListener('click', () => {
      idx = (idx + 1) % fotos.length;
      imgEl.style.opacity = '0';
      setTimeout(() => { imgEl.src = fotos[idx]; imgEl.style.opacity = '1'; }, 200);
    });
    
    imgEl.addEventListener('click', () => hint.remove(), { once: true });
  }

  const imgsCbum  = document.querySelectorAll('.atleta-card:not(.atleta-card-verde) .atleta-img');
  const imgsRamon = document.querySelectorAll('.atleta-card-verde .atleta-img');
  if (imgsCbum[0])  configurarTrocaFoto(imgsCbum[0],  fotosCbum);
  if (imgsRamon[0]) configurarTrocaFoto(imgsRamon[0], fotosRamon);


  const cronoSection = document.createElement('section');
  cronoSection.id = 'cronometro';
  cronoSection.className = 'py-5';
  cronoSection.innerHTML = `
    <div class="container text-center">
      <h2 class="titulo-secao mb-2">Cronômetro de Treino</h2>
      <p style="color:var(--texto-muted)" class="mb-4">Cronometre seu treino como um campeão! 💪</p>
      <div class="crono-display" id="crono-display">00:00:00</div>
      <div class="crono-btns mt-4">
        <button class="btn-crono btn-crono-start" id="crono-start">▶ Iniciar</button>
        <button class="btn-crono btn-crono-pause" id="crono-pause" disabled>⏸ Pausar</button>
        <button class="btn-crono btn-crono-reset" id="crono-reset">↺ Zerar</button>
      </div>
      <div id="crono-laps" class="crono-laps mt-4"></div>
      <button class="btn-curio mt-2" id="crono-lap" style="display:none">🏁 Marcar Volta</button>
    </div>`;
  document.getElementById('sorteio').after(cronoSection);

  let cronoSeg = 0, cronoRodando = false, cronoInterval;
  let voltas = [];

  function formatarTempo(s) {
    const h = String(Math.floor(s / 3600)).padStart(2,'0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2,'0');
    const ss = String(s % 60).padStart(2,'0');
    return `${h}:${m}:${ss}`;
  }

  document.getElementById('crono-start').addEventListener('click', () => {
    cronoRodando = true;
    cronoInterval = setInterval(() => {
      cronoSeg++;
      document.getElementById('crono-display').textContent = formatarTempo(cronoSeg);
    }, 1000);
    document.getElementById('crono-start').disabled = true;
    document.getElementById('crono-pause').disabled = false;
    document.getElementById('crono-lap').style.display = 'inline-block';
  });

  document.getElementById('crono-pause').addEventListener('click', () => {
    clearInterval(cronoInterval);
    cronoRodando = false;
    document.getElementById('crono-start').disabled = false;
    document.getElementById('crono-start').textContent = '▶ Continuar';
    document.getElementById('crono-pause').disabled = true;
  });

  document.getElementById('crono-reset').addEventListener('click', () => {
    clearInterval(cronoInterval);
    cronoSeg = 0; voltas = [];
    document.getElementById('crono-display').textContent = '00:00:00';
    document.getElementById('crono-start').disabled = false;
    document.getElementById('crono-start').textContent = '▶ Iniciar';
    document.getElementById('crono-pause').disabled = true;
    document.getElementById('crono-lap').style.display = 'none';
    document.getElementById('crono-laps').innerHTML = '';
  });

  document.getElementById('crono-lap').addEventListener('click', () => {
    voltas.push(formatarTempo(cronoSeg));
    const lapsEl = document.getElementById('crono-laps');
    lapsEl.innerHTML = voltas.map((v, i) =>
      `<div class="crono-volta">Volta ${i + 1}: <strong>${v}</strong></div>`).join('');
  });


  const statValues = document.querySelectorAll('.stat-v');
  statValues.forEach(el => {
    const texto = el.textContent.trim();
    const num = parseFloat(texto.replace(',', '.'));
    if (isNaN(num)) return;

    el.dataset.alvo = num;
    el.dataset.original = texto;
    el.textContent = '0';

    const statObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        statObs.unobserve(el);
        const alvo = parseFloat(el.dataset.alvo);
        const original = el.dataset.original;
        const temDecimal = original.includes(',');
        const duracao = 1200;
        const passos = 40;
        const intervalo = duracao / passos;
        let atual = 0;
        const timer = setInterval(() => {
          atual += alvo / passos;
          if (atual >= alvo) {
            el.textContent = original;
            clearInterval(timer);
          } else {
            el.textContent = temDecimal
              ? atual.toFixed(2).replace('.', ',')
              : Math.floor(atual) + (original.replace(/[\d,\.]/g, '') || '');
          }
        }, intervalo);
      });
    }, { threshold: 0.5 });

    statObs.observe(el);
  });

 
  const rankingSection = document.createElement('section');
  rankingSection.id = 'ranking';
  rankingSection.className = 'py-5';
  rankingSection.innerHTML = `
    <div class="container">
      <h2 class="titulo-secao mb-2">Ranking de Títulos</h2>
      <p style="color:var(--texto-muted)" class="mb-4">Clique nas colunas para ordenar o ranking! 🏆</p>
      <div class="table-responsive">
        <table class="table table-dark table-striped table-hover table-bordered align-middle" id="ranking-table">
          <thead>
            <tr>
              <th class="rank-col" data-col="pos">#</th>
              <th class="rank-col" data-col="atleta">Atleta</th>
              <th class="rank-col" data-col="olympia">Mr. Olympia 🏆</th>
              <th class="rank-col" data-col="arnold">Arnold Classic 🥇</th>
              <th class="rank-col" data-col="total">Total Títulos</th>
            </tr>
          </thead>
          <tbody id="ranking-body"></tbody>
        </table>
      </div>
    </div>`;
  document.getElementById('tabela').after(rankingSection);

  const rankingDados = [
    { pos: 1, atleta: '🇨🇦 Chris Bumstead', olympia: 6, arnold: 0, total: 8 },
    { pos: 2, atleta: '🇧🇷 Ramon Dino',     olympia: 1, arnold: 1, total: 4 },
    { pos: 3, atleta: '🇺🇸 Breon Ansley',   olympia: 2, arnold: 0, total: 3 },
    { pos: 4, atleta: '🇺🇸 Terrence Ruffin', olympia: 0, arnold: 2, total: 2 },
    { pos: 5, atleta: '🇺🇸 Alex Cambronero', olympia: 0, arnold: 1, total: 1 },
  ];

  let rankOrdem = {};

  function renderRanking(dados) {
    document.getElementById('ranking-body').innerHTML = dados.map((r, i) => `
      <tr>
        <td><strong>${i + 1}º</strong></td>
        <td>${r.atleta}</td>
        <td>${r.olympia}</td>
        <td>${r.arnold}</td>
        <td><strong>${r.total}</strong></td>
      </tr>`).join('');
  }

  renderRanking(rankingDados);

  document.querySelectorAll('.rank-col').forEach(th => {
    th.style.cursor = 'pointer';
    th.title = 'Clique para ordenar';
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (col === 'pos' || col === 'atleta') return;
      rankOrdem[col] = !rankOrdem[col];
      const sorted = [...rankingDados].sort((a, b) =>
        rankOrdem[col] ? a[col] - b[col] : b[col] - a[col]);
      renderRanking(sorted);
      document.querySelectorAll('.rank-col').forEach(t => t.textContent = t.textContent.replace(/ ↑| ↓/g, ''));
      th.textContent += rankOrdem[col] ? ' ↑' : ' ↓';
    });
  });


  const visitorBar = document.createElement('div');
  visitorBar.id = 'visitor-bar';
  visitorBar.innerHTML = `
    <span id="visitor-icon">👥</span>
    <span id="visitor-text">Carregando...</span>`;
  document.querySelector('#navbar-principal .container').appendChild(visitorBar);

  let visitantes = Math.floor(Math.random() * 3000) + 8500;
  document.getElementById('visitor-text').textContent = `${visitantes.toLocaleString('pt-BR')} visitantes`;

  setInterval(() => {
    visitantes += Math.floor(Math.random() * 3) + 1;
    document.getElementById('visitor-text').textContent = `${visitantes.toLocaleString('pt-BR')} visitantes`;
  }, 4000);

});