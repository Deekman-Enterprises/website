/* Deekman Enterprises — demo-venster per app.
   Een knop met data-demo="paginapuls|leerpuls|crm|voorraadpuls" opent een venster
   met een korte, bewegende uitleg in 4 stappen. Loopt vanzelf door, of klik zelf.
   Bij "minder beweging" staat alles stil en loopt het niet vanzelf door. */
(function () {
  var stil = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- kleine bouwstenen ---------- */
  function balken(hoogtes, kleur) {
    return '<div class="ad-balken">' + hoogtes.map(function (h, i) {
      return '<span style="--h:' + h + '%;--d:' + (i * 0.08).toFixed(2) + 's;background:' + kleur + '"></span>';
    }).join('') + '</div>';
  }
  function scherm(titel, inhoud, kleur) {
    return '<div class="ad-scherm" style="--accent:' + kleur + '"><div class="ad-balk"><i></i><i></i><i></i><span>' + titel + '</span></div><div class="ad-inhoud">' + inhoud + '</div></div>';
  }

  var DEMOS = {
    paginapuls: {
      naam: 'Paginapuls', kleur: '#2B3A8C', sub: 'Het dashboard voor je website',
      stappen: [
        { kop: 'Je website koppelen', tekst: 'Wij koppelen je website aan Paginapuls. Je logt in met een code per mail, geen wachtwoord nodig.',
          beeld: scherm('paginapuls', '<div class="ad-veld"><span class="ad-typ">www.bakkerijzon.nl</span></div><div class="ad-ok ad-in" style="--d:1.6s">✓ Gekoppeld</div>', '#2B3A8C') },
        { kop: 'Zie wie je website bezoekt', tekst: 'Bezoekers per dag, waar ze vandaan komen en welke pagina’s het best lopen.',
          beeld: scherm('Overzicht', '<div class="ad-cijfers"><div><b class="ad-tel" data-tot="1284">0</b><small>bezoekers</small></div><div><b class="ad-tel" data-tot="37">0</b><small>aanvragen</small></div></div>' + balken([30, 45, 38, 60, 52, 75, 88], '#2B3A8C'), '#2B3A8C') },
        { kop: 'Hoe goed scoor je in Google?', tekst: 'Je SEO-score en je zoekwoorden per pagina, met tips wat beter kan.',
          beeld: scherm('SEO', '<div class="ad-ring" style="--p:82"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"></circle><circle class="ad-ring-vul" cx="60" cy="60" r="50"></circle></svg><b class="ad-tel" data-tot="82">0</b></div><ul class="ad-lijst"><li class="ad-in" style="--d:.6s">brood bestellen <em>#3</em></li><li class="ad-in" style="--d:.9s">bakker zwijndrecht <em>#5</em></li><li class="ad-in" style="--d:1.2s">taart op maat <em>#8</em></li></ul>', '#2B3A8C') },
        { kop: 'Meteen een seintje', tekst: 'Zakt het bezoek opeens of gaat er iets mis? Dan zien wij dat meteen en pakken we het op.',
          beeld: scherm('Meldingen', '<div class="ad-melding ad-in" style="--d:.3s"><b>⚠ Bezoek daalt</b><span>35% minder bezoekers dan vorige maand</span></div><div class="ad-melding groen ad-in" style="--d:1.4s"><b>✓ Opgelost</b><span>Pagina weer snel geladen</span></div>', '#2B3A8C') }
      ]
    },
    leerpuls: {
      naam: 'Leerpuls', kleur: '#C99A0A', sub: 'Leren met AI, met je eigen lesstof',
      stappen: [
        { kop: 'Zet je eigen stof erin', tekst: 'Upload een pdf, document of foto van je boek bij het juiste vak.',
          beeld: scherm('Vakken', '<div class="ad-vakken"><span>Marketing</span><span class="ad-doel">Bedrijfseconomie</span><span>Recht</span></div><div class="ad-doc"><b>H4 Kostprijs.pdf</b><small>12 pagina’s</small></div><div class="ad-ok ad-in" style="--d:2s">✓ Toegevoegd</div>', '#C99A0A') },
        { kop: 'Oefentoets met cijfer', tekst: 'Leerpuls maakt vragen van jouw stof en geeft je een cijfer met uitleg.',
          beeld: scherm('Oefentoets', '<p class="ad-vraag">Wat hoort bij de variabele kosten?</p><div class="ad-opties"><span>Huur van het pand</span><span class="ad-goed">Inkoop van grondstoffen</span><span>Afschrijving machines</span></div><div class="ad-cijfer ad-in" style="--d:2s">Cijfer <b>8,4</b></div>', '#C99A0A') },
        { kop: 'Flashcards', tekst: 'Begrippen stampen met kaartjes die omdraaien.',
          beeld: scherm('Flashcards', '<div class="ad-kaart"><div class="ad-kaart-binnen"><div>Break-evenpunt</div><div>Het punt waarop de opbrengst precies de kosten dekt</div></div></div>', '#C99A0A') },
        { kop: 'Gesprekken oefenen', tekst: 'Oefen een gesprek, ook met een lastige klant. Typen of gewoon praten.',
          beeld: scherm('Gesprek oefenen', '<div class="ad-chat"><p class="ad-in links" style="--d:.2s">Ik wil mijn geld terug, dit werkt niet!</p><p class="ad-in rechts" style="--d:1.1s">Vervelend om te horen. Wat gaat er precies mis?</p><p class="ad-in links" style="--d:2s">Het apparaat start niet op.</p></div><div class="ad-mic"><span></span>Je praat…</div>', '#C99A0A') }
      ]
    },
    crm: {
      naam: 'Deekman CRM', kleur: '#E2B21C', sub: 'Klanten, offertes en opvolging op één plek', breed: true, duur: 6800,
      stappen: [
        { kop: 'Je dag in één oogopslag', tekst: 'Bij het openen zie je meteen je terugkerende omzet, wie contact nodig heeft en hoe je pipeline ervoor staat. De puls-lijn laat elk contactmoment zien.',
          beeld: function () { return window.DE_CRM ? DE_CRM.scherm('vandaag') : ''; } },
        { kop: 'Klantpuls: nooit meer klanten vergeten', tekst: 'Elke klant heeft een eigen contactritme. Is iemand te lang stil, dan zie je dat meteen. Eén klik op Contact gehad en hij staat weer op schema.',
          beeld: function () { return window.DE_CRM ? DE_CRM.scherm('klantpuls') : ''; } },
        { kop: 'Puls AI maakt je dagstart', tekst: 'Puls AI zet je dag voor je klaar: wie je moet spreken, wat spoed heeft en welke acties het meest opleveren.',
          beeld: function () { return window.DE_CRM ? DE_CRM.scherm('dagstart') : ''; } },
        { kop: 'Van lead tot klant', tekst: 'In de pipeline zie je elke deal. Schuif hem naar Gewonnen en je omzet telt direct mee. Offertes gaan als PDF per mail de deur uit.',
          beeld: function () { return window.DE_CRM ? DE_CRM.scherm('pipeline') : ''; } }
      ]
    },
    tafelpuls: {
      naam: 'Tafelpuls', kleur: '#E8432E', sub: 'Van reservering tot bon, voor lunchrooms en cafés',
      stappen: [
        { kop: 'Een gast reserveert online', tekst: 'Via de knop op je eigen website kiest de gast het aantal personen, de dag en een tijd. De reservering staat meteen in Tafelpuls.',
          beeld: '<div class="tp"><div class="tp-kop"><span class="tp-logo"></span><b>Reserveer een tafel</b></div><div class="tp-rij"><span class="tp-chip">2 personen</span><span class="tp-chip">wo 9 dec</span></div><div class="tp-tijden"><span>12:00</span><span>12:15</span><span class="tp-kies">12:30</span><span>12:45</span><span class="tp-vol">13:00</span></div><div class="tp-knop tp-druk">Reserveer</div><div class="tp-pop ad-in" style="--d:2s"><b>🔔 Nieuwe online reservering</b><span>Femke Brouwer · 12:30 · 2 personen</span></div></div>' },
        { kop: 'Alles in één dagoverzicht', tekst: 'Per tafel zie je wie wanneer komt. De nieuwe reservering staat direct op de juiste tafel, en de rode lijn laat zien hoe laat het nu is.',
          beeld: '<div class="tp"><div class="tp-kop"><span class="tp-logo"></span><b>Vandaag</b><em>18 reserveringen · 53 gasten</em></div><div class="tp-tijdlijn"><div class="tp-uren"><span></span><span>11:00</span><span>12:00</span><span>13:00</span><span>14:00</span></div>' +
            '<div class="tp-tafel"><b>T1 <i>2p</i></b><div><span class="tp-blok grijs" style="left:5%;width:28%">Ruud Smit</span><span class="tp-blok groen" style="left:40%;width:30%">Lotte Bakker</span></div></div>' +
            '<div class="tp-tafel"><b>T2 <i>2p</i></b><div><span class="tp-blok groen" style="left:22%;width:30%">Jesse Kuipers</span></div></div>' +
            '<div class="tp-tafel"><b>T3 <i>4p</i></b><div><span class="tp-blok licht tp-nieuw" style="left:58%;width:30%">Femke Brouwer</span></div></div>' +
            '<div class="tp-tafel"><b>T4 <i>6p</i></b><div><span class="tp-blok groen" style="left:30%;width:42%">Mohamed el Amrani</span></div></div><i class="tp-nu"></i></div></div>' },
        { kop: 'Bestellen aan tafel', tekst: 'Tik de bestelling aan in de kassa. Tafelpuls telt alles op en houdt per tafel de rekening bij.',
          beeld: '<div class="tp"><div class="tp-kop"><span class="tp-logo"></span><b>Kassa · Tafel 3</b></div><div class="tp-bon"><p class="ad-in" style="--d:.3s"><span>2× Cappuccino</span><b>€ 7,00</b></p><p class="ad-in" style="--d:.8s"><span>1× Avocadotoast</span><b>€ 10,50</b></p><p class="ad-in" style="--d:1.3s"><span>1× Verse jus</span><b>€ 4,10</b></p><p class="tp-totaal ad-in" style="--d:1.8s"><span>Totaal</span><b>€ 21,60</b></p></div><div class="tp-knop ad-in" style="--d:2.2s">Afrekenen</div></div>' },
        { kop: 'Afrekenen en pinnen', tekst: 'Het bedrag gaat naar je eigen pinautomaat. Na het pinnen print de bon en is de tafel weer vrij.',
          beeld: '<div class="tp tp-pin"><div class="tp-automaat"><div class="tp-scherm"><span class="tp-bedrag">€ 21,60</span><span class="tp-ok">✓ Betaling geaccepteerd</span></div><div class="tp-toetsen"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="tp-pas"></div><div class="tp-print"><b>Lunchroom De Linde</b><span>Tafel 3 · € 21,60</span><span>Bedankt en tot ziens!</span></div></div>' }
      ]
    },
    voorraadpuls: {
      naam: 'Voorraadpuls', kleur: '#1D7A50', sub: 'Slim voorraadbeheer',
      stappen: [
        { kop: 'Verkopen boekt vanzelf af', tekst: 'Verkoop je een cappuccino, dan gaan de melk en koffiebonen er automatisch af.',
          beeld: scherm('Kassa', '<div class="ad-knop-verkoop">☕ Cappuccino <em>+1</em></div><div class="ad-voorraad"><span>Melk</span><div><i style="--van:64%;--naar:38%"></i></div></div><div class="ad-voorraad"><span>Koffiebonen</span><div><i style="--van:72%;--naar:61%"></i></div></div>', '#1D7A50') },
        { kop: 'Op tijd een seintje', tekst: 'Je ziet wat bijna op is, en wat eerder op is dan de leverancier kan leveren.',
          beeld: scherm('Overzicht', '<div class="ad-melding ad-in" style="--d:.3s"><b>⚠ Melk bijna op</b><span>Nog 1 dag, levertijd 2 dagen</span></div><div class="ad-melding oranje ad-in" style="--d:1.1s"><b>⏱ Avocado’s</b><span>Over 2 dagen over datum</span></div>', '#1D7A50') },
        { kop: 'De bestellijst maakt zichzelf', tekst: 'Op basis van je verkoop en de drukte van de komende dagen weet je precies wat je moet bestellen.',
          beeld: scherm('Bestellen', '<ul class="ad-lijst"><li class="ad-in" style="--d:.3s">Melk <em>24 liter</em></li><li class="ad-in" style="--d:.7s">Avocado’s <em>3 dozen</em></li><li class="ad-in" style="--d:1.1s">Volkorenbrood <em>12 stuks</em></li></ul><div class="ad-ok ad-in" style="--d:1.8s">✓ Bestellijst gekopieerd</div>', '#1D7A50') },
        { kop: 'Pakbon scannen met AI', tekst: 'Maak een foto van de pakbon. De AI leest alles uit en boekt het bij, inclusief houdbaarheid.',
          beeld: scherm('Levering', '<div class="ad-pakbon"><span>Melk 24 L</span><span>Avocado 3 doos</span><span>Brood 12 st</span><i class="ad-scan"></i></div><div class="ad-ok ad-in" style="--d:2.2s">✓ 3 regels bijgeboekt</div>', '#1D7A50') }
      ]
    }
  };

  /* ---------- venster ---------- */
  var venster, huidigeDemo, stap = 0, timer = null, gepauzeerd = false;
  var DUUR = 5200, STANDAARD_DUUR = 5200;

  function maakVenster() {
    venster = document.createElement('dialog');
    venster.className = 'ad-venster';
    venster.setAttribute('aria-labelledby', 'ad-titel');
    venster.innerHTML =
      '<div class="ad-kop"><div><p class="ad-label">Zo werkt het</p><h2 id="ad-titel"></h2><p class="ad-sub"></p></div>' +
      '<button type="button" class="ad-sluit" aria-label="Sluiten"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>' +
      '<div class="ad-podium" aria-live="polite"></div>' +
      '<div class="ad-uitleg"><h3></h3><p></p></div>' +
      '<div class="ad-stappen" role="tablist" aria-label="Stappen"></div>' +
      '<div class="ad-onder"><button type="button" class="ad-pauze"></button><div><button type="button" class="ad-vorige">← Vorige</button><button type="button" class="ad-volgende">Volgende →</button></div></div>';
    document.body.appendChild(venster);
    venster.querySelector('.ad-sluit').addEventListener('click', sluit);
    venster.addEventListener('click', function (e) { if (e.target === venster) sluit(); });
    venster.addEventListener('close', stopTimer);
    venster.querySelector('.ad-vorige').addEventListener('click', function () { toon(stap - 1, true); });
    venster.querySelector('.ad-volgende').addEventListener('click', function () { toon(stap + 1, true); });
    venster.querySelector('.ad-pauze').addEventListener('click', function () {
      gepauzeerd = !gepauzeerd; zetPauzeKnop();
      if (gepauzeerd) stopTimer(); else startTimer();
    });
    venster.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') toon(stap + 1, true);
      if (e.key === 'ArrowLeft') toon(stap - 1, true);
    });
  }
  function zetPauzeKnop() {
    var k = venster.querySelector('.ad-pauze');
    k.textContent = gepauzeerd ? '▶ Afspelen' : '❚❚ Pauze';
    k.setAttribute('aria-pressed', gepauzeerd ? 'true' : 'false');
  }
  function stopTimer() { if (timer) { clearTimeout(timer); timer = null; } }
  function startTimer() {
    stopTimer();
    if (stil || gepauzeerd || !venster.open) return;
    timer = setTimeout(function () { toon(stap + 1, false); }, DUUR);
  }

  function telOp(root) {
    var els = root.querySelectorAll('.ad-tel');
    Array.prototype.forEach.call(els, function (el) {
      var tot = +el.getAttribute('data-tot');
      if (stil) { el.textContent = tot.toLocaleString('nl-NL'); return; }
      var t0 = null;
      function f(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1300);
        el.textContent = Math.round(tot * (1 - Math.pow(1 - p, 3))).toLocaleString('nl-NL');
        if (p < 1 && root.isConnected) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    });
  }

  function toon(n, doorGebruiker) {
    var d = DEMOS[huidigeDemo], max = d.stappen.length;
    stap = (n + max) % max;
    var s = d.stappen[stap];
    var podium = venster.querySelector('.ad-podium');
    var beeld = typeof s.beeld === 'function' ? s.beeld() : s.beeld;
    podium.innerHTML = '<div class="ad-scene' + (stil ? ' stil' : '') + '">' + beeld + '</div>';
    telOp(podium);
    if (window.DE_CRM && podium.querySelector('.cd')) DE_CRM.speel(podium);
    venster.querySelector('.ad-uitleg h3').textContent = (stap + 1) + '. ' + s.kop;
    venster.querySelector('.ad-uitleg p').textContent = s.tekst;
    var knoppen = venster.querySelectorAll('.ad-stap');
    for (var i = 0; i < knoppen.length; i++) {
      knoppen[i].classList.toggle('actief', i === stap);
      if (i !== stap) knoppen[i].classList.remove('loopt');
      knoppen[i].setAttribute('aria-selected', i === stap ? 'true' : 'false');
      knoppen[i].style.setProperty('--duur', DUUR + 'ms');
    }
    // voortgangsbalkje in de actieve stap opnieuw laten lopen
    var actief = knoppen[stap];
    if (actief) { actief.classList.remove('loopt'); void actief.offsetWidth; if (!stil && !gepauzeerd) actief.classList.add('loopt'); }
    if (doorGebruiker && !stil) { gepauzeerd = false; zetPauzeKnop(); }
    startTimer();
  }

  function open(naam) {
    if (!DEMOS[naam]) return;
    if (!venster) maakVenster();
    huidigeDemo = naam;
    var d = DEMOS[naam];
    venster.style.setProperty('--accent', d.kleur);
    venster.classList.toggle('breed', !!d.breed);
    DUUR = d.duur || STANDAARD_DUUR;
    venster.querySelector('#ad-titel').textContent = d.naam;
    venster.querySelector('.ad-sub').textContent = d.sub;
    var rij = venster.querySelector('.ad-stappen');
    rij.innerHTML = '';
    d.stappen.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ad-stap'; b.setAttribute('role', 'tab');
      b.innerHTML = '<span>' + (i + 1) + '</span><em></em><i aria-hidden="true"></i>';
      b.querySelector('em').textContent = s.kop;
      b.addEventListener('click', function () { toon(i, true); });
      rij.appendChild(b);
    });
    gepauzeerd = stil; zetPauzeKnop();
    venster.querySelector('.ad-pauze').hidden = stil;
    if (typeof venster.showModal === 'function') venster.showModal(); else venster.setAttribute('open', '');
    toon(0, false);
    venster.querySelector('.ad-volgende').focus({ preventScroll: true });
    venster.scrollTop = 0;
  }
  function sluit() { stopTimer(); if (venster.close) venster.close(); else venster.removeAttribute('open'); }

  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-demo]');
    if (!k) return;
    e.preventDefault();
    open(k.getAttribute('data-demo'));
  });
  window.DE_DEMO = { open: open };
})();
