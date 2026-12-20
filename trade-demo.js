function initTradeDemo({launch, dialog, reward, rewardForm, rewardSuccess, showReward, loadFeature}) {
  const demo = document.querySelector('.demo');
  // All markup below is static. Trader data and typed messages are inserted as text.
  demo.querySelector('.details').insertAdjacentHTML('beforeend', `
    <div class="step chat" hidden>
      <div class="chat-heading" role="heading" aria-level="3" tabindex="-1">
        <span class="avatar" aria-hidden="true"></span><span data-seller></span>
        <span class="encryption">
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 15v2"/>
          </svg>
          End-to-end encrypted
        </span>
      </div>
      <section class="account" aria-label="Demo payment details">
        <div><span>Telebirr · <span data-seller></span></span><strong id="account-number"></strong></div>
        <div><span data-quantity></span><strong data-total></strong></div>
      </section>
      <div id="messages" role="log" aria-live="polite" aria-relevant="additions" aria-label="Simulated chat" tabindex="0"></div>
      <form id="composer" autocomplete="off">
        <input id="message" type="text" aria-label="Demo message" placeholder="Type a message…" maxlength="300" enterkeyhint="send" spellcheck="false">
        <button type="submit" aria-label="Send message" disabled>
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 9-18 9 3-9-3-9Zm3 9h15"/></svg>
        </button>
      </form>
    </div>
    <div class="step result" hidden>
      <div class="note">
        <svg class="engraving" viewBox="-14 -57 480 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="filament" x1="0" y1="0" x2="1" y2="0">
              <stop stop-color="#98fada" stop-opacity="0"/>
              <stop offset=".37" stop-color="#98fada" stop-opacity=".3"/>
              <stop offset="1" stop-color="#99ffda" stop-opacity=".85"/>
            </linearGradient>
            <linearGradient id="metal" x1=".18" y1="0" x2=".85" y2="1">
              <stop stop-color="#e4fff3"/>
              <stop offset=".38" stop-color="#8be6bb"/>
              <stop offset=".59" stop-color="#e1fff0"/>
              <stop offset="1" stop-color="#69c99d"/>
            </linearGradient>
            <radialGradient id="medal" cx=".35" cy=".15" r=".9">
              <stop stop-color="#2aa785"/><stop offset="1" stop-color="#00644f"/>
            </radialGradient>
            <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M0 0v4" stroke="#abffe2" stroke-opacity=".16" stroke-width="1"/>
            </pattern>
            <path id="river" d="M0 0C135 105 188-118 288-26S425 25 505-65"/>
            <g id="waves">
              <use href="#river"/>
              <use href="#river" y="4"/><use href="#river" y="8"/>
              <use href="#river" y="12"/><use href="#river" y="16"/>
            </g>
            <g id="filigree">
              <use href="#waves"/><use href="#waves" y="20"/>
              <use href="#waves" y="40"/><use href="#waves" y="60"/>
              <use href="#waves" y="80"/><use href="#waves" y="100"/>
            </g>
            <ellipse id="loop" rx="81" ry="51"/>
            <g id="spray">
              <use href="#loop"/><use href="#loop" transform="rotate(5)"/>
              <use href="#loop" transform="rotate(10)"/><use href="#loop" transform="rotate(15)"/>
              <use href="#loop" transform="rotate(20)"/><use href="#loop" transform="rotate(25)"/>
            </g>
            <g id="rosette">
              <use href="#spray"/><use href="#spray" transform="rotate(30)"/>
              <use href="#spray" transform="rotate(60)"/><use href="#spray" transform="rotate(90)"/>
              <use href="#spray" transform="rotate(120)"/><use href="#spray" transform="rotate(150)"/>
            </g>
          </defs>
          <g stroke="url(#filament)" stroke-width=".75" fill="none">
            <use href="#filigree" transform="translate(0 111) rotate(-9 240 93)"/>
            <use href="#filigree" transform="translate(0 170) scale(1 -1) rotate(7 240 93)" opacity=".62"/>
          </g>
          <g transform="translate(366 93)">
            <g class="seal" stroke="#8ffbd0" fill="none">
              <use href="#rosette" transform="scale(1.38 .98) rotate(3)" stroke-width=".45" opacity=".32"/>
              <circle r="81" fill="#046b54" fill-opacity=".73" stroke-width=".7"/>
              <use href="#rosette" stroke-width=".72" opacity=".92"/>
              <use href="#rosette" transform="scale(.88) rotate(2.5)" stroke-width=".66" opacity=".77"/>
              <circle r="61" stroke-width="1"/>
              <circle r="57" stroke-width="4" stroke-dasharray=".75 2"/>
            </g>
            <circle cy="3" r="51" fill="#004836"/>
            <circle r="50" fill="url(#medal)" stroke="url(#metal)" stroke-width="3"/>
            <circle r="46" fill="url(#lines)" stroke="url(#metal)" stroke-width=".8"/>
            <circle r="43" fill="none" stroke="#acffe4" stroke-width="1.5" stroke-dasharray=".8 3.7"/>
            <path class="check" d="m-21 0 14 14 29-30" fill="none" stroke="url(#metal)" stroke-linejoin="round" stroke-linecap="round" stroke-width="9"/>
            <path class="returned" d="M-23-7H7a14 14 0 0 1 0 28H-6M-10-20-23-7l13 13" fill="none" stroke="url(#metal)" stroke-linejoin="round" stroke-linecap="round" stroke-width="7"/>
          </g>
        </svg>
        <div class="note-copy">
          <p class="stage">
            <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
              <path class="check" d="m4 12 5 5L20 6"/>
              <path class="returned" d="m6 6 12 12m0-12L6 18"/>
            </svg>
            <span id="stage-title">Trade complete</span>
          </p>
          <p class="amount"><span id="amount"></span> <span id="unit">USDT</span></p>
          <p class="note-detail" id="exchange"></p>
        </div>
      </div>
      <ol class="receipt trade-recap">
        <li>You chose <strong data-quantity></strong> from <strong data-seller></strong>.</li>
        <li>You marked <strong data-total></strong> as paid.</li>
        <li><strong data-seller></strong> confirmed the payment.</li>
        <li><strong data-quantity></strong> arrived in your demo wallet.</li>
      </ol>
      <ol class="receipt cancelled-receipt" hidden>
        <li><strong data-seller></strong> locked <strong data-quantity></strong> for your trade.</li>
        <li>You cancelled before marking the trade as paid.</li>
        <li><strong data-seller></strong> can use the <strong data-quantity></strong> for another trade.</li>
      </ol>
    </div>`);
  demo.insertAdjacentHTML('beforeend', `
    <template id="offer-template">
      <button type="button" class="offer">
        <span class="avatar" aria-hidden="true"></span>
        <span class="trader">
          <span data-seller></span>
          <span class="trade-count"></span>
          <span class="completion"></span>
        </span>
        <span class="quote">
          <span data-quantity></span>
          <span class="unit-rate"></span>
        </span>
        <span class="buy">Buy</span>
      </button>
    </template>
    <div class="controls" hidden>
      <button id="previous" type="button" aria-label="Back to offers">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m7-7-7 7 7 7"/></svg>
      </button>
      <button id="cancel-trade" type="button" hidden>Cancel trade</button>
      <button id="next" type="button">
        <span>Mark paid</span>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path class="forward" d="M4 12h15m-7-7 7 7-7 7"/>
          <path class="replay" d="M3 4v6h6M3.4 9a9 9 0 1 1 1 8"/>
        </svg>
      </button>
    </div>
    <p class="sr-only" aria-live="polite" aria-atomic="true" id="step-summary"></p>`);

  const book = demo.querySelector('.offers');
  const offerTemplate = demo.querySelector('#offer-template');
  const controls = demo.querySelector('.controls');
  const previous = demo.querySelector('#previous');
  const cancelTrade = demo.querySelector('#cancel-trade');
  const next = demo.querySelector('#next');
  const steps = [...demo.querySelectorAll('.step')];
  const chat = demo.querySelector('.chat');
  const result = demo.querySelector('.result');
  const recap = result.querySelector('.trade-recap');
  const messages = demo.querySelector('#messages');
  const composer = demo.querySelector('#composer');
  const message = demo.querySelector('#message');
  const send = composer.querySelector('button');
  const offers = [
    {seller: 'Abebe', quantity: 50, rate: 190, trades: 84, completedTrades: 83, account: '09XX XXX 101'},
    {seller: 'Selam', quantity: 25, rate: 191, trades: 320, completedTrades: 318, account: '09XX XXX 202'},
    {seller: 'Hanna', quantity: 75, rate: 192, trades: 156, completedTrades: 152, account: '09XX XXX 303'}
  ];
  const completed = new Set();
  let selected;
  let payment;
  let replyTimer;

  function fillOffer(panel, {seller, quantity, total}) {
    panel.querySelectorAll('.avatar').forEach(el => { el.textContent = seller[0]; });
    panel.querySelectorAll('[data-seller]').forEach(el => { el.textContent = seller; });
    panel.querySelectorAll('[data-quantity]').forEach(el => { el.textContent = `${quantity} USDT`; });
    panel.querySelectorAll('[data-total]').forEach(el => { el.textContent = `${total} ETB`; });
  }

  function updateBook() {
    demo.querySelector('#seller-count').textContent = `${completed.size} of ${offers.length} tried`;
    for (const {button, seller, quantity, trades, completion, rate, total} of offers) {
      const done = completed.has(seller);
      button.classList.toggle('tried', done);
      button.querySelector('.avatar').textContent = done ? '✓' : seller[0];
      button.setAttribute('aria-label',
        `Buy ${quantity} USDT from ${seller}, ${trades} trades, ${completion} completion rate. ${rate} ETB per USDT, ${total} ETB total.` +
        (done ? ' Demo completed with this seller.' : ''));
    }
  }

  for (const offer of offers) {
    const button = offerTemplate.content.firstElementChild.cloneNode(true);
    offer.button = button;
    offer.total = (offer.quantity * offer.rate).toLocaleString('en-US');
    offer.completion = (offer.completedTrades / offer.trades * 100).toFixed(1) + '%';
    fillOffer(button, offer);
    button.querySelector('.trade-count').textContent = `${offer.trades} trades`;
    button.querySelector('.completion').textContent = `${offer.completion} complete`;
    button.querySelector('.unit-rate').textContent = `${offer.rate} ETB / USDT`;
    button.addEventListener('click', () => openTrade(offer));
    book.append(button);
  }
  updateBook();

  function showStep(index, summary) {
    const count = `Step ${index + 1} of ${steps.length}`;
    demo.dataset.step = index + 1;
    demo.querySelector('#step-count').textContent = count;
    demo.querySelectorAll('.progress i').forEach((bar, i) => bar.classList.toggle('filled', i <= index));
    steps.forEach((panel, i) => { panel.hidden = i !== index; });
    controls.hidden = index === 0;
    cancelTrade.hidden = index !== 1 || payment !== 'open';
    const cancelled = index === 2 && payment === 'cancelled';
    const finished = index === 2 && completed.size === offers.length;
    previous.hidden = index !== 1;
    demo.classList.toggle('cancelled', cancelled);
    launch.setAttribute('aria-controls', finished ? reward.id : dialog.id);
    demo.querySelector('#step-summary').textContent = `${count}. ${summary}`;
  }

  function showBook(replay) {
    clearTimeout(replyTimer);
    messages.replaceChildren();
    composer.reset();
    if (replay && completed.size === offers.length) {
      completed.clear();
      reward.setAttribute('aria-describedby', 'reward-copy');
      rewardForm.reset();
      rewardForm.hidden = false;
      rewardSuccess.hidden = true;
    }
    const focusOffer = replay ? offers.find(o => !completed.has(o.seller)) : selected;
    selected = null;
    updateBook();
    showStep(0, 'Choose an offer.');
    focusOffer.button.focus();
  }

  // This transcript exists only in the current demo. No message is submitted to a service.
  function appendMessage(text, direction) {
    const bubble = document.createElement('p');
    bubble.className = 'message ' + direction;
    const speaker = document.createElement('span');
    speaker.className = 'sr-only';
    speaker.textContent = direction === 'incoming' ? selected.seller + ' said ' : 'You said ';
    const body = document.createElement('bdi');
    body.textContent = text;
    bubble.append(speaker, body);
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function openTrade(offer) {
    selected = offer;
    payment = 'open';
    fillOffer(chat, offer);
    chat.querySelector('#account-number').textContent = offer.account;
    next.querySelector('span').textContent = 'Mark paid';
    next.removeAttribute('aria-disabled');
    send.disabled = true;
    showStep(1, `${offer.quantity} USDT from ${offer.seller} for ${offer.total} ETB.`);
    appendMessage(`Hi! I’ve set aside ${offer.quantity} USDT for you.`, 'incoming');
    chat.querySelector('.chat-heading').focus({preventScroll: true});
    demo.scrollIntoView({block: 'nearest'});
  }

  message.addEventListener('input', () => { send.disabled = !message.value.trim(); });
  composer.addEventListener('submit', event => {
    event.preventDefault();
    const text = message.value.trim();
    if (!text || !selected || chat.hidden) return;
    appendMessage(text, 'outgoing');
    message.value = '';
    send.disabled = true;
    message.focus();
  });

  let effectsRequested = false;
  function loadCelebration() {
    if (effectsRequested) return;
    effectsRequested = true;
    loadFeature('celebration')
      .then(() => initCelebration(reward))
      .catch(() => {
        // The voucher and email form still work without the optional artwork.
        effectsRequested = false;
      });
  }

  function markPaid() {
    if (payment !== 'open') return;
    cancelTrade.hidden = true;
    payment = 'checking';
    // Load the artwork during the final seller's reply, never on the initial page.
    if (!completed.has(selected.seller) && completed.size === offers.length - 1) loadCelebration();
    next.setAttribute('aria-disabled', 'true');
    next.querySelector('span').textContent = 'Checking…';
    appendMessage(`I marked ${selected.total} ETB as paid.`, 'outgoing');
    replyTimer = setTimeout(() => {
      appendMessage('Let me check.', 'incoming');
      replyTimer = setTimeout(() => {
        payment = 'confirmed';
        completed.add(selected.seller);
        appendMessage('Got it! I’ve confirmed your payment.', 'incoming');
        const finished = completed.size === offers.length;
        previous.hidden = true;
        next.querySelector('span').textContent = 'See summary';
        next.removeAttribute('aria-disabled');
        demo.querySelector('#step-summary').textContent = finished
          ? 'Payment confirmed. You traded with all three sellers and earned the trophy!'
          : 'Payment confirmed. Your trade summary is ready.';
      }, 1700);
    }, 600);
  }

  function showResult() {
    const cancelled = payment === 'cancelled';
    const finished = !cancelled && completed.size === offers.length;
    fillOffer(result, selected);
    result.querySelector('.cancelled-receipt').hidden = !cancelled;
    recap.hidden = cancelled;
    result.querySelector('#stage-title').textContent = cancelled ? 'Trade cancelled' : 'Trade complete';
    result.querySelector('#amount').textContent = selected.quantity;
    result.querySelector('#exchange').textContent = cancelled
      ? `Returned to ${selected.seller}` : `${completed.size} of ${offers.length} sellers tried`;
    next.querySelector('span').textContent = cancelled ? 'Back to offers' : finished ? 'Play again' : 'Try another seller';
    const summary = cancelled
      ? `Trade cancelled. ${selected.quantity} USDT returned to ${selected.seller}.`
      : `Trade complete. ${selected.quantity} USDT arrived in your demo wallet.`;
    showStep(2, finished ? summary + ' All three sellers complete. You earned the trophy!' : summary);
    demo.scrollIntoView({block: 'nearest'});
    next.focus({preventScroll: true});
    if (finished) showReward();
  }

  cancelTrade.addEventListener('click', () => {
    if (chat.hidden || payment !== 'open') return;
    payment = 'cancelled';
    showResult();
  });
  previous.addEventListener('click', () => {
    if (!chat.hidden && !previous.hidden) showBook(false);
  });
  next.addEventListener('click', () => {
    if (!result.hidden) showBook(payment === 'confirmed');
    else if (payment === 'confirmed') showResult();
    else markPaid();
  });
}
