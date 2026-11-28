"use strict";

/* ATENÇÃO: troque pelo nome exato do seu MP3 (na mesma pasta do index.html). */
const AUDIO_FILE = "musica.mp3";
const DWELL = 13000; /* tempo de cada slide no modo automático (ms) */

const CH = ["Origens e conquistas", "A construção da família", "Novos caminhos em Fortaleza", "Novas gerações e conquistas", "O presente e o legado", "Sonhos que se tornam realidade", "Os Irmãos"];

/* [arquivo, capítulo, título, legenda, texto, nota]  — ordem definida pelo autor */
const S = [
    ["21.jpeg",0,"A conquista da Medicina","A formatura do meu pai em Medicina.","Anos de dedicação e estudo chegavam a uma conquista que nunca foi só dele: era também da família e de suas raízes paraenses."],

    ["04.jpeg",0,"Um orgulho para o Jurunas","Meu avô coloca o anel de formatura no dedo do meu pai.","Graduação em Medicina pela UFPA. O gesto une duas gerações: o filho que realiza e o pai que participa simbolicamente de uma das maiores conquistas. Um orgulho para a família, para Belém e para o Jurunas, onde ele cresceu e construiu parte de sua identidade."],

    ["002.jpeg",0,"Laços que vêm de Belém","Meu pai, ao lado de seus irmãos em Belém.","Uma lembrança importante de suas raízes e dos laços familiares que fizeram parte de sua formação. Pessoas, histórias e afetos que acompanham sua trajetória desde os primeiros anos."],

    ["02.jpeg",0,"Belém, amizades e Paysandu","Com amigos em Belém, provavelmente depois de uma partida do nosso Paysandu.","Antes de nos mudarmos para Fortaleza, Belém era o seu chão: as amizades, o time querido e a cidade onde ele construiu boa parte de sua história."],

    ["B01.jpeg",1,"Os primeiros anos da Bia","Meu pai e Bia, em um registro de sua infância.","Uma fase especial da vida em família, marcada pela presença paterna e pelas primeiras lembranças compartilhadas entre pai e filha."],

    ["B02.jpeg",1,"Pai e filha","Meu pai ao lado de Bia, durante sua infância.","Os momentos registrados ao longo dos anos revelam a construção de um vínculo que permanece. São lembranças de uma época em que cada experiência contribuía para a história dos dois."],

    ["B03.jpeg",1,"Memórias de uma infância","Meu pai e Bia, em mais um momento dessa fase.","Fotografias como esta preservam pequenos capítulos de uma história maior: a relação entre pai e filha e as lembranças que continuam fazendo parte da família."],

    ["06.jpeg",1,"Antes da minha chegada","Bia, ainda criança, com meus pais em Benevides, antes do meu nascimento.","Uma lembrança de uma fase em que a família começava a construir as memórias que, mais tarde, seriam compartilhadas por todos nós."],

    ["03.jpeg",1,"Quando tudo começou para mim","Meu pai me segurando, ainda bebê.","Ali começava uma nova etapa da vida dele: a de ser pai de mais um filho. Um registro muito especial da relação entre pai e filho."],

    ["08.jpeg",1,"Nossa viagem ao Chile","Com meu pai e minha irmã Bia. Eu tinha cerca de cinco anos.","Uma das experiências que vivemos juntos e das lembranças que construímos durante nossa infância."],

    ["23.jpeg",1,"Conhecendo novos lugares","Uma de nossas grandes viagens pelo Brasil.","Viajar também fez parte da história da nossa família, e cada viagem nos deixou experiências e memórias compartilhadas."],

    ["01.jpeg",1,"Uma lembrança da minha infância","Eu e meu pai, com cerca de oito anos (não tenho certeza da idade exata).","Um registro da nossa convivência e da presença dele ao longo do meu crescimento."],

    ["24.jpeg",1,"Os dias em Benevides","Eu, meu pai, minha irmã e Zé Tavares, no sítio em Benevides.","A simplicidade de uma época importante. Zé Tavares é um amigo extremamente importante para todos nós e para nossa história em Benevides, dessas amizades que se tornam parte da família."],

    ["05.jpeg",1,"Nossa família em um ensaio","Meu pai, minha mãe e eu, em um ensaio fotográfico em Benevides.","Feito depois da nossa passagem por Belém e antes da mudança definitiva para Fortaleza. A imagem guarda uma família em transição, registrando uma época importante de nossas vidas."],

    ["10.jpeg",2,"Seu Chico do Caranguejo","A festa de Seu Chico, amigo do meu pai.","Uma das primeiras amizades que ele fez quando chegamos a Fortaleza. Em outra cidade, amigos assim importam muito na construção de uma nova vida."],

    ["003.jpeg",2,"Uma lembrança em Fortaleza","Meu pai em Fortaleza.","Mais um registro de sua trajetória na capital cearense, cidade que passou a fazer parte de sua história e onde construiu novas amizades, experiências e lembranças."],

    ["18.jpeg",2,"Momentos de descontração","Meu pai, minha mãe e amigos na lancha de Seu Chico.","Convivência, amizade e lazer, parte da nossa vida em Fortaleza."],

    ["17.jpeg",3,"Novos capítulos da família","Em uma comemoração na casa da minha namorada, Gaby.","Uma nova fase da minha vida. A história que meu pai construiu continua também nas experiências e relações que seus filhos desenvolvem."],

    ["14.jpeg",3,"A conquista da Bia","A tão esperada formatura da Bia em Psicologia.","Ela começou a trajetória acadêmica em Brasília, onde foi morar com nossa tia Kattia Amim para estudar. Voltou a morar conosco em Fortaleza e concluiu a graduação. Perseverança, dedicação e um objetivo importante realizado para a nossa família."],

    ["26.jpeg",3,"Uma conquista de todos nós","Os quatro, comemorando a formatura da Bia.","Conquistas individuais também se tornam conquistas da família. Um momento de orgulho e celebração para todos nós."],

    ["15.jpeg",3,"Uma família que cresceu","Os quatro votando nas eleições deste ano. Eu já tinha 16 anos.","Uma família que passou por diferentes fases e que hoje compartilha também momentos de participação e responsabilidade."],

    ["19.jpeg",3,"Encontros e admirações","Meu pai ao lado de um artista de quem ele gostava.","Um registro de seus interesses, de suas admirações e das experiências que viveu."],

    ["001.jpeg",4,"Uma comemoração em família","Nossa família reunida no apartamento da Beira-Mar, em Fortaleza, durante uma comemoração.","Entre tantas etapas da nossa história, existem momentos simples que merecem ser guardados. A família reunida, compartilhando uma ocasião especial e celebrando a alegria de estarmos juntos."],

    ["22.jpeg",4,"Nossa família hoje","Os quatro, em nosso apartamento na Beira-Mar de Fortaleza, durante um café da manhã.","Depois de tantas mudanças, viagens, amizades e conquistas, chegamos a este momento: nossa família reunida, compartilhando mais uma lembrança."],

    ["13.jpeg",4,"Acompanhando meus sonhos","No aeroporto, a caminho de uma competição de foguetes no Rio de Janeiro.","Já em nossa vida em Fortaleza, meus pais estavam ali: o apoio da família nas experiências e conquistas que fazem parte da minha própria trajetória."],

    ["25.jpeg",5,"Um sonho realizado","A comemoração do lançamento do livro com o poema do meu pai em homenagem a Belchior.","Uma trajetória não é feita só de conquistas profissionais, mas também de desejos pessoais, cultura e expressão artística."],

    ["12.jpeg",5,"A celebração de uma conquista","Mais um momento do lançamento do livro.","Compartilhar uma realização pessoal com amigos e pessoas queridas faz parte dela."],

    ["09.jpeg",5,"Uma homenagem a Belchior","Meu pai realiza um desejo antigo: publicar um poema em um livro em homenagem a Belchior.","Um de seus maiores ídolos musicais desde a infância no Jurunas. Origens, referências culturais e um sonho que vinha de longe. Mesmo depois de tantas conquistas, os sonhos pessoais continuam tendo um lugar especial na vida de alguém."],

    ["201.jpeg",6,"Entre irmãos","Meu pai ao lado de seus dois irmãos, Zé Orlando e Luiz Amado.","A fraternidade é um dos vínculos que atravessam toda uma vida. Nesta fotografia, meu pai está ao lado de seus dois irmãos, compartilhando um registro de uma história construída em conjunto, marcada por origens, convivência e laços que permanecem."],

    ["202.jpeg",6,"A lembrança de Lheca","Meu pai ao lado de sua irmã Lheca.","Uma homenagem a Lheca, cuja memória deixou um legado imenso para nossa família e para a saúde pública. Em Belém, tornou-se uma referência nas campanhas de vacinação, contribuindo para a proteção e o cuidado de tantas pessoas. Sua história permanece viva na memória de todos que foram tocados por seu trabalho e sua presença."],

    ["203.jpeg",6,"A força dos laços entre irmãos","Meu pai reunido com seus irmãos.","Um registro da união entre irmãos, pessoas que compartilham origens, lembranças e capítulos importantes de uma mesma história. Laços que vão além do tempo e que continuam fazendo parte da identidade de uma família."],

    ["204.jpeg",6,"Uma família, muitas histórias","Um encontro com muitos integrantes da família reunidos.","Uma fotografia que representa muito mais do que um encontro: reúne gerações, histórias e diferentes caminhos ligados por uma mesma origem. Cada pessoa presente carrega uma parte dessa trajetória coletiva, construída ao longo dos anos por afeto, convivência e pertencimento."]
];

