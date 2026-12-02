/* Deekman Enterprises — Website-prijscalculator (offerte.html)
   ============================================================
   PRIJZEN AANPASSEN? Alleen de getallen hieronder veranderen.
   Alle bedragen zijn in euro's, excl. btw.
   - prijs:     eenmalig bedrag
   - maand:     bedrag per maand
   - perPagina: eenmalig bedrag per pagina van de website
   - overleg:   true = toont "in overleg" in plaats van een bedrag
   ============================================================ */
var OFFERTE_STAPPEN = [
  {
    id: 'soort', titel: 'Wat voor website wil je?', kort: 'Soort website', keuze: 'een',
    uitleg: 'Kies wat het meest in de buurt komt. Later kun je nog extra pagina\'s toevoegen.',
    opties: [
      { id: 'onepager', naam: 'Onepager', tekst: 'Eén overzichtelijke pagina met alles over je bedrijf.', prijs: 295, paginas: 1 },
      { id: 'bedrijf', naam: 'Bedrijfswebsite', tekst: 'Tot 5 pagina\'s, bijvoorbeeld home, diensten, over ons, werk en contact.', prijs: 595, paginas: 5, populair: true },
      { id: 'uitgebreid', naam: 'Uitgebreide website', tekst: 'Tot 10 pagina\'s voor bedrijven met veel diensten of informatie.', prijs: 995, paginas: 10 },
      { id: 'webshop', naam: 'Webshop', tekst: 'Online verkopen met betalen via iDEAL. Tot 50 producten ingericht.', prijs: 1495, paginas: 5 }
    ]
  },
  {
    id: 'functies', titel: 'Welke functies heb je nodig?', kort: 'Functies', keuze: 'meer',
    uitleg: 'Een contactformulier, beveiligde verbinding en een site die goed werkt op de telefoon zitten er altijd in.',
    extraPaginas: { naam: 'Extra pagina\'s', tekst: 'Bovenop de pagina\'s van je gekozen website.', prijs: 49, max: 20 },
    opties: [
      { id: 'blog', naam: 'Blog of nieuws', tekst: 'Zelf berichten plaatsen.', prijs: 99 },
      { id: 'afspraken', naam: 'Online afspraken of reserveren', tekst: 'Klanten boeken zelf een tijd.', prijs: 149 },
      { id: 'talen', naam: 'Tweede taal', tekst: 'Bijvoorbeeld Nederlands en Engels.', prijs: 149 },
      { id: 'nieuwsbrief', naam: 'Nieuwsbrief-aanmelding', tekst: 'Gekoppeld aan je mailprogramma.', prijs: 79 },
      { id: 'reviews', naam: 'Google-reviews op je site', tekst: 'Je beste reviews automatisch zichtbaar.', prijs: 49 },
      { id: 'portaal', naam: 'Klantportaal of inlogomgeving', tekst: 'Een eigen omgeving voor je klanten, op maat gebouwd.', overleg: true }
    ]
  },
  {
    id: 'inhoud', titel: 'Teksten en beeld', kort: 'Teksten en beeld', keuze: 'meer',
    uitleg: 'Lever je zelf teksten en foto\'s aan? Dan sla je deze stap gewoon over.',
    opties: [
      { id: 'teksten', naam: 'Wij schrijven de teksten', tekst: 'Per pagina, in jouw toon en goed vindbaar in Google.', perPagina: 39 },
      { id: 'logo', naam: 'Logo-ontwerp', tekst: 'Een nieuw logo, ook los te gebruiken voor drukwerk en social media.', prijs: 149 },
      { id: 'foto', naam: 'Fotografie of video', tekst: 'Een shoot door LUX Media, ons zusterbedrijf.', overleg: true }
    ]
  },
  {
    id: 'vindbaar', titel: 'Beter gevonden worden', kort: 'Vindbaarheid', keuze: 'meer',
    uitleg: 'Basis-SEO zit er altijd in: snelle pagina\'s, goede titels en een sitemap voor Google.',
    opties: [
      { id: 'gbp', naam: 'Google Bedrijfsprofiel inrichten', tekst: 'Gevonden worden in Google Maps.', prijs: 49 },
      { id: 'seo', naam: 'SEO per maand', tekst: 'Elke maand werken aan hogere posities, met rapportage in Paginapuls.', maand: 99 },
      { id: 'ads', naam: 'Google Ads-beheer', tekst: 'Wij zetten je advertenties op en houden ze bij. Advertentiebudget betaal je apart aan Google.', maand: 129 }
    ]
  },
  {
    id: 'onderhoud', titel: 'Hosting en onderhoud', kort: 'Hosting en onderhoud', keuze: 'een',
    uitleg: 'Zo blijft je website snel, veilig en up-to-date.',
    opties: [
      { id: 'zelf', naam: 'Regel ik zelf', tekst: 'Je krijgt de website opgeleverd en host hem zelf.', maand: 0 },
      { id: 'hosting', naam: 'Hosting en beveiliging', tekst: 'Snelle hosting, beveiligde verbinding en back-ups.', maand: 12 },
      { id: 'zorgeloos', naam: 'Zorgeloos', tekst: 'Hosting, updates, onderhoud en toegang tot Paginapuls.', maand: 25, populair: true },
      { id: 'compleet', naam: 'Compleet', tekst: 'Alles van Zorgeloos plus elke maand 1 uur aanpassingen.', maand: 45 }
    ]
  }
];

