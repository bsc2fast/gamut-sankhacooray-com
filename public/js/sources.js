// Sources: what the scale data rests on. REFS is the numbered reference list
// (every DOI checked against Crossref, every URL loaded); KNOW is one card per
// fact, citing REFS by id. `fix` marks a card where the data was corrected.
// `guess: true` marks a "What is still a guess" card. See docs/SOURCES.md.

const W = 'https://en.wikipedia.org/wiki/';
const MW = 'https://www.maqamworld.com/en/maqam/';

export const REFS = [
  { id: 'melakarta', cite: 'Wikipedia. Melakarta (table of the 72 parent ragas, chakras and their rules).', url: W + 'Melakarta' },
  { id: 'thaat', cite: 'Wikipedia. Thaat (Bhatkhande’s ten parent scales and the ragas that do not fit).', url: W + 'Thaat' },
  { id: 'lalit', cite: 'Wikipedia. Lalit (raga).', url: W + 'Lalit_(raga)' },
  { id: 'bauli', cite: 'Wikipedia. Bauli (raga).', url: W + 'Bauli_(raga)' },
  { id: 'abheri', cite: 'Wikipedia. Abheri.', url: W + 'Abheri' },
  { id: 'darbari', cite: 'Wikipedia. Darbari Kanada.', url: W + 'Darbari_Kanada' },
  { id: 'malhar', cite: 'Wikipedia. Miyan ki Malhar.', url: W + 'Miyan_ki_Malhar' },
  { id: 'jaijai', cite: 'Wikipedia. Jaijaivanti.', url: W + 'Jaijaivanti' },
  { id: 'desh', cite: 'Wikipedia. Desh (raga).', url: W + 'Desh_(raga)' },
  { id: 'hamsa', cite: 'Wikipedia. Hamsadhvani.', url: W + 'Hamsadhvani' },
  { id: 'marcus', cite: 'Marcus S. The interface between theory and practice: intonation in Arab music. <i>Asian Music</i>. 1993;24(2):39. doi:10.2307/834466', url: 'https://doi.org/10.2307/834466' },
  { id: 'mw-rast', cite: 'Maqam World. Maqam Rast.', url: MW + 'rast.php' },
  { id: 'mw-bayati', cite: 'Maqam World. Maqam Bayati.', url: MW + 'bayati.php' },
  { id: 'mw-hijaz', cite: 'Maqam World. Maqam Hijaz.', url: MW + 'hijaz.php' },
  { id: 'mw-nahawand', cite: 'Maqam World. Maqam Nahawand.', url: MW + 'nahawand.php' },
  { id: 'mw-shawq', cite: 'Maqam World. Maqam Shawq Afza.', url: MW + 'shawq_afza.php' },
  { id: 'mw-athar', cite: 'Maqam World. Maqam Athar Kurd.', url: MW + 'athar_kurd.php' },
  { id: 'poorhaydari', cite: 'Poorhaydari K. Empirical evaluation of intervals and fretting systems in Persian art music. <i>Analytical Approaches to World Music</i>. 2023;11(2).', url: 'https://journal.iftawm.org/previous/poorhaydari/' },
  { id: 'dastgah', cite: 'Wikipedia. Dastgah (the seven dastgahs and their avaz).', url: W + 'Dastgah' },
  { id: 'persian', cite: 'Wikipedia. Persian scale.', url: W + 'Persian_scale' },
  { id: 'perlman', cite: 'Perlman M, Krumhansl CL. An experimental study of internal interval standards in Javanese and Western musicians. <i>Music Perception</i>. 1996;14(2):95–116. doi:10.2307/40285714', url: 'https://doi.org/10.2307/40285714' },
  { id: 'garzoli2015', cite: 'Garzoli J. The myth of equidistance in Thai tuning. <i>Analytical Approaches to World Music</i>. 2015;4(2).', url: 'https://journal.iftawm.org/previous/vol4no2/garzoli/' },
  { id: 'garzoli2020', cite: 'Garzoli J. Competing epistemologies of tuning, intonation and melody in the performance of Thai classical music on non-fixed-pitch instruments. <i>Journal of Social Issues in Southeast Asia</i>. 2020;35(3):407–436. doi:10.1355/sj35-3a', url: 'https://doi.org/10.1355/sj35-3a' },
  { id: 'weisser', cite: 'Weisser S, Falceto F. Investigating qәñәt in Amhara secular music: an acoustic and historical study. <i>Annales d’Éthiopie</i>. 2013;28(1):299–322. doi:10.3406/ethio.2013.1539', url: 'https://doi.org/10.3406/ethio.2013.1539' },
  { id: 'pevar', cite: 'Pevar SG. Notes to <i>Gambian Griot Kora Duets</i>. Folkways Records FW 8514; 1979 (Smithsonian Folkways reissue 2019).', url: 'https://folkways-media.si.edu/docs/folkways/artwork/FW08514.pdf' },
  { id: 'mbira', cite: 'Wikipedia. Mbira (tunings).', url: W + 'Mbira' },
  { id: 'hirajoshi', cite: 'Wikipedia. Hirajōshi scale.', url: W + 'Hiraj%C5%8Dshi_scale' },
  { id: 'iwato', cite: 'Wikipedia. Iwato scale.', url: W + 'Iwato_scale' },
  { id: 'tokita', cite: 'Tokita AM. Mode and scale, modulation and tuning in Japanese shamisen music: the case of kiyomoto narrative. <i>Ethnomusicology</i>. 1996;40(1):1. doi:10.2307/852434', url: 'https://doi.org/10.2307/852434' },
  { id: 'pentatonic', cite: 'Wikipedia. Pentatonic scale.', url: W + 'Pentatonic_scale' },
  { id: 'epfl', cite: 'Digital and Cognitive Musicology Lab, EPFL. Tong Yun San Gong: a step-by-step demonstration of the evolution of the Chinese heptatonic scales. 2021.', url: 'https://www.epfl.ch/labs/dcml/tong-yun-san-gong-a-step-by-step-demonstration-of-the-evolution-of-chinese-heptatonic-scales/' },
  { id: 'weisethaunet', cite: 'Weisethaunet H. Is there such a thing as the ‘blue note’? <i>Popular Music</i>. 2001;20(1):99–116. doi:10.1017/S0261143001001337', url: 'https://doi.org/10.1017/S0261143001001337' },
  { id: 'kubik', cite: 'Kubik G. <i>Africa and the Blues</i>. University Press of Mississippi. doi:10.2307/j.ctt2tvgcn', url: 'https://doi.org/10.2307/j.ctt2tvgcn' },
  { id: 'burke', cite: 'Burke R. “That awkward scale”: Verdi, Puccini, and the scala enigmatica. <i>Music Theory Online</i>. 2015;21(2). doi:10.30535/mto.21.2.1', url: 'https://doi.org/10.30535/mto.21.2.1' },
  { id: 'malin', cite: 'Malin Y, Shanahan D. Modes in klezmer music: a corpus study based on Beregovski’s Jewish Instrumental Folk Music. <i>Music Theory Online</i>. 2025;31(3). doi:10.30535/mto.31.3.4', url: 'https://doi.org/10.30535/mto.31.3.4' },
  { id: 'ukrdorian', cite: 'Wikipedia. Ukrainian Dorian scale.', url: W + 'Ukrainian_Dorian_scale' },
  { id: 'messiaen', cite: 'Wikipedia. Mode of limited transposition.', url: W + 'Mode_of_limited_transposition' },
];