const N = S.length;

const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
const P = f => encodeURI(f); /* mantém o nome original, inclusive acento e espaço */

/* ---------- montagem ---------- */
const deck = $("#deck"), slides = [], segs = [];
S.forEach(([f, c, t, cap, tx, note], i) => {
  const sl = el("section", "slide"); sl.dataset.o = "p";
  const ph = el("div", "ph"), isV = f.endsWith(".mp4"); let m;
  if (isV) {
    m = document.createElement("video"); m.controls = true; m.playsInline = true; m.preload = "none"; m.setAttribute("aria-label", t);
    m.addEventListener("loadedmetadata", () => { sl.dataset.o = m.videoWidth >= m.videoHeight * 1.15 ? "l" : "p"; });
  } else {
    m = new Image(); m.alt = t + ". " + cap; m.decoding = "async";
    m.addEventListener("load", () => { m.classList.add("ld"); sl.dataset.o = m.naturalWidth >= m.naturalHeight * 1.15 ? "l" : "p"; });
  }
  m.dataset.src = P(f); ph.appendChild(m); sl.appendChild(ph);
  sl.appendChild(el("div", "tx", `<p class="k">${CH[c]}</p><h2>${t}</h2><p class="cap">${cap}</p><p>${tx}</p>${note ? `<small>${note}</small>` : ""}`));
  deck.appendChild(sl); slides.push(sl);
  const g = el("i", (i === 0 || S[i - 1][1] !== c) ? "c0" : ""); g.title = t; g.addEventListener("click", () => go(i)); $("#seg").appendChild(g); segs.push(g);
});
const vids = [...document.querySelectorAll("video")];
const load = i => { for (let k = i - 1; k <= i + 3; k++) { const m = slides[k] && slides[k].querySelector("img,video"); if (m && !m.src) { m.src = m.dataset.src; } } };

