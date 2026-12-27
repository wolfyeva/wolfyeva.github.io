'use strict';
const byId = id => document.getElementById(id);

const overlay = document.querySelector('.layer');
overlay.hidden = false;
overlay.addEventListener('click', () => {
  const hidden = overlay.closest('figure').classList.toggle('bare');
  overlay.setAttribute('aria-pressed', String(!hidden));
});

// A two-case illustration of the interpreter's conditional evaluation rule.
const branch = byId('branch');
branch.hidden = false;
branch.addEventListener('click', () => {
  const chooseFirst = byId('condition').textContent === '#f';
  byId('condition').textContent = chooseFirst ? '#t' : '#f';
  byId('divide').classList.toggle('chosen', chooseFirst);
  byId('literal').classList.toggle('skipped', chooseFirst);
  byId('lisp-result').textContent = chooseFirst ? 'Division by zero.' : '17';
  branch.textContent = chooseFirst ? 'Try #f' : 'Try #t';
});

function parseRally(text) {
  const [header, ...lines] = text.trim().split(/\r?\n/);
  if (header !== 'Frame,Visibility,X,Y' || lines.length !== 61) throw Error('Unexpected sample');
  return lines.map((line, index) => {
    const [frame, visible, x, y] = line.split(',').map(Number);
    if (frame !== index || ![0, 1].includes(visible) || ![x,y].every(Number.isFinite)) {
      throw Error('Bad frame');
    }
    return {frame, visible, x, y};
  });
}

function explorer(rows) {
  const group = byId('track-data');
  const range = byId('frame');
  const play = byId('play');
  const status = byId('frame-status');
  const last = rows.length - 1;
  const svg = (tag, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    return group.appendChild(el);
  };
  // Fit the detected positions in the viewport with a single scale for both axes.
  const valid = rows.filter(r => r.visible);
  const xs = valid.map(r => r.x);
  const ys = valid.map(r => r.y);
  const midX = (Math.min(...xs) + Math.max(...xs)) / 2;
  const midY = (Math.min(...ys) + Math.max(...ys)) / 2;
  const scale = Math.min(416 / (Math.max(...xs) - Math.min(...xs)), 188 / (Math.max(...ys) - Math.min(...ys)));
  const positions = rows.map(r => r.visible
    ? [240 + (r.x - midX) * scale, 118 + (r.y - midY) * scale] : null);
  const path = i => positions.slice(0,i+1).map((p,j) =>
    p ? (positions[j-1] ? 'L' : 'M') + p.join(',') : '').join(' ');
  svg('path',{ d:path(last), stroke:'#7f9588', 'stroke-width':1.8, 'stroke-dasharray':'3 5' });
  const history = svg('path',{ stroke:'#c1fa66', 'stroke-width':2.3 });
  const points = positions.map(p => p && svg('circle',{cx:p[0],cy:p[1],r:2.6}));
  const halo = svg('circle',{r:14,stroke:'#c1fa66',fill:'#c1fa6628','stroke-width':1.3});
  const dot = svg('circle',{r:5,fill:'#c1fa66'});
  function render(i) {
    const row = rows[i];
    range.value = String(i);
    byId('frame-number').textContent = 'Frame ' + String(i).padStart(2, '0') + ' / ' + last;
    status.textContent = row.visible ? 'Detected' : 'No detection';
    status.classList.toggle('none', !row.visible);
    const xy = row.visible ? 'X ' + row.x + '  ·  Y ' + row.y : 'X —  ·  Y —';
    byId('xy').textContent = xy;
    range.setAttribute('aria-valuetext', 'Frame ' + i + ', ' + (row.visible ? xy : 'no detection'));
    history.setAttribute('d', path(i));
    points.forEach((point, j) => point?.setAttribute('fill', j<=i ? '#c1fa66' : '#799087'));
    for (const marker of [halo,dot]) {
      marker.setAttribute('visibility', row.visible ? 'visible' : 'hidden');
      if (row.visible) {
        marker.setAttribute('cx',positions[i][0]);
        marker.setAttribute('cy',positions[i][1]);
      }
    }
  }
  let timer = null;
  function stop() {
    clearInterval(timer);
    timer = null;
    play.setAttribute('aria-label','Play trajectory');
    play.querySelector('path').setAttribute('d','M5 3v14l12-7z');
  }
  function start() {
    if (+range.value >= last) render(0);
    play.setAttribute('aria-label','Pause trajectory');
    play.querySelector('path').setAttribute('d','M4 3h4v14H4zM12 3h4v14h-4z');
    timer = setInterval(() => {
      const i = Math.min(+range.value+1,last);
      render(i);
      if (i===last) stop();
    },130);
  }
  play.addEventListener('click', () => timer === null ? start() : stop());
  byId('replay').addEventListener('click', () => { stop(); render(0); });
  range.addEventListener('input', () => { stop(); render(+range.value); });
  byId('jump-frame').addEventListener('click', event => {
    event.preventDefault();
    stop();
    render(56);
    range.focus({preventScroll:true});
    document.querySelector('.tracker').scrollIntoView({block:'center'});
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  render(+range.value);
  byId('plot-fallback').hidden = true;
  byId('controls').hidden = false;
}
fetch('assets/rally_ball.csv')
  .then(response => { if (!response.ok) throw Error('Missing sample'); return response.text(); })
  .then(parseRally).then(explorer)
  .catch(() => { byId('frame-status').textContent = 'Preview unavailable'; });
