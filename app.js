(() => {
  'use strict';

  const KEY = 'undercover-v1';
  const MIN = 3;
  const MAX = 20;
  const POINTS = { civil: 2, undercover: 10, white: 6 };
  const ROLE = { civil: 'Civil', undercover: 'Undercover', white: 'Mister White' };

  const app = document.getElementById('app');
  const dlg = document.getElementById('dialog');
  const toastEl = document.getElementById('toast');

  /* ---------- État ---------- */

  const defaults = () => ({
    players: [], // { id, name, score }
    auto: true, // suit la recommandation tant qu'on n'a rien changé
    uc: 1,
    white: false,
    off: [], // thèmes désactivés
    used: [], // paires déjà jouées
    game: null
  });

  let state = load();
  let shown = false; // mot affiché à l'écran (jamais sauvegardé)
  let lockUntil = 0; // évite qu'un double appui traverse deux écrans
  let installPrompt = null;
  let toastTimer = 0;

  function load() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY));
    } catch (e) {
      saved = null;
    }
    const s = { ...defaults(), ...(saved && typeof saved === 'object' ? saved : {}) };
    if (!Array.isArray(s.players)) s.players = [];
    if (!Array.isArray(s.used)) s.used = [];
    if (!Array.isArray(s.off)) s.off = [];
    s.off = s.off.filter((id) => THEMES.some((t) => t.id === id));
    if (s.off.length >= THEMES.length) s.off = [];
    if (s.game && !Array.isArray(s.game.cast)) s.game = null;
    return s;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* stockage indisponible : la partie continue sans sauvegarde */
    }
  }

  /* ---------- Outils ---------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    );
  const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
  const rand = (n) => Math.floor(Math.random() * n);

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function toast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('on');
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  function openDialog(html) {
    dlg.innerHTML = `<div class="sheet">${html}</div>`;
    if (!dlg.open) dlg.showModal();
  }

  function closeDialog() {
    if (dlg.open) dlg.close();
    dlg.innerHTML = '';
  }

  /* ---------- Réglages ---------- */

  function recommend(n) {
    const uc = n <= 6 ? 1 : n <= 8 ? 2 : n <= 12 ? 3 : n <= 16 ? 4 : 5;
    return { uc, white: n >= 5 };
  }

  // Les civils restent toujours majoritaires au départ.
  const maxImpostors = (n) => Math.floor((n - 1) / 2);

  function fitSettings() {
    const n = state.players.length;
    if (n < MIN) return;
    if (state.auto) {
      Object.assign(state, recommend(n));
      return;
    }
    const w = state.white ? 1 : 0;
    state.uc = Math.max(0, Math.min(state.uc, maxImpostors(n) - w));
    if (state.uc + w < 1) state.uc = 1;
  }

  const describe = (n, uc, white) =>
    [plural(n - uc - (white ? 1 : 0), 'civil'), uc ? plural(uc, 'undercover') : '', white ? '1 Mister White' : '']
      .filter(Boolean)
      .join(', ');

  const activePairs = () => WORD_PAIRS.filter((p) => !state.off.includes(p.theme));

  function cleanName(raw) {
    return String(raw).replace(/\s+/g, ' ').trim().slice(0, 16).trim();
  }

  const nameTaken = (name, exceptId) =>
    state.players.some((p) => p.id !== exceptId && p.name.toLowerCase() === name.toLowerCase());

  function addPlayer(raw) {
    const name = cleanName(raw);
    if (!name) return false;
    if (state.players.length >= MAX) {
      toast(`${MAX} joueurs maximum`);
      return false;
    }
    if (nameTaken(name)) {
      toast(`${name} est déjà dans la liste`);
      return false;
    }
    const id = state.players.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    state.players.push({ id, name, score: 0 });
    fitSettings();
    save();
    return true;
  }

  /* ---------- Écran de préparation ---------- */

  function renderSetup() {
    app.className = 'screen setup';
    app.innerHTML = `
      <header class="top">
        <h1 tabindex="-1">Undercover</h1>
        <button class="link" data-act="rules">Règles</button>
      </header>
      <section>
        <div class="row-title">
          <h2>Joueurs</h2>
          <span id="count" class="muted"></span>
        </div>
        <form id="add" class="add" autocomplete="off">
          <input id="new-name" type="text" maxlength="16" placeholder="Prénom" aria-label="Prénom du joueur"
            autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done">
          <button class="btn small" type="submit">Ajouter</button>
        </form>
        <ol id="players" class="players"></ol>
        <p id="hint" class="muted"></p>
      </section>
      <section id="settings"></section>
      <section>
        <details class="themes">
          <summary><span>Thèmes des mots</span><span id="theme-sum" class="muted"></span></summary>
          <div id="themes" class="chips"></div>
          <button id="themes-all" class="link" data-act="themes-all">Tout sélectionner</button>
        </details>
      </section>
      <section class="extras">
        <button id="install" class="link" data-act="install" hidden>Installer l'app</button>
        <button id="reset" class="link" data-act="reset-scores" hidden>Remettre les scores à zéro</button>
      </section>
      <footer><button id="start" class="btn" data-act="start">Lancer la partie</button></footer>`;
    updateSetup();
  }

  function updateSetup() {
    const n = state.players.length;
    $('#count').textContent = n ? `${n}` : '';
    $('#players').innerHTML = state.players
      .map(
        (p, i) => `
        <li>
          <input type="text" maxlength="16" value="${esc(p.name)}" data-rename="${p.id}"
            aria-label="Nom du joueur ${i + 1}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
          <button class="icon" data-act="up" data-id="${p.id}" aria-label="Monter ${esc(p.name)}" ${i === 0 ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
          </button>
          <button class="icon" data-act="remove" data-id="${p.id}" aria-label="Retirer ${esc(p.name)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </li>`
      )
      .join('');

    const missing = MIN - n;
    $('#hint').textContent =
      missing > 0
        ? n === 0
          ? `Ajoute au moins ${MIN} joueurs, dans l'ordre autour de la table.`
          : `Encore ${plural(missing, 'joueur')} pour pouvoir jouer.`
        : '';

    updateSettings();
    updateThemes();
    $('#install').hidden = !installPrompt;
    $('#reset').hidden = !state.players.some((p) => p.score > 0);
    $('#start').disabled = n < MIN;
  }

  function updateSettings() {
    const box = $('#settings');
    const n = state.players.length;
    box.hidden = n < MIN;
    if (n < MIN) {
      box.innerHTML = '';
      return;
    }
    const { uc, white } = state;
    const w = white ? 1 : 0;
    const max = maxImpostors(n);
    const rec = recommend(n);
    const isRec = rec.uc === uc && rec.white === white;
    const pawns = [
      ...Array(n - uc - w).fill('civil'),
      ...Array(uc).fill('undercover'),
      ...Array(w).fill('white')
    ];
    box.innerHTML = `
      <h2>Rôles</h2>
      <div class="pawns" aria-hidden="true">${pawns.map((r) => `<i class="${r}"></i>`).join('')}</div>
      <p class="mix">${describe(n, uc, white)}</p>
      <div class="setting">
        <span id="uc-label">Undercovers</span>
        <div class="stepper" role="group" aria-labelledby="uc-label">
          <button class="icon" data-act="uc-minus" aria-label="Un undercover de moins" ${uc - 1 + w < 1 ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>
          </button>
          <output>${uc}</output>
          <button class="icon" data-act="uc-plus" aria-label="Un undercover de plus" ${uc + w >= max ? 'disabled' : ''}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
          </button>
        </div>
      </div>
      <div class="setting">
        <span id="white-label">Mister White</span>
        <button class="switch" role="switch" aria-checked="${white}" aria-labelledby="white-label" data-act="white"></button>
      </div>
      ${
        isRec
          ? `<p class="muted">Réglage conseillé pour ${n} joueurs.</p>`
          : `<div class="advice"><p>Conseillé à ${n} joueurs : ${describe(n, rec.uc, rec.white)}.</p>
             <button class="link" data-act="use-rec">Appliquer</button></div>`
      }`;
  }

  function updateThemes() {
    const all = state.off.length === 0;
    const count = activePairs().length.toLocaleString('fr-FR');
    $('#theme-sum').textContent = `${all ? 'Tous' : THEMES.length - state.off.length}, ${count} paires`;
    $('#themes').innerHTML = THEMES.map(
      (t) =>
        `<button class="chip" data-act="theme" data-id="${t.id}" aria-pressed="${!state.off.includes(t.id)}">${esc(t.name)}</button>`
    ).join('');
    $('#themes-all').hidden = all;
  }

  /* ---------- Déroulé de la partie ---------- */

  function drawPair() {
    const pool = activePairs();
    const used = new Set(state.used);
    let fresh = pool.filter((p) => !used.has(p.key));
    if (!fresh.length) {
      // Tout a été joué dans ces thèmes : on repart de zéro pour eux.
      const keys = new Set(pool.map((p) => p.key));
      state.used = state.used.filter((k) => !keys.has(k));
      fresh = pool;
    }
    const pair = fresh[rand(fresh.length)];
    state.used.push(pair.key);
    return rand(2) ? [pair.a, pair.b] : [pair.b, pair.a];
  }

  function startGame() {
    fitSettings();
    const n = state.players.length;
    if (n < MIN) return;
    const [civil, under] = drawPair();
    const w = state.white ? 1 : 0;
    const roles = {};
    shuffle(state.players.map((p) => p.id)).forEach((id, i) => {
      roles[id] = i < state.uc ? 'undercover' : i < state.uc + w ? 'white' : 'civil';
    });
    const cast = state.players.map((p) => ({ id: p.id, name: p.name, role: roles[p.id], alive: true, gain: 0 }));
    // Mister White ne parle jamais en premier au premier tour.
    const starters = cast.map((c, i) => i).filter((i) => cast[i].role !== 'white');
    state.game = {
      phase: 'deal',
      deal: 0,
      cast,
      civil,
      under,
      round: 1,
      starter: starters[rand(starters.length)],
      picked: null,
      out: null,
      guess: '',
      winner: null
    };
    go();
  }

  const G = () => state.game;
  const alive = () => G().cast.filter((c) => c.alive);
  const byId = (id) => G().cast.find((c) => c.id === id);
  const wordOf = (c) => (c.role === 'civil' ? G().civil : c.role === 'undercover' ? G().under : null);

  function speakingOrder() {
    const { cast, starter } = G();
    return cast.map((_, i) => cast[(starter + i) % cast.length]).filter((c) => c.alive);
  }

  function nextRound() {
    const g = G();
    let i = g.starter;
    do {
      i = (i + 1) % g.cast.length;
    } while (!g.cast[i].alive);
    g.starter = i;
    g.round++;
    g.picked = null;
    g.out = null;
    g.guess = '';
    g.phase = 'talk';
    go();
  }

  function afterElimination() {
    const left = alive();
    const civils = left.filter((c) => c.role === 'civil').length;
    if (left.length === civils) finish('civil');
    else if (civils <= 1) finish('impostors');
    else nextRound();
  }

  function finish(winner) {
    const g = G();
    if (g.winner) return;
    g.winner = winner;
    g.cast.forEach((c) => {
      const wins =
        winner === 'civil'
          ? c.role === 'civil'
          : winner === 'white'
            ? c.role === 'white'
            : c.role !== 'civil' && c.alive;
      c.gain = wins ? POINTS[c.role] : 0;
      const player = state.players.find((p) => p.id === c.id);
      if (player) player.score += c.gain;
    });
    g.phase = 'end';
    go();
  }

  /* Comparaison tolérante : accents, articles et petites fautes acceptés. */
  function simplify(s) {
    return normWord(s)
      .replace(/^(le|la|les|l|un|une|des|du|de la|de l|d) (?=.)/, '')
      .replace(/ /g, '')
      .replace(/(.{3,})[sx]$/, '$1');
  }

  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function isRightGuess(raw) {
    const guess = simplify(raw);
    const target = simplify(G().civil);
    if (!guess) return false;
    if (guess === target) return true;
    const tolerance = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
    const d = distance(guess, target);
    return d <= tolerance && d < distance(guess, simplify(G().under));
  }

  /* ---------- Écrans de jeu ---------- */

  const quitBtn = '<button class="link" data-act="quit">Quitter</button>';

  const secret = (c) =>
    c.role === 'white'
      ? `<p class="label">Ton rôle</p><p class="word">Mister White</p>
         <p>Tu n'as pas de mot. Écoute les autres et fais comme si tu savais.</p>`
      : `<p class="label">Ton mot</p><p class="word">${esc(wordOf(c))}</p>
         <p>Garde-le pour toi.</p>`;

  const screens = {
    deal(g) {
      const c = g.cast[g.deal];
      const last = g.deal === g.cast.length - 1;
      return {
        cls: 'deal',
        html: `
        <header class="top"><span class="muted">Joueur ${g.deal + 1} sur ${g.cast.length}</span>${quitBtn}</header>
        <div class="center">
          ${shown ? '' : '<p class="lead">Passe le téléphone à</p>'}
          <h1 tabindex="-1" class="${shown ? 'mini' : 'huge'}">${esc(c.name)}</h1>
          <div class="card ${shown ? 'open' : ''}">${
            shown ? secret(c) : '<p>Regarde ton mot seul, puis cache-le avant de passer le téléphone.</p>'
          }</div>
        </div>
        <footer>${
          shown
            ? `<button class="btn" data-act="deal-hide">${last ? 'Cacher et commencer' : 'Cacher mon mot'}</button>`
            : '<button class="btn" data-act="deal-show">Voir mon mot</button>'
        }</footer>`
      };
    },

    talk(g) {
      const order = speakingOrder();
      const uc = order.filter((c) => c.role === 'undercover').length;
      const white = order.some((c) => c.role === 'white');
      const left = [uc ? plural(uc, 'undercover') : '', white ? '1 Mister White' : ''].filter(Boolean).join(' et ');
      return {
        cls: 'talk',
        html: `
        <header class="top"><span class="muted">Tour ${g.round}</span>${quitBtn}</header>
        <h1 tabindex="-1">${esc(order[0].name)} commence</h1>
        <p>Chacun donne un indice sur son mot, en un seul mot, dans cet ordre.</p>
        <ol class="order">${order
          .map(
            (c) =>
              `<li><span class="name">${esc(c.name)}</span><button class="link" data-act="peek" data-id="${c.id}" aria-label="Revoir le mot de ${esc(c.name)}">Mot oublié</button></li>`
          )
          .join('')}</ol>
        <p class="muted">Encore en jeu : ${left}.</p>
        <footer><button class="btn" data-act="to-vote">Passer au vote</button></footer>`
      };
    },

    vote(g) {
      const picked = g.picked === null ? null : byId(g.picked);
      return {
        cls: 'vote',
        html: `
        <header class="top"><button class="link" data-act="to-talk">Retour aux indices</button>${quitBtn}</header>
        <h1 tabindex="-1">Qui est l'imposteur ?</h1>
        <p>Débattez, votez, puis touchez le joueur éliminé.</p>
        <div class="ballots">${alive()
          .map(
            (c) =>
              `<button class="ballot" data-act="pick" data-id="${c.id}" aria-pressed="${c.id === g.picked}">${esc(c.name)}</button>`
          )
          .join('')}</div>
        <footer>
          <button class="btn danger" id="eliminate" data-act="eliminate" ${picked ? '' : 'disabled'}>${
            picked ? `Éliminer ${esc(picked.name)}` : 'Choisis un joueur'
          }</button>
          <button class="btn ghost" data-act="tie">Égalité, personne ne sort</button>
        </footer>`
      };
    },

    out(g) {
      const c = byId(g.out);
      return {
        cls: 'out',
        html: `
        <header class="top"><span class="muted">Tour ${g.round}</span>${quitBtn}</header>
        <div class="center">
          <p class="lead">${esc(c.name)} était</p>
          <h1 tabindex="-1" class="huge role ${c.role}">${ROLE[c.role]}</h1>
          <p>${
            c.role === 'white'
              ? 'Dernière chance : trouver le mot des civils pour gagner seul.'
              : c.role === 'undercover'
                ? 'Bien vu, un imposteur de moins.'
                : 'Raté, vous venez de sortir un innocent.'
          }</p>
        </div>
        <footer>${
          c.role === 'white'
            ? '<button class="btn" data-act="to-guess">Deviner le mot</button>'
            : '<button class="btn" data-act="continue">Continuer</button>'
        }</footer>`
      };
    },

    guess(g) {
      return {
        cls: 'guess',
        html: `
        <header class="top"><span class="muted">Mister White</span>${quitBtn}</header>
        <h1 tabindex="-1">Quel est le mot des civils ?</h1>
        <p>${esc(byId(g.out).name)}, tu n'as qu'un seul essai.</p>
        <form id="guess" class="stack" autocomplete="off">
          <input id="guess-input" type="text" maxlength="60" placeholder="Ta réponse" aria-label="Ta réponse"
            autocorrect="off" spellcheck="false" enterkeyhint="done">
          <button class="btn" type="submit">Valider</button>
          <button class="btn ghost" type="button" data-act="no-guess">Je ne sais pas</button>
        </form>`
      };
    },

    missed(g) {
      return {
        cls: 'missed',
        html: `
        <header class="top"><span class="muted">Mister White</span>${quitBtn}</header>
        <div class="center">
          <h1 tabindex="-1" class="huge">Raté</h1>
          <p>${
            g.guess ? `Ce n'était pas « ${esc(g.guess)} ».` : `${esc(byId(g.out).name)} n'a pas trouvé le mot.`
          }</p>
        </div>
        <footer><button class="btn" data-act="continue">Continuer</button></footer>`
      };
    },

    end(g) {
      const title = {
        civil: 'Les civils gagnent',
        impostors: 'Les imposteurs gagnent',
        white: 'Mister White gagne'
      }[g.winner];
      const hasUnder = g.cast.some((c) => c.role === 'undercover');
      const rows = g.cast
        .map((c) => ({ ...c, score: (state.players.find((p) => p.id === c.id) || { score: c.gain }).score }))
        .sort((a, b) => b.score - a.score);
      return {
        cls: 'end',
        html: `
        <header class="top"><span class="muted">Fin de partie</span></header>
        <h1 tabindex="-1" class="win ${g.winner}">${title}</h1>
        <dl class="words">
          <div class="civil"><dt>Mot des civils</dt><dd>${esc(g.civil)}</dd></div>
          ${hasUnder ? `<div class="undercover"><dt>Mot des undercovers</dt><dd>${esc(g.under)}</dd></div>` : ''}
        </dl>
        <h2>Scores</h2>
        <ol class="scores">${rows
          .map(
            (c) => `<li><span class="name">${esc(c.name)}</span><span class="tag ${c.role}">${ROLE[c.role]}</span>
              <span class="gain">${c.gain ? `+${c.gain}` : ''}</span><b>${c.score}</b></li>`
          )
          .join('')}</ol>
        <footer>
          <button class="btn" data-act="start">Rejouer</button>
          <button class="btn ghost" data-act="home">Changer les joueurs ou les rôles</button>
        </footer>`
      };
    }
  };

  function render() {
    const g = state.game;
    if (!g || !screens[g.phase]) {
      state.game = null;
      renderSetup();
      return;
    }
    const { cls, html } = screens[g.phase](g);
    app.className = `screen ${cls}`;
    app.innerHTML = html;
  }

  // Changement d'écran : sauvegarde, affiche, remonte en haut.
  function go() {
    shown = false;
    paint();
  }

  function paint() {
    lockUntil = Date.now() + 400;
    save();
    closeDialog();
    render();
    window.scrollTo(0, 0);
    const title = $('h1', app);
    if (title) title.focus({ preventScroll: true });
  }

  /* ---------- Fenêtres ---------- */

  const RULES = `
    <h2>Comment jouer</h2>
    <p>Chaque joueur découvre son mot en secret. Les civils ont tous le même. Les undercovers ont un mot proche, sans savoir qu'ils sont undercover. Mister White n'a pas de mot.</p>
    <ol>
      <li>À tour de rôle, chacun donne un indice en un seul mot.</li>
      <li>Vous débattez, puis vous votez pour éliminer quelqu'un.</li>
      <li>Son rôle est révélé, et on recommence.</li>
    </ol>
    <p><b>Les civils gagnent</b> s'ils éliminent tous les imposteurs : 2 points chacun.</p>
    <p><b>Les imposteurs gagnent</b> s'il ne reste qu'un civil. Chaque imposteur encore en jeu marque : 10 points pour un undercover, 6 pour Mister White.</p>
    <p><b>Mister White</b>, s'il est éliminé, gagne seul en devinant le mot des civils : 6 points.</p>
    <p class="muted">Sur iPhone, pour installer l'app : ouvre-la dans Safari, touche Partager, puis « Sur l'écran d'accueil ».</p>
    <button class="btn" data-act="close">Compris</button>`;

  function confirmSheet(title, text, yes, act) {
    openDialog(`<h2>${title}</h2><p>${text}</p>
      <button class="btn danger" data-act="${act}">${yes}</button>
      <button class="btn ghost" data-act="close">Annuler</button>`);
  }

  /* ---------- Actions ---------- */

  function changeSettings(patch) {
    state.auto = false;
    Object.assign(state, patch);
    fitSettings();
    // Revenu au réglage conseillé : il suivra de nouveau le nombre de joueurs.
    const rec = recommend(state.players.length);
    state.auto = rec.uc === state.uc && rec.white === state.white;
    save();
    updateSettings();
  }

  const actions = {
    rules: () => openDialog(RULES),
    close: closeDialog,

    up(id) {
      const i = state.players.findIndex((p) => p.id === id);
      if (i < 1) return;
      const list = state.players;
      [list[i - 1], list[i]] = [list[i], list[i - 1]];
      save();
      updateSetup();
    },
    remove(id) {
      state.players = state.players.filter((p) => p.id !== id);
      fitSettings();
      save();
      updateSetup();
    },
    'uc-minus': () => changeSettings({ uc: state.uc - 1 }),
    'uc-plus': () => changeSettings({ uc: state.uc + 1 }),
    white: () => changeSettings({ white: !state.white }),
    'use-rec'() {
      state.auto = true;
      fitSettings();
      save();
      updateSettings();
    },
    theme(_, el) {
      const id = el.dataset.id;
      if (state.off.includes(id)) state.off = state.off.filter((x) => x !== id);
      else if (state.off.length >= THEMES.length - 1) {
        toast('Garde au moins un thème');
        return;
      } else state.off.push(id);
      save();
      updateThemes();
    },
    'themes-all'() {
      state.off = [];
      save();
      updateThemes();
    },
    async install() {
      if (!installPrompt) return;
      const prompt = installPrompt;
      installPrompt = null;
      const btn = $('#install');
      if (btn) btn.hidden = true;
      try {
        await prompt.prompt();
      } catch (e) {
        toast("Utilise le menu du navigateur pour installer l'app");
      }
    },
    'reset-scores': () =>
      confirmSheet('Remettre les scores à zéro ?', 'Les joueurs restent dans la liste.', 'Remettre à zéro', 'reset-yes'),
    'reset-yes'() {
      state.players.forEach((p) => (p.score = 0));
      save();
      closeDialog();
      updateSetup();
    },

    start() {
      const input = $('#new-name');
      if (input && input.value.trim()) {
        if (!addPlayer(input.value)) return;
        input.value = '';
      }
      startGame();
    },
    'deal-show'() {
      shown = true;
      paint();
    },
    'deal-hide'() {
      const g = G();
      if (g.deal < g.cast.length - 1) g.deal++;
      else g.phase = 'talk';
      go();
    },
    peek(id) {
      const c = byId(id);
      openDialog(`<h2>Passe le téléphone à ${esc(c.name)}</h2><p>Vérifie que personne d'autre ne regarde.</p>
        <button class="btn" data-act="peek-show" data-id="${c.id}">Voir mon mot</button>
        <button class="btn ghost" data-act="close">Annuler</button>`);
    },
    'peek-show'(id) {
      openDialog(`<div class="card open">${secret(byId(id))}</div>
        <button class="btn" data-act="close">Cacher mon mot</button>`);
    },
    'to-vote'() {
      G().phase = 'vote';
      G().picked = null;
      go();
    },
    'to-talk'() {
      G().phase = 'talk';
      go();
    },
    pick(id, el) {
      const g = G();
      g.picked = id;
      save();
      document.querySelectorAll('.ballot').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      const btn = $('#eliminate');
      btn.disabled = false;
      btn.textContent = `Éliminer ${byId(id).name}`;
    },
    eliminate() {
      const g = G();
      if (g.picked === null) return;
      g.out = g.picked;
      byId(g.out).alive = false;
      g.phase = 'out';
      go();
    },
    tie: nextRound,
    'to-guess'() {
      G().phase = 'guess';
      go();
    },
    'no-guess'() {
      G().guess = '';
      G().phase = 'missed';
      go();
    },
    continue: afterElimination,
    quit: () =>
      confirmSheet('Quitter la partie ?', 'La partie en cours sera perdue, les scores restent.', 'Quitter', 'home'),
    home() {
      state.game = null;
      go();
    }
  };

  /* ---------- Événements ---------- */

  document.addEventListener('click', (event) => {
    if (event.target === dlg) {
      closeDialog();
      return;
    }
    const el = event.target.closest('[data-act]');
    if (!el || el.disabled || Date.now() < lockUntil) return;
    const action = actions[el.dataset.act];
    if (action) action(Number(el.dataset.id), el);
  });

  document.addEventListener('submit', (event) => {
    event.preventDefault();
    if (event.target.id === 'add') {
      const input = $('#new-name');
      if (addPlayer(input.value)) {
        input.value = '';
        updateSetup();
      }
      input.focus();
    }
    if (event.target.id === 'guess') {
      const value = $('#guess-input').value.trim();
      if (!value) {
        toast('Écris une réponse');
        return;
      }
      if (document.activeElement) document.activeElement.blur();
      if (isRightGuess(value)) {
        finish('white');
      } else {
        G().guess = value;
        G().phase = 'missed';
        go();
      }
    }
  });

  document.addEventListener('change', (event) => {
    const id = Number(event.target.dataset.rename);
    if (!id) return;
    const player = state.players.find((p) => p.id === id);
    if (!player) return;
    const name = cleanName(event.target.value);
    if (name && nameTaken(name, id)) toast(`${name} est déjà dans la liste`);
    else if (name) player.name = name;
    event.target.value = player.name;
    save();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.dataset && event.target.dataset.rename) event.target.blur();
  });

  // Échap ou retour Android : on vide aussi le contenu de la fenêtre.
  dlg.addEventListener('close', () => {
    if (!dlg.open) dlg.innerHTML = '';
  });

  // Un mot affiché se cache tout seul si on quitte l'app.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    if ($('.card.open', dlg)) closeDialog();
    if (shown) go();
  });

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    const btn = $('#install');
    if (btn) btn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    const btn = $('#install');
    if (btn) btn.hidden = true;
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  render();
})();
