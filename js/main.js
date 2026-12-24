{
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Orbit kuantum di sekeliling logo. Bagian belakang orbit tertutup badan virus.
  const orbits = [{ tilt: -24, dur: 9 }, { tilt: 28, dur: 12 }];
  const rx = 288, ry = 84;
  $('orbit').innerHTML = `<defs><mask id="behind" maskUnits="userSpaceOnUse" x="-50" y="-50" width="700" height="650">
      <rect x="-50" y="-50" width="700" height="650" fill="#fff"/><circle cx="302" cy="280" r="215" fill="#000"/></mask></defs>` +
    orbits.map(o => {
      const half = sweep => `M${-rx} 0A${rx} ${ry} 0 0 ${sweep} ${rx} 0`;
      const place = `transform="translate(302 280) rotate(${o.tilt})"`;
      return `<g mask="url(#behind)"><path ${place} d="${half(1)}" fill="none" stroke="#a9cdf8" stroke-width="2" opacity=".5"/></g>
        <path ${place} d="${half(0)}" fill="none" stroke="#a9cdf8" stroke-width="2.5"/>
        <circle data-tilt="${o.tilt}" data-dur="${o.dur}" r="8" fill="#fff" stroke="#a9cdf8" stroke-width="4"/>`;
    }).join('');
  const electrons = [...$('orbit').querySelectorAll('circle[data-tilt]')];
  const moveElectrons = ms => electrons.forEach((el, i) => {
    const a = ms / 1000 / el.dataset.dur * 2 * Math.PI + 1 + i * 1.4;
    const t = el.dataset.tilt * Math.PI / 180;
    const x = rx * Math.cos(a), y = ry * Math.sin(a);
    const px = 302 + x * Math.cos(t) - y * Math.sin(t), py = 280 + x * Math.sin(t) + y * Math.cos(t);
    el.setAttribute('cx', px);
    el.setAttribute('cy', py);
    const hidden = y < 0 && Math.hypot(px - 302, py - 280) < 215;
    el.setAttribute('opacity', hidden ? 0 : 1);
  });
  moveElectrons(0);
  if (!calm) {
    let visible = true;
    const seen = new IntersectionObserver(e => { visible = e[0].isIntersecting; });
    seen.observe($('orbit'));
    const loop = ms => { if (visible) moveElectrons(ms); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  // Penampang virus
  $('parts').innerHTML = [
    ['Spike protein (S)', 'The key that attaches to the DPP4 receptor on airway cells.'],
    ['Envelope', 'A fatty layer that soap breaks apart. That is why handwashing works.'],
    ['RNA', 'About 30,000 genetic letters with the instructions for making more virus.'],
  ].map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('');

  const spikes = Array.from({ length: 16 }, (_, i) =>
    `<g transform="rotate(${i * 22.5} 260 270)"><path d="M253 105L250 66h20l-3 39z" fill="#b3060d"/>
     <path d="M240 66c-8-14 4-24 11-20 3-9 15-9 18 0 8-4 19 6 11 20-6 8-34 8-40 0z" fill="#ff3b30"/></g>`).join('');
  let rna = 'M165 270';
  for (let x = 165; x <= 355; x += 2) rna += `L${x} ${(270 + 48 * Math.sin((x - 165) / 11)).toFixed(1)}`;
  $('virion').innerHTML = `${spikes}
    <circle cx="260" cy="270" r="168" fill="#b3060d"/>
    <circle cx="260" cy="270" r="152" fill="#5c0308"/>
    <circle cx="260" cy="270" r="138" fill="#1c0204"/>
    <path d="${rna}" fill="none" stroke="#a9cdf8" stroke-width="7" stroke-linejoin="round"/>
    <g fill="#fff" text-anchor="middle"><text x="260" y="24">Spike protein (S)</text>
    <text x="260" y="200">RNA</text><text x="260" y="372">Envelope</text></g>
    <path d="M260 380v36" stroke="#fff" stroke-width="2"/>`;

  // Simulator satu qubit: keadaan disimpan sebagai vektor Bloch [x, y, z]
  const gates = {
    h: ([x, y, z]) => [z, -y, x],
    x: ([x, y, z]) => [x, -y, -z],
    z: ([x, y, z]) => [-x, -y, z],
  };
  let q = [0, 0, 1];
  const text = () => q[2] === 1 ? 'The qubit is definitely 0.'
    : q[2] === -1 ? 'The qubit is definitely 1.'
    : `Superposition, ${q[0] > 0 ? 'positive' : 'negative'} phase: 0 and 1 are equally likely, 50% each.`;
  const clearBars = () => [0, 1].forEach(i => { $('b' + i).style.width = 0; $('n' + i).textContent = '–'; });
  const draw = () => {
    const x = 130 + q[0] * 84, y = 130 - q[2] * 84;
    $('bloch').innerHTML = `<circle cx="130" cy="130" r="90" fill="#1c0204" stroke="#b3060d" stroke-width="3"/>
      <ellipse cx="130" cy="130" rx="90" ry="26" fill="none" stroke="#b3060d" stroke-width="2"/>
      <path d="M130 40v180" stroke="#b3060d" stroke-width="2"/>
      <path d="M130 130L${x} ${y}" stroke="#a9cdf8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="${x}" cy="${y}" r="10" fill="#a9cdf8"/>
      <g fill="#fff" font-size="20" font-weight="600" text-anchor="middle"><text x="130" y="26">0</text><text x="130" y="248">1</text></g>`;
    $('state').textContent = text();
  };
  const set = v => { q = v.map(n => n + 0); clearBars(); draw(); };
  for (const g of ['h', 'x', 'z']) $('gate-' + g).onclick = () => set(gates[g](q));
  $('reset').onclick = () => set([0, 0, 1]);
  $('measure').onclick = () => {
    const p1 = (1 - q[2]) / 2;
    let ones = 0;
    for (let i = 0; i < 100; i++) if (Math.random() < p1) ones++;
    [100 - ones, ones].forEach((n, i) => { $('b' + i).style.width = n + '%'; $('n' + i).textContent = n; });
  };
  set(gates.h(q));
}
