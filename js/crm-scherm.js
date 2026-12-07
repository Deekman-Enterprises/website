/* Deekman Enterprises — nagebouwd scherm van Deekman CRM (met voorbeeldgegevens).
   Gebruikt op Binnenkort (blok #crm) en in het demo-venster (js/app-demo.js).
   window.DE_CRM.scherm(weergave) geeft de HTML; weergave = vandaag | klantpuls | dagstart | pipeline.
   Een element met data-crm-scherm="vandaag" wordt automatisch gevuld en speelt af zodra het in beeld komt. */
(function () {
  var I = {
    vandaag: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',
    klantpuls: '<path d="M2 12h5l2-5 4 10 2-5h7"></path>',
    pipeline: '<rect x="3" y="4" width="4" height="16" rx="1"></rect><rect x="10" y="4" width="4" height="10" rx="1"></rect><rect x="17" y="4" width="4" height="6" rx="1"></rect>',
    relaties: '<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"></path><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.2.6 3.5 2.4 3.5 5.5"></path>',
    taken: '<rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 12l3 3 5-6"></path>',
    offertes: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><path d="M14 3v6h6M8 13h8M8 17h6"></path>',
    omzet: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path>',
    ai: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"></path><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"></path>',
    zoek: '<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }

  var MENU = [['vandaag', 'Vandaag'], ['klantpuls', 'Klantpuls', '3'], ['pipeline', 'Pipeline'], ['relaties', 'Relaties'], ['taken', 'Taken', '4'], ['offertes', 'Offertes'], ['omzet', 'Omzet']];

  function zijbalk(actief) {
    var m = MENU.map(function (x) {
      return '<span class="cd-menu' + (x[0] === actief ? ' actief' : '') + '">' + ic(x[0]) + '<b>' + x[1] + '</b>' + (x[2] ? '<em class="' + (x[0] === 'klantpuls' ? 'rood' : '') + '">' + x[2] + '</em>' : '') + '</span>';
    }).join('');
    return '<aside class="cd-zij"><div class="cd-logo"><span class="cd-de">DE</span><span><b>DEEKMAN</b><i>CRM</i></span></div>' + m +
      '<hr><span class="cd-menu' + (actief === 'ai' ? ' actief' : '') + '">' + ic('ai') + '<b>Puls AI</b></span>' +
      '<div class="cd-gebruiker"><span>TD</span><div><b>Thomas Deekman</b><i>Beheerder</i></div></div></aside>';
  }
  function top(titel) {
    return '<div class="cd-top"><div><b>' + titel + '</b><i>maandag 7 december</i></div><span class="cd-zoek">' + ic('zoek') + 'Zoek een relatie of vraag Puls AI</span><span class="cd-nieuw">+ Nieuwe relatie</span></div>';
  }

  // puls-lijn: vlak met pieken op contactmomenten
  function pulsLijn() {
    var pieken = [70, 118, 160, 232, 300, 338, 395, 452, 500, 548, 575], d = 'M0 52';
    pieken.forEach(function (x, i) {
      var h = i % 3 === 0 ? 14 : (i % 3 === 1 ? 22 : 8);
      d += ' L' + (x - 6) + ' 52 L' + (x - 3) + ' 52 L' + x + ' ' + h + ' L' + (x + 3) + ' 66 L' + (x + 6) + ' 52';
    });
    d += ' L600 52';
    return '<div class="cd-puls"><svg viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true"><line x1="200" y1="6" x2="200" y2="72"></line><line x1="470" y1="6" x2="470" y2="72"></line><path pathLength="1" d="' + d + '"></path></svg><span style="left:33.3%">nov</span><span style="left:78.3%">dec</span><span style="right:0">vandaag</span></div>';
  }
  function tel(n, pre) { return (pre || '') + '<span class="cd-tel" data-tot="' + n + '">' + n.toLocaleString('nl-NL') + '</span>'; }

  var RELATIES = [
    ['LW', 'Fysio Noord', 'Lisa de Wit · 12 dagen geen contact', 'Te laat', 'rood', '#C0392B'],
    ['MG', 'Hovenier Groen', 'Mark Groen · offerte 6 dagen geleden', 'Vandaag', 'oranje', '#B7791F'],
    ['SM', 'Kapsalon Mees', 'Sanne Mees · over 3 dagen', 'Binnenkort', 'blauw', '#3B5BDB'],
    ['AY', 'Bakkerij Zon', 'Ahmed Yilmaz · 4 dagen geleden', 'Op schema', 'groen', '#1D7A50']
  ];

  function vandaag(dagstart) {
    var contact = RELATIES.slice(0, 3).map(function (r, i) {
      return '<div class="cd-rij cd-in" style="--d:' + (0.9 + i * 0.15).toFixed(2) + 's"><span class="cd-av" style="background:' + r[5] + '">' + r[0] + '</span><div><b>' + r[1] + '</b><i>' + r[2] + '</i></div><em class="cd-st ' + r[4] + '">' + r[3] + '</em></div>';
    }).join('');
    var ds = dagstart
      ? '<div class="cd-ds-uit"><p class="cd-in" style="--d:.9s"><b>3 acties die vandaag het meest opleveren</b></p>' +
        '<p class="cd-in" style="--d:1.4s"><em class="cd-st rood">Hoog</em>Bel Lisa van Fysio Noord: 12 dagen stil</p>' +
        '<p class="cd-in" style="--d:1.9s"><em class="cd-st rood">Hoog</em>Volg de offerte van Hovenier Groen op (€ 1.240)</p>' +
        '<p class="cd-in" style="--d:2.4s"><em class="cd-st blauw">Normaal</em>Feliciteer Kapsalon Mees: 2 jaar klant</p></div>'
      : '<p class="cd-zacht">Laat Puls AI je dag samenvatten: wie je moet spreken, wat spoed heeft en wat er openstaat.</p>';
    return '<div class="cd-held cd-in" style="--d:.1s"><div class="cd-held-boven"><div><h3>Goedemiddag, Thomas</h3><p>3 relaties wachten op contact. Je hebt 4 taken voor vandaag en morgen.</p></div>' +
      '<div class="cd-cijfers"><div><b class="goud">' + tel(4820, '€ ') + '</b><i>terugkerend per maand</i></div><div><b>' + tel(3) + '</b><i>contact nodig</i></div><div><b>' + tel(12350, '€ ') + '</b><i>gewogen pipeline</i></div></div></div>' + pulsLijn() + '</div>' +
      '<div class="cd-raster"><div class="cd-kaart"><div class="cd-kop"><b>Neem contact op</b><span class="cd-knopje">Alles in Klantpuls</span></div>' + contact + '</div>' +
      '<div class="cd-kaart' + (dagstart ? ' cd-focus' : '') + '"><div class="cd-kop"><b><span class="goud">✦</span> Dagstart</b></div><i class="cd-zacht">maandag 7 december</i>' + ds +
      '<span class="cd-goudknop' + (dagstart ? ' cd-druk' : '') + '">' + (dagstart ? 'Dagstart gemaakt ✓' : 'Maak mijn dagstart') + '</span></div></div>' +
      '<div class="cd-raster"><div class="cd-kaart"><div class="cd-kop"><b>Spoed &amp; aandacht</b><span class="cd-knopje">AI-scan van alle relaties</span></div>' +
      '<div class="cd-melding cd-in" style="--d:1.3s"><em class="cd-st rood">Spoed</em><div><b>Fysio Noord wacht al 5 dagen op een reactie</b><i>Bel vandaag nog terug</i></div></div>' +
      '<div class="cd-melding cd-in" style="--d:1.5s"><em class="cd-st oranje">Aandacht</em><div><b>Offerte OFF-2026-014 verloopt over 2 dagen</b><i>Bel de klant voordat de offerte verloopt</i></div></div></div>' +
      '<div class="cd-kaart"><div class="cd-kop"><b>Jouw taken</b><span class="cd-knopje">Alle taken</span></div>' +
      '<div class="cd-taak cd-in cd-afvink" style="--d:1.4s"><span></span>Hovenier Groen nabellen<em>vandaag</em></div>' +
      '<div class="cd-taak cd-in" style="--d:1.55s"><span></span>Teksten ophalen bij Bakkerij Zon<em class="rood">te laat</em></div>' +
      '<div class="cd-taak cd-in" style="--d:1.7s"><span></span>Kick-off met Kapsalon Mees<em>morgen</em></div></div></div>';
  }

  function strook(laat) {
    var s = '';
    for (var i = 0; i < 30; i++) {
      var c = (i % 7 === 2 || i % 11 === 5) ? 'contact' : '';
      if (laat && i > 25) c = 'stil';
      s += '<i class="' + c + '"></i>';
    }
    return '<span class="cd-strook">' + s + '</span>';
  }
  function klantpuls() {
    var rijen = RELATIES.map(function (r, i) {
      var eerste = i === 0;
      return '<div class="cd-kp-rij cd-in' + (eerste ? ' cd-kp-actie' : '') + '" style="--d:' + (0.3 + i * 0.15).toFixed(2) + 's"><span class="cd-av" style="background:' + r[5] + '">' + r[0] + '</span><div class="cd-kp-naam"><b>' + r[1] + '</b><i>' + r[2] + '</i></div>' + strook(eerste) +
        (eerste ? '<span class="cd-st-wissel"><em class="cd-st rood">Te laat</em><em class="cd-st groen">Op schema</em></span><span class="cd-knopje cd-gehad">✓ Contact gehad</span>' : '<em class="cd-st ' + r[4] + '">' + r[3] + '</em>') + '</div>';
    }).join('');
    return '<div class="cd-band cd-in" style="--d:.1s"><div><b class="rood">1</b><i>te laat</i></div><div><b class="oranje">1</b><i>vandaag</i></div><div><b>2</b><i>deze week</i></div><div><b>1</b><i>afkoelend</i></div></div>' +
      '<div class="cd-kaart"><div class="cd-kop"><b>Contact nodig</b><span class="cd-filters"><em class="aan">Contact nodig</em><em>Deze week</em><em>Afkoelend</em><em>Alle</em></span></div>' + rijen + '</div>';
  }

  function pipeline() {
    function k(n, s, b, extra) { return '<div class="cd-pk ' + (extra || '') + '"><b>' + n + '</b><i>' + s + '</i><em>' + b + '</em></div>'; }
    var kol = [
      ['Lead', '2', k('Fysio Noord', 'Website + SEO', '€ 1.580') + k('Bakkerij Zon', 'Webshop', '€ 1.495')],
      ['Contact', '1', k('Café De Brug', 'Onepager', '€ 295')],
      ['Offerte', '1', k('Studio Licht', 'Logo + website', '€ 744')],
      ['Gewonnen', '2', k('Hovenier Groen', 'Bedrijfswebsite + SEO', '€ 1.240', 'cd-verhuis') + k('Kapsalon Mees', 'Zorgeloos onderhoud', '€ 25 p/m')]
    ].map(function (c, i) {
      return '<div class="cd-kol cd-in" style="--d:' + (0.1 + i * 0.1).toFixed(2) + 's"><div class="cd-kol-kop"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>' + c[2] + '</div>';
    }).join('');
    return '<div class="cd-pipe-boven cd-in" style="--d:.1s"><span>Gewogen pipeline <b>€ <span class="cd-tel" data-tot="12350">12.350</span></b></span><span>Gewonnen deze maand <b class="goud">€ <span class="cd-tel" data-tot="4820">4.820</span></b></span></div><div class="cd-pipe">' + kol + '</div>';
  }

  var TITELS = { vandaag: 'Vandaag', dagstart: 'Vandaag', klantpuls: 'Klantpuls', pipeline: 'Pipeline' };
  function scherm(weergave) {
    var inhoud = weergave === 'klantpuls' ? klantpuls() : weergave === 'pipeline' ? pipeline() : vandaag(weergave === 'dagstart');
    var menu = weergave === 'dagstart' ? 'vandaag' : weergave;
    return '<div class="cd-c"><div class="cd cd-w-' + weergave + '" aria-hidden="true">' + zijbalk(menu) + '<div class="cd-hoofd">' + top(TITELS[weergave]) + '<div class="cd-pagina">' + inhoud + '</div></div></div></div>';
  }

  var stil = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function speel(root) {
    var cd = root.querySelector('.cd') || root;
    cd.classList.add('speel');
    Array.prototype.forEach.call(cd.querySelectorAll('.cd-tel'), function (el) {
      var tot = +el.getAttribute('data-tot');
      if (stil) return;
      var t0 = null; el.textContent = '0';
      function f(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0 - 300) / 1400);
        if (p < 0) p = 0;
        el.textContent = Math.round(tot * (1 - Math.pow(1 - p, 3))).toLocaleString('nl-NL');
        if (p < 1 && el.isConnected) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    });
  }

  window.DE_CRM = { scherm: scherm, speel: speel };

  // Op de pagina: vullen en afspelen zodra het in beeld komt
  Array.prototype.forEach.call(document.querySelectorAll('[data-crm-scherm]'), function (el) {
    el.innerHTML = scherm(el.getAttribute('data-crm-scherm'));
    if (stil || !('IntersectionObserver' in window)) { el.querySelector('.cd').classList.add('speel'); return; }
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { speel(el); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
  });
})();
