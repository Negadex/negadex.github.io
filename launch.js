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
const rewardForm = reward.querySelector('form');
const rewardSuccess = reward.querySelector('#reward-success');
const about = document.querySelector('#about');
const aboutButton = document.querySelector('#about-open');
const questions = about.querySelectorAll('details');
aboutButton.addEventListener('click', event => {
  event.preventDefault();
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
  modal.querySelector('.close').addEventListener('click', event => {
    event.preventDefault();
    modal.close();
  });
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

function showReward() {
  if (reward.open || launch.getAttribute('aria-controls') !== reward.id) return;
  reward.showModal();
  reward.scrollTop = 0;
  if (!rewardSuccess.hidden) rewardSuccess.focus();
  reward.dispatchEvent(new Event('celebrate'));
}

function showConfirmation(confirmed) {
  title.hidden = copy.hidden = form.hidden = confirmed;
  confirmedTitle.hidden = confirmation.hidden = !confirmed;
  dialog.setAttribute('aria-labelledby', confirmed ? confirmedTitle.id : title.id);
  dialog.setAttribute('aria-describedby', confirmed ? 'confirmed-copy' : copy.id);
}

launch.addEventListener('click', event => {
  event.preventDefault();
  if (launch.getAttribute('aria-controls') === reward.id) return showReward();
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
  signup.querySelector('[type="submit"]').disabled = false;
}

// A browser-side speed bump shared by both forms. Only attempt times persist.
// Pageclip's public endpoint cannot enforce these checks on direct requests.
const attemptsKey = 'negadex.signupAttempts';
let attempts = [];
let canStoreAttempts = true;
function reserveSignup() {
  const now = Date.now();
  const minute = 60_000;
  if (canStoreAttempts) {
    try {
      const saved = JSON.parse(localStorage.getItem(attemptsKey));
      if (Array.isArray(saved)) attempts = saved;
    } catch {
      canStoreAttempts = false;
    }
  }

  attempts = attempts.filter(time => Number.isFinite(time) && time <= now && time > now - 60 * minute);
  const recent = attempts.filter(time => time > now - minute);
  if (attempts.length >= 8) return Math.ceil((attempts[0] + 60 * minute - now) / minute);
  if (recent.length >= 3) return 1;
  attempts.push(now);
  if (canStoreAttempts) {
    try {
      localStorage.setItem(attemptsKey, JSON.stringify(attempts));
    } catch {
      // Keep counting in this tab, even if storage is readable but full.
      canStoreAttempts = false;
    }
  }
  return 0;
}

async function submitSignup(event) {
  event.preventDefault();
  const signup = event.currentTarget;
  const linkTrophy = signup === rewardForm;
  const modal = linkTrophy ? reward : dialog;
  if (signup.hidden || form.hasAttribute('aria-busy') || rewardForm.hasAttribute('aria-busy')) return;
  if (!modal.open || (linkTrophy && launch.getAttribute('aria-controls') !== reward.id)) return;
  const email = signup.elements.email;
  const submit = signup.querySelector('[type="submit"]');
  const label = submit.querySelector('span');
  const idleLabel = label.textContent;
  const progress = modal.querySelector('.signup-progress');
  const feedback = signup.querySelector('[role="alert"]');
  feedback.textContent = '';
  // Never forward the trap field or other arbitrary form data to Pageclip.
  if (signup.elements.website.value) {
    signup.elements.website.value = '';
    feedback.textContent = 'Please check your email address and try again.';
    email.focus();
    return;
  }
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

  const wait = reserveSignup();
  if (wait) {
    feedback.textContent = 'Too many attempts. Try again in ' + wait + (wait === 1 ? ' minute.' : ' minutes.');
    return;
  }

  // Keep keyboard focus on the submitter. The busy guard above blocks repeat submissions.
  signup.setAttribute('aria-busy', 'true');
  submit.setAttribute('aria-disabled', 'true');
  email.readOnly = true;
  label.textContent = 'Joining…';
  progress.textContent = 'Joining the waitlist…';
  const otherButtons = linkTrophy
    ? [launch, ...document.querySelectorAll('.controls button')]
    : [rewardForm.querySelector('[type="submit"]')];
  for (const button of otherButtons) button.disabled = true;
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
    for (const button of otherButtons) button.disabled = false;
    if (feedback.textContent && modal.open) email.focus();
  }
}

// Resolve beside the entry script in both the local tree and the flat Pages export.
// Classic scripts also work when opening index.html directly from disk.
const assets = new URL('.', document.currentScript.src);
function loadFeature(name) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL(name + '.css', assets);
  const script = document.createElement('script');
  script.src = new URL(name + '.js', assets);
  return Promise.all([stylesheet, script].map(asset => new Promise((resolve, reject) => {
    asset.fetchPriority = 'low';
    asset.onload = resolve;
    asset.onerror = reject;
    document.head.append(asset);
  }))).catch(error => {
    stylesheet.remove();
    script.remove();
    throw error;
  });
}

const loading = document.querySelector('.demo-loading');
const retry = loading.querySelector('button');
async function loadDemo() {
  const restoreFocus = document.activeElement === retry;
  retry.hidden = true;
  loading.querySelector('p').textContent = 'Loading offers…';
  try {
    await loadFeature('trade-demo');
    initTradeDemo({launch, dialog, reward, rewardForm, rewardSuccess, showReward, loadFeature});
    loading.remove();
    if (restoreFocus && document.activeElement === document.body) document.querySelector('.offer').focus();
  } catch {
    loading.querySelector('p').textContent = 'The demo couldn’t load.';
    retry.hidden = false;
  }
}
retry.addEventListener('click', loadDemo);

// Allow the navigation, pitch and both dialogs to paint before scheduling the game.
window.addEventListener('load', () => {
  requestAnimationFrame(() => {
    document.querySelector('.poster').classList.add('ready');
    if (!('IntersectionObserver' in window)) return loadDemo();
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      loadDemo();
    }, {rootMargin: '160px'});
    observer.observe(document.querySelector('.demo'));
  });
}, {once: true});