export const KNOW = [
  // India
  { topic: 'India', title: '72 parent scales', value: '72', text: 'Each melakarta keeps Sa and Pa, one Ma, one of six Re–Ga pairs and one of six Dha–Ni pairs: 2 × 6 × 6 = 72. Numbers 1–36 use shuddha Ma, 37–72 prati Ma.', refs: ['melakarta'] },
  { topic: 'India', title: 'Who named them', value: '17th c.', text: 'Venkatamakhin set out 72 melas in the 17th century. Today’s names, Kanakangi to Rasikapriya, come from a later, more regular scheme credited to Govindacharya.', refs: ['melakarta'] },
  { topic: 'India', title: 'Ten thaats', value: '10', text: 'Bhatkhande sorted North Indian ragas into ten parent scales in the early 20th century. Many ragas fit none of them: Jaijaiwanti, Kirwani, Charukeshi, Ahir Bhairav.', refs: ['thaat'] },
  { topic: 'India', title: 'Lalit', value: 'komal Dha', text: 'Lalit is usually sung with komal Dha; the app had shuddha Dha. The Gwalior tradition and dhrupad singers use shuddha Dha, a real variant.', refs: ['lalit'], fix: 'Notes corrected' },
  { topic: 'India', title: 'Bauli', value: '6 notes', text: 'Bauli rises on five notes and brings in Ni on the way down. The app draws a raga’s full note set, so Ni was added.', refs: ['bauli'], fix: 'Notes corrected' },
  { topic: 'India', title: 'Abheri', value: 'D1 · D2', text: 'Abheri now falls through D2, like Kharaharapriya. Older books and Dikshitar use D1, so its parent is disputed.', refs: ['abheri'], fix: 'Note added' },
  { topic: 'India', title: 'Stories', value: '', text: 'Tansen is tied to Darbari and Miyan ki Malhar by later tradition, not 16th-century records. Unsourced lines on the Guru Granth Sahib, film favourites and dates were cut.', refs: ['darbari', 'malhar', 'jaijai', 'hamsa'], fix: 'Wording corrected' },
  { topic: 'India', title: 'What is still a guess', value: '', text: 'Times of day follow common practice, and sources differ (Desh: late evening or past midnight). A janya raga can fit several melakartas; the usual parent is shown.', refs: ['desh', 'thaat'], guess: true },

  // Arabic & Persian
  { topic: 'Maqam · Dastgah', title: 'Quarter tones are a grid', value: '≈ 50¢', text: 'Arab theory notates maqamat on 24 steps per octave, and the wheel draws them there. Real intonation moves off that grid by maqam, school and mood.', refs: ['marcus', 'mw-rast'] },
  { topic: 'Maqam · Dastgah', title: 'Built from blocks', value: 'jins', text: 'Hijaz puts Nahawand or Rast on its 4th. Nahawand takes Hijaz or Kurd on top, so it matches harmonic or natural minor.', refs: ['mw-hijaz', 'mw-nahawand'], fix: 'Note corrected' },
  { topic: 'Maqam · Dastgah', title: 'Rast and Bayati', value: '', text: 'Both are among the most common maqamat. The lines calling Rast the “head” maqam and Bayati the Turkish Uşşak could not be sourced and were removed.', refs: ['mw-rast', 'mw-bayati'], fix: 'Wording corrected' },
  { topic: 'Maqam · Dastgah', title: 'Koron is not a quarter tone', value: '120–180¢', text: 'Measured Persian neutral seconds run from about 120 to 180 cents; Farhat proposed means near 135 and 160. The app’s 150-cent step is a midpoint.', refs: ['poorhaydari'], fix: 'Wording corrected' },
  { topic: 'Maqam · Dastgah', title: 'Seven dastgahs', value: '7', text: 'Bayat-e Esfahan is an avaz of Homayun, not a dastgah of its own. Shur and Mahur are both called mothers of the dastgahs.', refs: ['dastgah'], fix: 'Note corrected' },
  { topic: 'Maqam · Dastgah', title: 'The “Persian” scale', value: '', text: 'A Western scale-book name, not a Persian mode. Its origin line now says so. It shares its notes with raga Lalit.', refs: ['persian', 'lalit'], fix: 'Label corrected' },
  { topic: 'Maqam · Dastgah', title: 'Shawq Afza, Athar Kurd', value: '', text: 'Shawq Afza is Ajam with Hijaz on the 5th; Athar Kurd has Hijazkar above. Both 12-tone shapes check out.', refs: ['mw-shawq', 'mw-athar'] },
  { topic: 'Maqam · Dastgah', title: 'What is still a guess', value: '', text: 'Karcığar uses Turkish comma steps, rounded here to quarter tones. Moods like Saba “sad” or Homayoun “regal” are common descriptions, not findings.', refs: [], guess: true },

  // Asia & Africa
  { topic: 'Asia · Africa', title: 'Pelog and slendro', value: 'not 12-tone', text: 'Javanese musicians hold inner standards for pelog and slendro, but intonation varies widely. The cents here are one gamelan’s, not a norm.', refs: ['perlman'] },
  { topic: 'Asia · Africa', title: 'Thai seven-equal', value: '≈ 171¢', text: 'The equal-step idea goes back to Ellis in 1885. Later work finds no reliable data for it, and singers and fiddlers don’t play it; the app calls it a model.', refs: ['garzoli2015', 'garzoli2020'], fix: 'Wording corrected' },
  { topic: 'Asia · Africa', title: 'Four qenet', value: '1960s', text: 'Since the 1960s, writers have taught Amhara music as four tempered pentatonic qenet. Recordings back to 1939 question that neat picture, and rural azmaris don’t know it.', refs: ['weisser'], fix: 'Wording corrected' },
  { topic: 'Asia · Africa', title: 'Kora tunings', value: '4', text: 'Tomora Ba is probably the oldest. Hardino and Tomora Mesengo widen or narrow two of its steps, and Sauta is Hardino with a raised 4th. Hardino is almost Western major.', refs: ['pevar'], fix: 'Note corrected' },
  { topic: 'Asia · Africa', title: 'Hirajoshi', value: '3 versions', text: 'Scale books give three note sets for hirajoshi; the app uses C D E♭ G A♭. All are Western readings of a koto tuning.', refs: ['hirajoshi'], fix: 'Note corrected' },
  { topic: 'Asia · Africa', title: 'Japanese names', value: '', text: 'The Amaterasu cave story behind “Iwato” and the male/female labels for ryo and ritsu could not be sourced and were removed. Japanese theory builds on small note groups, not octave scales.', refs: ['iwato', 'tokita'], fix: 'Wording corrected' },
  { topic: 'Asia · Africa', title: 'Chinese degrees', value: '5 + 2', text: 'Gong, shang, jue, zhi and yu are the five degrees; glosses like “merchant” were dropped. Seven-note modes add degrees such as He, Zhong, Run and Biangong.', refs: ['pentatonic', 'epfl'], fix: 'Wording corrected' },
  { topic: 'Asia · Africa', title: 'What is still a guess', value: '', text: 'Degung, selisir and the Chinese seven-note scales are 12-tone sketches. Chopi equal steps and the mbira’s neutral 3rd and 6th come from descriptions; mbira tunings vary by maker.', refs: ['mbira'], guess: true },

  // Europe, blues, theory
  { topic: 'Europe · Blues', title: 'Blue notes', value: 'debated', text: 'Writers mix two ideas: a pitch, a bent 3rd or 7th, and a blue feel. The neutral 3rd and harmonic 7th drawn here are one model.', refs: ['weisethaunet'], fix: 'Wording corrected' },
  { topic: 'Europe · Blues', title: 'Roots of the blues', value: '', text: 'Kubik traces many blues traits to the western and central Sudanic belt of West Africa, carried into African American song.', refs: ['kubik'], fix: 'Wording corrected' },
  { topic: 'Europe · Blues', title: 'Enigmatic scale', value: '1888', text: 'Adolfo Crescentini posed it as a puzzle in the Gazzetta musicale di Milano in 1888. Verdi wrote an Ave Maria on it in 1889.', refs: ['burke'], fix: 'History corrected' },
  { topic: 'Europe · Blues', title: 'Freygish', value: '21 of 78', text: 'In Beregovski’s collection, 21 of 78 freylekhs dance tunes are in freygish. “A quarter of the old repertoire” was narrowed to that.', refs: ['malin'], fix: 'Number corrected' },
  { topic: 'Europe · Blues', title: 'Raised-4th mode', value: '', text: 'It goes by Mi Sheberach, Altered Dorian and Ukrainian Dorian, and is common in klezmer. “Romanian minor” was dropped as a name.', refs: ['ukrdorian', 'malin'], fix: 'Name corrected' },
  { topic: 'Europe · Blues', title: 'Romanian major', value: '', text: 'It is not a mode of Hungarian major: their step patterns differ, and the app’s own matcher finds no shared rotation.', refs: [], fix: 'Claim removed' },
  { topic: 'Europe · Blues', title: 'Messiaen modes', value: '7', text: 'Modes 3 to 7 match their step patterns. Mode 3 repeats every major 3rd; modes 4 to 7 every tritone.', refs: ['messiaen'] },
  { topic: 'Europe · Blues', title: 'What is still a guess', value: '', text: 'Greek dromoi (Pireotikos, Houzam), bebop scales and the jazz chord-scales follow teaching books, not checked research. Mood words are descriptions.', refs: [], guess: true },
];

