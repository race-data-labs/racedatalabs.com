// <rdl-mark variant="stacked|oneline" tagline size="120px">
// Port of the live racedatalabs.com DATA/データ glitch (random scramble bursts, magenta flash,
// jitter) into JetBrains Mono. CONCEPT PLACEHOLDER: production uses the brand-kit SVG bar.
(() => {
  const YELLOW = '#F2E71D', PINK = '#FF2E88', EN = 'DATA', JP = 'データ';
  const JUNK = 'ﾀﾞｰﾀABCD01<>/\\[]{}*#%&$アイウエオカキクケコサシスセソ';
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const pick = s => s[Math.floor(Math.random() * s.length)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let uid = 0;
  class RdlMark extends HTMLElement {
    connectedCallback() {
      if (this._init) return; this._init = true;
      const v = this.getAttribute('variant') || 'stacked';
      const size = this.getAttribute('size') || '96px';
      this.style.fontSize = size;
      const id = 'ko' + (uid++);
      const bar = `<span class="bar" style="width:${v === 'oneline' ? '2.75em' : '2.5em'};height:${v === 'oneline' ? '1.02em' : '.98em'}">
        <svg viewBox="0 0 250 98" preserveAspectRatio="none"><defs><mask id="${id}">
        <rect width="250" height="98" fill="#fff"/><g class="j"><text x="125" y="52" text-anchor="middle" dominant-baseline="central"
        font-family="JetBrains Mono, Noto Sans JP, monospace" font-weight="800" font-size="84" fill="#000">DATA</text></g></mask></defs>
        <rect class="s" width="250" height="98" fill="${YELLOW}" mask="url(#${id})"/></svg></span>`;
      this.innerHTML = v === 'oneline'
        ? `<span class="w">RACE</span>${bar}<span class="w">LABS</span>`
        : `<span class="w">RACE</span>${bar}<span class="w">LABS</span>${this.hasAttribute('tagline') ? '<span class="tag">CLEARANCE: CREW ONLY</span>' : ''}`;
      this.word = this.querySelector('text'); this.strip = this.querySelector('.s'); this.jit = this.querySelector('.j');
      this.current = EN;
      if (!reduce && !this.hasAttribute('static')) this.schedule();
    }
    setWord(t) {
      this.word.textContent = t;
      const jp = /[\u3040-\u30ff\uff66-\uff9f]/.test(t);
      this.word.setAttribute('font-family', jp ? 'Noto Sans JP, JetBrains Mono' : 'JetBrains Mono, Noto Sans JP');
      this.word.setAttribute('font-size', jp ? 70 : 84);
    }
    burst() {
      const target = this.current === EN ? JP : EN; const frames = Math.floor(rnd(5, 13)); let f = 0;
      const tick = setInterval(() => {
        this.setWord(Array.from({ length: Math.random() < .5 ? this.current.length : target.length }, () => pick(JUNK)).join(''));
        this.strip.setAttribute('fill', Math.random() < .45 ? PINK : YELLOW);
        this.jit.setAttribute('transform', `translate(${rnd(-12, 12).toFixed(1)},${rnd(-3, 3).toFixed(1)})`);
        if (++f >= frames) {
          clearInterval(tick); this.setWord(target); this.jit.setAttribute('transform', ''); this.current = target;
          if (Math.random() < .85) { this.strip.setAttribute('fill', PINK); setTimeout(() => this.strip.setAttribute('fill', YELLOW), rnd(9, 50)); }
          else this.strip.setAttribute('fill', YELLOW);
          this.schedule();
        }
      }, 25);
    }
    schedule() { setTimeout(() => this.burst(), rnd(this.current === JP ? 600 : 1200, 3200)); }
  }
  customElements.define('rdl-mark', RdlMark);
})();