(function () {
  var root = document.getElementById('calculator');
  if (!root) return;
  var DE = window.DE || {};
  var stappen = OFFERTE_STAPPEN;
  var totaalStappen = stappen.length + 1; // laatste stap = je gegevens
  var huidig = 0;
  var gekozen = { soort: null, onderhoud: null, extraPaginas: 0 };
  stappen.forEach(function (s) { if (s.keuze === 'meer') gekozen[s.id] = {}; });

  var euro = function (n) { return '€ ' + n.toLocaleString('nl-NL'); };
  var $ = function (sel) { return root.querySelector(sel); };

  function optie(stapId, optId) {
    var s = stappen.filter(function (x) { return x.id === stapId; })[0];
    return s.opties.filter(function (o) { return o.id === optId; })[0];
  }
  function paginaTotaal() {
    var soort = gekozen.soort ? optie('soort', gekozen.soort) : null;
    return (soort ? soort.paginas : 0) + gekozen.extraPaginas;
  }
  function prijsLabel(o) {
    if (o.overleg) return 'in overleg';
    if (o.perPagina) return euro(o.perPagina) + ' per pagina';
    if (o.maand != null) return o.maand === 0 ? '€ 0' : euro(o.maand) + ' p/m';
    return euro(o.prijs);
  }

  // Alle gekozen regels + totalen
  function bereken() {
    var regels = [], eenmalig = 0, maand = 0, overleg = false;
    stappen.forEach(function (s) {
      var ids = s.keuze === 'een' ? (gekozen[s.id] ? [gekozen[s.id]] : []) : Object.keys(gekozen[s.id]).filter(function (k) { return gekozen[s.id][k]; });
      ids.forEach(function (id) {
        var o = optie(s.id, id), bedrag = '', e = 0, m = 0;
        if (o.overleg) { overleg = true; bedrag = 'in overleg'; }
        else if (o.perPagina) { var p = paginaTotaal(); e = o.perPagina * p; bedrag = euro(e); }
        else if (o.maand != null) { m = o.maand; bedrag = m ? euro(m) + ' p/m' : '€ 0'; }
        else { e = o.prijs; bedrag = euro(e); }
        eenmalig += e; maand += m;
        regels.push({ naam: o.naam + (o.perPagina ? ' (' + paginaTotaal() + ' pagina\'s)' : ''), bedrag: bedrag });
      });
      if (s.extraPaginas && gekozen.extraPaginas > 0) {
        var x = s.extraPaginas.prijs * gekozen.extraPaginas;
        eenmalig += x;
        regels.push({ naam: gekozen.extraPaginas + ' extra pagina' + (gekozen.extraPaginas > 1 ? '\'s' : ''), bedrag: euro(x) });
      }
    });
    return { regels: regels, eenmalig: eenmalig, maand: maand, overleg: overleg };
  }

  function kaart(s, o) {
    var meer = s.keuze === 'meer';
    var aan = meer ? !!gekozen[s.id][o.id] : gekozen[s.id] === o.id;
    var lab = document.createElement('label');
    lab.className = 'calc-optie' + (aan ? ' aan' : '');
    lab.innerHTML =
      '<input type="' + (meer ? 'checkbox' : 'radio') + '" name="' + s.id + '" value="' + o.id + '"' + (aan ? ' checked' : '') + '>' +
      '<span class="calc-vink" aria-hidden="true"></span>' +
      '<span class="calc-tekst"><span class="calc-naam"></span><span class="calc-uitleg"></span></span>' +
      '<span class="calc-prijs"></span>';
    lab.querySelector('.calc-naam').textContent = o.naam;
    if (o.populair) {
      var b = document.createElement('span'); b.className = 'calc-badge'; b.textContent = 'Meest gekozen';
      lab.querySelector('.calc-naam').appendChild(b);
    }
    lab.querySelector('.calc-uitleg').textContent = o.tekst;
    lab.querySelector('.calc-prijs').textContent = prijsLabel(o);
    lab.querySelector('input').addEventListener('change', function (e) {
      if (meer) gekozen[s.id][o.id] = e.target.checked; else gekozen[s.id] = o.id;
      tekenStap(); tekenOverzicht();
    });
    return lab;
  }

  function tekenStap() {
    var vak = $('#calc-stap');
    vak.innerHTML = '';
    // voortgang
    var balk = $('#calc-voortgang');
    balk.style.setProperty('--p', ((huidig + 1) / totaalStappen * 100).toFixed(1) + '%');
    $('#calc-teller').textContent = 'Stap ' + (huidig + 1) + ' van ' + totaalStappen;
    var namen = root.querySelectorAll('.calc-stapnaam');
    for (var i = 0; i < namen.length; i++) {
      namen[i].classList.toggle('actief', i === huidig);
      namen[i].classList.toggle('klaar', i < huidig);
    }

    var form = $('#calc-gegevens');
    if (huidig < stappen.length) {
      form.hidden = true;
      var s = stappen[huidig];
      var h = document.createElement('h2'); h.className = 'calc-titel'; h.textContent = s.titel; h.tabIndex = -1;
      var p = document.createElement('p'); p.className = 'calc-intro'; p.textContent = s.uitleg + (s.keuze === 'meer' ? ' Je kunt meerdere dingen kiezen.' : '');
      vak.appendChild(h); vak.appendChild(p);
      var lijst = document.createElement('div'); lijst.className = 'calc-lijst';
      lijst.setAttribute('role', s.keuze === 'een' ? 'radiogroup' : 'group');
      lijst.setAttribute('aria-label', s.titel);
      s.opties.forEach(function (o) { lijst.appendChild(kaart(s, o)); });
      if (s.extraPaginas) lijst.appendChild(teller(s.extraPaginas));
      vak.appendChild(lijst);
      var fout = document.createElement('p'); fout.className = 'form-error'; fout.id = 'calc-fout'; fout.hidden = true;
      vak.appendChild(fout);
    } else {
      form.hidden = false;
    }
    $('#calc-terug').hidden = huidig === 0;
    $('#calc-verder').hidden = huidig >= stappen.length;
    $('#calc-verder').textContent = huidig === stappen.length - 1 ? 'Naar je gegevens →' : 'Volgende →';
  }

  function teller(cfg) {
    var rij = document.createElement('div'); rij.className = 'calc-optie calc-teller-rij' + (gekozen.extraPaginas ? ' aan' : '');
    rij.innerHTML = '<span class="calc-tekst"><span class="calc-naam"></span><span class="calc-uitleg"></span></span>' +
      '<span class="calc-aantal"><button type="button" aria-label="Eén pagina minder">−</button><output aria-live="polite"></output><button type="button" aria-label="Eén pagina meer">+</button></span>' +
      '<span class="calc-prijs"></span>';
    rij.querySelector('.calc-naam').textContent = cfg.naam;
    rij.querySelector('.calc-uitleg').textContent = cfg.tekst;
    rij.querySelector('.calc-prijs').textContent = euro(cfg.prijs) + ' per stuk';
    rij.querySelector('output').textContent = gekozen.extraPaginas;
    var knoppen = rij.querySelectorAll('button');
    knoppen[0].disabled = gekozen.extraPaginas <= 0;
    knoppen[1].disabled = gekozen.extraPaginas >= cfg.max;
    knoppen[0].addEventListener('click', function () { gekozen.extraPaginas = Math.max(0, gekozen.extraPaginas - 1); tekenStap(); tekenOverzicht(); root.querySelector('.calc-aantal button').focus(); });
    knoppen[1].addEventListener('click', function () { gekozen.extraPaginas = Math.min(cfg.max, gekozen.extraPaginas + 1); tekenStap(); tekenOverzicht(); root.querySelectorAll('.calc-aantal button')[1].focus(); });
    return rij;
  }

  function tekenOverzicht() {
    var r = bereken();
    var lijst = document.getElementById('calc-regels');
    lijst.innerHTML = '';
    if (!r.regels.length) {
      var leeg = document.createElement('li'); leeg.className = 'calc-leeg'; leeg.textContent = 'Nog geen keuzes gemaakt';
      lijst.appendChild(leeg);
    }
    r.regels.forEach(function (x) {
      var li = document.createElement('li');
      var a = document.createElement('span'); a.textContent = x.naam;
      var b = document.createElement('span'); b.textContent = x.bedrag;
      li.appendChild(a); li.appendChild(b); lijst.appendChild(li);
    });
    document.getElementById('calc-eenmalig').textContent = euro(r.eenmalig);
    document.getElementById('calc-maand').textContent = euro(r.maand) + ' p/m';
    document.getElementById('calc-overleg').hidden = !r.overleg;
    var mini = document.getElementById('calc-mini-totaal');
    if (mini) mini.textContent = euro(r.eenmalig) + (r.maand ? ' + ' + euro(r.maand) + ' p/m' : '');
    // knipper het totaal even bij een wijziging
    var t = document.getElementById('calc-eenmalig');
    t.classList.remove('flits'); void t.offsetWidth; t.classList.add('flits');
  }

  function naarStap(n) {
    huidig = n; tekenStap();
    var top = root.getBoundingClientRect().top + window.pageYOffset - 20;
    if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
    var focus = huidig < stappen.length ? root.querySelector('.calc-titel') : document.getElementById('calc-naam');
    if (focus) focus.focus({ preventScroll: true });
  }

  $('#calc-verder').addEventListener('click', function () {
    var s = stappen[huidig];
    if (s.keuze === 'een' && !gekozen[s.id]) {
      var f = document.getElementById('calc-fout');
      f.textContent = s.id === 'soort' ? 'Kies eerst wat voor website je wilt.' : 'Maak een keuze om verder te gaan.';
      f.hidden = false; return;
    }
    naarStap(huidig + 1);
  });
  $('#calc-terug').addEventListener('click', function () { naarStap(huidig - 1); });
  var stapknoppen = root.querySelectorAll('.calc-stapnaam');
  for (var i = 0; i < stapknoppen.length; i++) {
    (function (n) {
      stapknoppen[n].addEventListener('click', function () {
        if (n > 0 && !gekozen.soort) { naarStap(0); var f = document.getElementById('calc-fout'); f.textContent = 'Kies eerst wat voor website je wilt.'; f.hidden = false; return; }
        if (n === totaalStappen - 1 && !gekozen.onderhoud) gekozen.onderhoud = 'zorgeloos';
        naarStap(n);
      });
    })(i);
  }

  // Versturen: komt bij Deekman binnen als contactbericht met het volledige overzicht
  var form = document.getElementById('calc-gegevens');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fout = document.getElementById('calc-verzendfout');
    fout.hidden = true;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var r = bereken();
    var tekst = 'OFFERTE-AANVRAAG VIA DE PRIJSCALCULATOR\n\n' +
      r.regels.map(function (x) { return '• ' + x.naam + ': ' + x.bedrag; }).join('\n') +
      '\n\nIndicatie eenmalig: ' + euro(r.eenmalig) + ' (excl. btw)' +
      '\nIndicatie per maand: ' + euro(r.maand) + ' (excl. btw)' +
      (r.overleg ? '\nLet op: een of meer onderdelen in overleg.' : '');
    var tel = form.telefoon.value.trim();
    var opm = form.opmerking.value.trim();
    if (tel) tekst += '\n\nTelefoon: ' + tel;
    if (opm) tekst += '\n\nOpmerking:\n' + opm;
    var data = {
      naam: form.naam.value.trim(), bedrijf: form.bedrijf.value.trim(), email: form.email.value.trim(),
      onderwerp: 'Offerte-aanvraag (calculator) – ' + euro(r.eenmalig), bericht: tekst,
      website: DE.honeypot ? DE.honeypot(form) : ''
    };
    if (!DE.send) { fout.textContent = 'Versturen lukt nu niet. Mail ons op info@deekmanenterprises.com.'; fout.hidden = false; return; }
    if (DE.busy) DE.busy(form, true, 'Versturen…');
    DE.send('contact', data).then(function () {
      form.hidden = true;
      document.getElementById('calc-knoppen').hidden = true;
      var ok = document.getElementById('calc-bedankt');
      ok.hidden = false; ok.focus();
    }).catch(function (err) {
      if (DE.busy) DE.busy(form, false);
      fout.textContent = err && err.message === 'email' ? 'Dat e-mailadres lijkt niet te kloppen.' :
        err && err.message === 'rate' ? 'Je hebt net al iets verstuurd. Probeer het over een paar minuten opnieuw.' :
        'Versturen lukte niet. Probeer het opnieuw of mail naar info@deekmanenterprises.com.';
      fout.hidden = false;
    });
  });

  // Mobiel: knop in de balk onderin springt naar het overzicht
  var mini = document.getElementById('calc-mini-knop');
  if (mini) mini.addEventListener('click', function () {
    document.getElementById('calc-overzicht').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  tekenStap(); tekenOverzicht();
})();