const TOPICS = [...new Set(KNOW.map(k => k.topic)), 'References'];
const esc = s => s.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
const refNo = id => REFS.findIndex(r => r.id === id) + 1;

export function Sources(root) {
  const el = id => root.querySelector(id);
  const topicsEl = el('.src-topics'), body = el('.src-body'), pager = el('.src-pager'), card = el('.src-card');
  let topic = TOPICS[0], page = 0, pages = 1;

  function items() {
    if (topic === 'References') return REFS.map((r, i) =>
      `<a class="src-ref" href="${r.url}" target="_blank" rel="noopener" title="${esc(r.cite)}"><b>${i + 1}.</b><span>${r.cite}</span></a>`);
    return KNOW.filter(k => k.topic === topic).map(k => {
      const cites = k.refs.filter(refNo).map(id => {
        const n = refNo(id), r = REFS[n - 1];
        return `<a class="src-cite" href="${r.url}" target="_blank" rel="noopener" title="${esc(r.cite)}">${n}</a>`;
      }).join('');
      return `<div class="src-fact${k.guess ? ' guess' : ''}"><div class="src-h"><h3>${k.title}</h3>${k.value ? `<span class="src-v">${k.value}</span>` : ''}</div>
        <p>${k.text}</p><div class="src-cites">${k.fix ? `<span class="src-fixed">${k.fix}</span>` : ''}${k.guess ? '<span class="src-guess">Still a guess</span>' : ''}${cites}</div></div>`;
    });
  }

  // As many cards as fit the body at its current size; the rest go to the next page.
  function perPage() {
    const cs = getComputedStyle(body);
    const cols = cs.gridTemplateColumns.split(' ').length;
    const rowH = parseFloat(cs.gridAutoRows), gap = parseFloat(cs.rowGap) || 0;
    const rows = Math.max(1, Math.floor((body.clientHeight + gap) / (rowH + gap)));
    return cols * rows;
  }

  function render() {
    topicsEl.innerHTML = TOPICS.map(t => `<button class="ptab${t === topic ? ' on' : ''}" role="tab" aria-selected="${t === topic}" data-t="${t}">${t}</button>`).join('');
    body.classList.toggle('refs', topic === 'References');
    const all = items();
    // Measure at the tallest the card may grow, then let it shrink to the page's cards.
    card.classList.add('measuring');
    const per = perPage();
    card.classList.remove('measuring');
    pages = Math.max(1, Math.ceil(all.length / per));
    page = Math.min(page, pages - 1);
    body.innerHTML = all.slice(page * per, page * per + per).join('');
    pager.innerHTML = pages > 1
      ? Array.from({ length: pages }, (_, i) => `<button class="src-dot${i === page ? ' on' : ''}" data-p="${i}" aria-label="Page ${i + 1} of ${pages}"></button>`).join('')
      : '';
  }

  topicsEl.onclick = e => { const b = e.target.closest('[data-t]'); if (b) { topic = b.dataset.t; page = 0; render(); } };
  pager.onclick = e => { const b = e.target.closest('[data-p]'); if (b) { page = +b.dataset.p; render(); } };
  let lastH = 0;
  new ResizeObserver(() => { if (!root.hidden && root.clientHeight !== lastH) { lastH = root.clientHeight; render(); } }).observe(root);

  return {
    open(on) { root.hidden = !on; if (on) render(); },
    get isOpen() { return !root.hidden; },
    // ←/→ topic, ↑/↓ page. Returns true when the key was used.
    key(k) {
      if (k === 'arrowleft' || k === 'arrowright') {
        const i = TOPICS.indexOf(topic) + (k === 'arrowright' ? 1 : -1);
        if (i >= 0 && i < TOPICS.length) { topic = TOPICS[i]; page = 0; render(); }
        return true;
      }
      if (k === 'arrowdown' || k === 'arrowup' || k === 'pagedown' || k === 'pageup') {
        const p = page + (k === 'arrowdown' || k === 'pagedown' ? 1 : -1);
        if (p >= 0 && p < pages) { page = p; render(); }
        return true;
      }
      return false;
    },
  };
}