/* ---------- música com ducking ---------- */
const music = new Audio(); music.loop = true; music.preload = "auto"; music.src = P(AUDIO_FILE); music.volume = 0;
let userVol = .6, duck = 1, gain = 0, fadeT = null, musicOn = true;
function fadeTo(v) { clearInterval(fadeT); fadeT = setInterval(() => { gain += (v - gain) * .12; if (Math.abs(v - gain) < .004) { gain = v; clearInterval(fadeT); } music.volume = Math.min(1, Math.max(0, gain)); }, 50); }
const applyVol = () => fadeTo(musicOn ? userVol * duck : 0);
$("#vol").addEventListener("input", e => { userVol = +e.target.value; applyVol(); });
$("#play").addEventListener("click", () => { musicOn = !musicOn; $("#play").classList.toggle("off", !musicOn); if (musicOn) music.play().catch(() => {}); applyVol(); });
music.addEventListener("error", () => { $("#play").style.display = "none"; $("#vol").style.display = "none"; });
vids.forEach(v => {
  v.addEventListener("play", () => { vids.forEach(o => o !== v && o.pause()); duck = .06; applyVol(); });
  const back = () => { if (vids.every(o => o.paused)) { duck = 1; applyVol(); } };
  v.addEventListener("pause", back);
  v.addEventListener("ended", () => { back(); if (auto && slides[cur] === v.closest(".slide")) timer = setTimeout(next, 1800); });
});

