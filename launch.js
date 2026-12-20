const launch = document.querySelector('#register');
const dialog = document.querySelector('#signup');
const form = dialog.querySelector('form');
const confirmation = document.querySelector('#confirmation');
const confirmedTitle = document.querySelector('#confirmed-title');
const title = document.querySelector('#signup-title');
const copy = document.querySelector('#signup-copy');
const preview = location.hostname === '127.0.0.1';
const published = ['https://negadex.com', 'https://www.negadex.com', 'https://negadex.github.io']
  .includes(location.origin);

const reward = document.querySelector('#reward');
const about = document.querySelector('#about');
const aboutButton = document.querySelector('#about-open');
const questions = about.querySelectorAll('details');
aboutButton.hidden = false;
aboutButton.addEventListener('click', () => {
  for (const question of questions) question.open = false;
  about.showModal();
  about.scrollTop = 0;
});
for (const question of questions) {
  question.addEventListener('toggle', () => {
    if (question.open && about.open) question.scrollIntoView({block: 'nearest'});
  });
}

// The backdrop and the dialog's own padding both target the dialog.
function onBackdrop(event) {
  if (event.target !== event.currentTarget) return false;
  const {left, right, top, bottom} = event.currentTarget.getBoundingClientRect();
  return event.clientX < left || event.clientX > right ||
    event.clientY < top || event.clientY > bottom;
}

for (const modal of [dialog, about, reward]) {
  modal.querySelector('.close').addEventListener('click', () => modal.close());
  // Ignore touch taps and drags that started inside the panel.
  let pressedOutside = false;
  modal.addEventListener('pointerdown', event => {
    pressedOutside = event.pointerType === 'mouse' && event.button === 0 && onBackdrop(event);
  });
  modal.addEventListener('click', event => {
    if (pressedOutside && onBackdrop(event)) modal.close();
    pressedOutside = false;
  });
}

const demo = document.querySelector('.demo');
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
const rewardForm = reward.querySelector('form');
const rewardSuccess = reward.querySelector('#reward-success');
const confetti = reward.querySelector('.confetti');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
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
demo.querySelector('.book-head').hidden = false;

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

function markPaid() {
  if (payment !== 'open') return;
  cancelTrade.hidden = true;
  payment = 'checking';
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

function stopCelebration() {
  confetti.getAnimations({subtree: true}).forEach(animation => animation.cancel());
  confetti.replaceChildren();
}
reducedMotion.addEventListener('change', stopCelebration);
reward.addEventListener('close', () => {
  if (!reward.open) stopCelebration();
});

function showReward() {
  if (completed.size !== offers.length || reward.open) return;
  reward.showModal();
  reward.scrollTop = 0;
  if (!rewardSuccess.hidden) rewardSuccess.focus();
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

if (preview) {
  form.action = '/api/early-access';
  copy.textContent = 'This preview saves addresses locally. It sends no email.';
  document.querySelector('#confirmed-copy').textContent = 'Saved to the local preview only.';
  reward.querySelector('#reward-copy').append(' This preview only saves your signup locally.');
  rewardSuccess.textContent = 'Your voucher signup was saved to the local preview only.';
}

async function saveSignup(data, signal) {
  // Use Pageclip's JSON submission protocol without loading its form UI.
  const response = await fetch(form.action, {
    method: 'POST',
    headers: preview ? {} : {'Content-Type': 'application/json', 'X-REQMETHOD': 'send-v1'},
    body: preview ? new URLSearchParams(data) : JSON.stringify(data),
    credentials: 'omit',
    redirect: 'error',
    signal
  });
  if (response.status !== 200) throw new Error('Signup failed');
  const result = await response.json();
  const saved = preview ? result?.ok === true : result?.data === 'ok';
  if (!saved || result.error) throw new Error('Signup not confirmed');
}

function showConfirmation(confirmed) {
  title.hidden = copy.hidden = form.hidden = confirmed;
  confirmedTitle.hidden = confirmation.hidden = !confirmed;
  dialog.setAttribute('aria-labelledby', confirmed ? confirmedTitle.id : title.id);
  dialog.setAttribute('aria-describedby', confirmed ? 'confirmed-copy' : copy.id);
}

launch.hidden = false;
launch.addEventListener('click', () => {
  if (!result.hidden && completed.size === offers.length) return showReward();
  dialog.showModal();
  if (!confirmation.hidden) confirmedTitle.focus();
});
confirmation.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  if (!form.hasAttribute('aria-busy')) {
    form.reset();
    showConfirmation(false);
  }
});

for (const signup of [form, rewardForm]) {
  const clearError = () => {
    signup.elements.email.removeAttribute('aria-invalid');
    signup.querySelector('[role="alert"]').textContent = '';
  };
  signup.addEventListener('input', clearError);
  signup.addEventListener('reset', clearError);
  signup.addEventListener('submit', submitSignup);
}

async function submitSignup(event) {
  event.preventDefault();
  const signup = event.currentTarget;
  const linkTrophy = signup === rewardForm;
  const modal = linkTrophy ? reward : dialog;
  if (signup.hidden || form.hasAttribute('aria-busy') || rewardForm.hasAttribute('aria-busy')) return;
  if (linkTrophy && (!reward.open || completed.size !== offers.length)) return;
  const email = signup.elements.email;
  const submit = signup.querySelector('[type="submit"]');
  const label = submit.querySelector('span');
  const idleLabel = label.textContent;
  const progress = modal.querySelector('.signup-progress');
  const feedback = signup.querySelector('[role="alert"]');
  feedback.textContent = '';
  const address = email.value.trim();
  const [name, domain] = address.split('@');
  if (!email.validity.valid || !domain?.includes('.') || name.length > 64 ||
      name.startsWith('.') || name.endsWith('.') || name.includes('..')) {
    email.setAttribute('aria-invalid', 'true');
    feedback.textContent = 'Enter a valid email address.';
    email.focus();
    return;
  }

  if (!preview && !published) {
    feedback.textContent = 'Registration isn’t open yet. Please check back soon.';
    return;
  }

  // Keep keyboard focus on the submitter. The busy guard above blocks repeat submissions.
  signup.setAttribute('aria-busy', 'true');
  submit.setAttribute('aria-disabled', 'true');
  email.readOnly = true;
  label.textContent = 'Joining…';
  progress.textContent = 'Joining the waitlist…';
  if (linkTrophy) previous.disabled = next.disabled = launch.disabled = true;
  else rewardForm.querySelector('[type="submit"]').disabled = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const data = {email: address};
    if (linkTrophy) data.source = 'demo-complete';
    await saveSignup(data, controller.signal);
    signup.reset();
    if (linkTrophy) {
      signup.hidden = true;
      rewardSuccess.hidden = false;
      reward.setAttribute('aria-describedby', 'reward-success');
      if (reward.open) rewardSuccess.focus();
    } else {
      showConfirmation(true);
      if (dialog.open) confirmedTitle.focus();
    }
  } catch {
    feedback.textContent = 'We couldn’t confirm signup. Please try again.';
  } finally {
    clearTimeout(timeout);
    email.readOnly = false;
    submit.removeAttribute('aria-disabled');
    label.textContent = idleLabel;
    signup.removeAttribute('aria-busy');
    progress.textContent = '';
    if (linkTrophy) previous.disabled = next.disabled = launch.disabled = false;
    else rewardForm.querySelector('[type="submit"]').disabled = false;
    if (feedback.textContent && modal.open) email.focus();
  }
}
