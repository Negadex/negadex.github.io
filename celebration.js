function initCelebration(reward) {
  const confetti = reward.querySelector('.confetti');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  reward.querySelector('.award-art').innerHTML = `
    <svg viewBox="0 0 360 292">
      <defs>
        <linearGradient id="gold">
          <stop stop-color="#bd680a"/><stop offset=".09" stop-color="#ffbd30"/>
          <stop offset=".23" stop-color="#fff6b4"/><stop offset=".43" stop-color="#ffcd4a"/>
          <stop offset=".64" stop-color="#ffb21b"/><stop offset=".84" stop-color="#c5740b"/>
          <stop offset=".96" stop-color="#ffdf6e"/><stop offset="1" stop-color="#fff2b4"/>
        </linearGradient>
        <linearGradient id="cup" x2="0" y2="1">
          <stop stop-color="#8c4200" stop-opacity=".76"/><stop offset=".22" stop-color="#ffc444" stop-opacity="0"/>
          <stop offset=".63" stop-color="#ffb119" stop-opacity=".08"/><stop offset="1" stop-color="#9e4900" stop-opacity=".9"/>
        </linearGradient>
        <linearGradient id="foil" x1="0" y1=".8" x2="1" y2=".2">
          <stop stop-color="#e8a434"/><stop offset=".28" stop-color="#ffdc75"/>
          <stop offset=".47" stop-color="#fff2b4"/><stop offset=".75" stop-color="#ffd158"/>
          <stop offset="1" stop-color="#e7a637"/>
        </linearGradient>
        <linearGradient id="glint">
          <stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="white" stop-opacity=".8"/>
          <stop offset="1" stop-color="white" stop-opacity="0"/>
        </linearGradient>
        <path id="bowl" d="M118 42h124c-3 56-26 98-62 98s-59-42-62-98Z"/>
        <clipPath id="bowl-clip"><use href="#bowl"/></clipPath>
        <path id="handle" d="M122 56c-23-12-40-5-32 16 8 23 32 36 53 38"/>
        <path id="spark" d="M0-12Q1-1 9 0 1 1 0 12-1 1-9 0-1-1 0-12Z"/>
        <path id="star" d="m0-13 4 8.5 9.3 1.2-6.8 6.5 1.7 9.1L0 7.8l-8.2 4.5 1.7-9.1-6.8-6.5L-4-4.5Z"/>
        <path id="ticket" d="M51 204h258q9 0 9 9v17a10 10 0 0 0 0 20v17q0 9-9 9H51q-9 0-9-9v-17a10 10 0 0 0 0-20v-17q0-9 9-9Z"/>
        <clipPath id="ticket-clip"><use href="#ticket"/></clipPath>
      </defs>
      <g fill="#ffdf77">
        <g transform="translate(54 96)"><use class="twinkle" href="#spark"/></g>
        <use href="#spark" x="267" y="134"/>
        <path d="m75 149 5-7 10 6-5 7zm188-124 5 2-4 11-5-2zm49 61 9-8 4 5-10 8Z"/>
        <circle cx="60" cy="48" r="3"/><circle cx="307" cy="168" r="3"/>
      </g>
      <g fill="#83f4cf">
        <use href="#spark" x="114" y="166"/>
        <g transform="translate(293 51)"><use class="twinkle" href="#spark"/></g>
        <path d="m78 25 6-3 5 10-6 3zm220 79 7-4 6 10-7 4zm-65 65 4-7 8 4-4 7Z"/>
        <circle cx="34" cy="127" r="3"/><circle cx="110" cy="123" r="2"/>
      </g>
      <g class="trophy">
        <g fill="none" stroke-linejoin="round">
          <g id="cup-handle">
            <use href="#handle" stroke="#994604" stroke-width="12" y="3"/>
            <use href="#handle" stroke="url(#gold)" stroke-width="11"/>
            <use href="#handle" stroke="#fff4aa" stroke-width="2" y="-4"/>
          </g>
          <use href="#cup-handle" transform="translate(360) scale(-1 1)"/>
        </g>
        <path fill="url(#gold)" d="M170 134h20q-4 27 23 34v6h-66v-6q27-7 23-34Z"/>
        <rect x="166" y="135" width="28" height="9" rx="4.5" fill="url(#gold)"/>
        <use href="#bowl" fill="url(#gold)"/><use href="#bowl" fill="url(#cup)"/>
        <g clip-path="url(#bowl-clip)">
          <path d="M128 42q2 55 34 84-20-32-21-84Z" fill="#fff9d9" opacity=".48"/>
          <path d="M232 42q-3 55-33 84 23-32 22-84Z" fill="#fff3a3" opacity=".24"/>
          <path class="shine" d="M35 40h42l-45 100h-42Z" fill="url(#glint)"/>
        </g>
        <rect x="113" y="30" width="134" height="15" rx="7.5" fill="url(#gold)"/>
        <path d="M120 31.5h120" stroke="#fff4b4" stroke-width="3" stroke-linecap="round"/>
        <circle cx="180" cy="84" r="27" fill="url(#gold)" stroke="#ffec9e" stroke-width="1.5"/>
        <circle cx="180" cy="84" r="22" fill="#08614d" stroke="#ab620c" stroke-width="2"/>
        <use href="#star" transform="translate(180 84) scale(1.17)" fill="url(#foil)" stroke="#fff4af" stroke-linejoin="round"/>
        <rect x="143" y="168" width="74" height="7" rx="3.5" fill="url(#gold)"/>
        <path d="M137 175h86l6 25h-98Z" fill="#103a38" stroke="#28725c"/>
        <rect x="155" y="180" width="50" height="13" rx="2" fill="url(#gold)"/>
        <rect x="127" y="199" width="106" height="7" rx="3" fill="url(#gold)"/>
        <g transform="translate(137 32)"><use class="twinkle" href="#spark" fill="white"/></g>
      </g>
      <g class="voucher">
        <use href="#ticket" fill="#ae640f" y="3"/>
        <use href="#ticket" fill="url(#foil)" stroke="#ffe390" stroke-width="1.5"/>
        <g clip-path="url(#ticket-clip)">
          <path class="shine" d="M-20 200h45l-36 80h-45Z" fill="url(#glint)"/>
        </g>
        <g fill="none" stroke="#96510b">
          <path d="M53 210h254q5 0 5 5v10a16 16 0 0 0 0 30v10q0 5-5 5H53q-5 0-5-5v-10a16 16 0 0 0 0-30v-10q0-5 5-5Z"/>
          <path d="M88 205v70m184-70v70" stroke-dasharray="4 4"/>
        </g>
        <g fill="#8b4906">
          <use href="#star" transform="translate(70 240) scale(.67)"/>
          <use href="#star" transform="translate(290 240) scale(.67)"/>
        </g>
        <text x="180" y="247" text-anchor="middle" fill="#422506">Launch voucher</text>
      </g>
    </svg>`;

  function stopCelebration() {
    confetti.getAnimations({subtree: true}).forEach(animation => animation.cancel());
    confetti.replaceChildren();
  }
  reducedMotion.addEventListener('change', stopCelebration);
  reward.addEventListener('close', () => {
    if (!reward.open) stopCelebration();
  });

  function celebrate() {
    if (!reward.open) return;
    if (reducedMotion.matches || !confetti.animate) return;

    // Let two bursts arc across the viewport behind the trophy and fall away.
    const {width, height} = confetti.getBoundingClientRect();
    const colors = ['#ffe071', '#ffb23f', '#94ffda', '#fff', '#2ee6a6'];
    const count = Math.min(160, Math.max(72, Math.round(width / 9)));
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('i');
      const side = i % 2 ? 1 : -1;
      const size = 4 + Math.random() * 5;
      piece.style.width = size + 'px';
      piece.style.height = size * (1 + Math.random() * 1.35) + 'px';
      piece.style.background = colors[i % colors.length];
      confetti.append(piece);

      const start = side === 1 ? 0 : width;
      const distance = side * width * (.04 + Math.random() * 1.12);
      const peak = height * (.35 + Math.random() * .81);
      const spin = side * (540 + Math.random() * 820);
      const frames = Array.from({length: 31}, (_, index) => {
        const t = index / 30;
        const x = start + distance * t * (2 - t) + Math.sin(t * 16) * 20 * t;
        const y = height * (.84 + .22 * t) - 4 * peak * t * (1 - t);
        return {transform: `translate(${x}px, ${y}px) rotate(${spin * t}deg) rotateY(${960 * t}deg)`};
      });
      const burst = piece.animate(frames, {
        delay: Math.random() * 420, duration: 2050 + Math.random() * 1650, fill: 'both'
      });
      burst.onfinish = () => piece.remove();
    }
  }
  reward.addEventListener('celebrate', celebrate);
  if (reward.open) celebrate();
}