/* ---------- navegação ---------- */
let cur = -1, auto = true, timer = null, token = 0;
function go(i) {
  i = Math.max(0, Math.min(N, i)); if (i === cur) return;
  clearTimeout(timer); const my = ++token, prev = cur; cur = i;
  vids.forEach(v => v.pause());
  const newCh = i < N && (prev < 0 || prev >= N || S[prev][1] !== S[i][1]);
  $("#finale").classList.toggle("on", i === N);
  $("#where").textContent = i < N ? CH[S[i][1]] : "";
  $("#count").textContent = i < N ? (i + 1) + " / " + N : "";
  segs.forEach((g, k) => { g.classList.toggle("d", k < i); g.classList.toggle("cur", k === i); });
  slides.forEach(s => s.classList.remove("on"));
  const show = () => {
    if (my !== token) return;
    $("#chap").classList.remove("show");
    if (i >= N) return;
    slides[i].classList.add("on"); load(i);
    const v = slides[i].querySelector("video");
    if (v) setTimeout(() => { if (my === token) v.play().catch(() => {}); }, 1200);
    else schedule();
  };
  if (i < N) load(i);
  if (newCh) {
    $("#chap span").textContent = "Capítulo " + (S[i][1] + 1); $("#chap h2").textContent = CH[S[i][1]];
    $("#chap").classList.add("show"); setTimeout(show, 2600);
  } else show();
}
function schedule() { clearTimeout(timer); if (auto && cur < N) timer = setTimeout(next, DWELL); }
const next = () => go(cur + 1), prevS = () => go(cur - 1);
function setAuto(on) {
  auto = on; $("#auto").textContent = on ? "❚❚" : "▶";
  const v = cur >= 0 && cur < N && slides[cur].querySelector("video");
  if (on && !(v && !v.paused)) schedule(); else if (!on) clearTimeout(timer);
}
$("#next").addEventListener("click", next); $("#prev").addEventListener("click", prevS);
$("#auto").addEventListener("click", () => setAuto(!auto));
$("#fs").addEventListener("click", () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) {} });
$("#again").addEventListener("click", () => go(0));
addEventListener("keydown", e => {
  if (cur < 0) return;
  if (e.key === "ArrowRight") next(); else if (e.key === "ArrowLeft") prevS();
  else if (e.key === " " && e.target.tagName !== "VIDEO" && e.target.tagName !== "BUTTON") { e.preventDefault(); setAuto(!auto); }
});
let tx0 = null;
addEventListener("touchstart", e => { tx0 = e.touches[0].clientX; }, { passive: true });
addEventListener("touchend", e => { if (tx0 === null || e.target.tagName === "VIDEO" || e.target.tagName === "INPUT") return; const d = e.changedTouches[0].clientX - tx0; tx0 = null; if (Math.abs(d) > 60) d < 0 ? next() : prevS(); }, { passive: true });

/* ---------- início (respeita a política de autoplay) ---------- */
$("#start").addEventListener("click", () => {
  music.play().then(applyVol).catch(() => {});
  $("#intro").classList.add("gone"); document.body.classList.add("run");
  setTimeout(() => go(0), 900);
});

const musica = document.getElementById("musica");
const botaoStart = document.getElementById("start");

musica.volume = 0.6;

botaoStart.addEventListener("click", async () => {
    try {
        await musica.play();
    } catch (erro) {
        console.error("Erro ao reproduzir música:", erro);
    }
});
