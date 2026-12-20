const launch = document.querySelector('#register');
const dialog = document.querySelector('#signup');
const form = dialog.querySelector('form');
const email = form.elements.email;
const submit = form.querySelector('button');
const feedback = document.querySelector('#feedback');
const confirmation = document.querySelector('#confirmation');
const title = document.querySelector('#signup-title');
const copy = document.querySelector('#signup-copy');
const preview = location.hostname === '127.0.0.1';
const published = ['https://negadex.com', 'https://www.negadex.com', 'https://negadex.github.io']
  .includes(location.origin);

if (preview) {
  form.action = '/api/early-access';
  copy.textContent = 'This preview saves addresses locally. It sends no email.';
  document.querySelector('#confirmed-copy').textContent = 'Saved to the local preview only.';
}

async function saveSignup(address, signal) {
  // Use Pageclip's JSON submission protocol without loading its form UI.
  const response = await fetch(form.action, {
    method: 'POST',
    headers: preview ? {} : {'Content-Type': 'application/json', 'X-REQMETHOD': 'send-v1'},
    body: preview ? new URLSearchParams({email: address}) : JSON.stringify({email: address}),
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
  confirmation.hidden = !confirmed;
  dialog.setAttribute('aria-labelledby', confirmed ? 'confirmed-title' : title.id);
  dialog.setAttribute('aria-describedby', confirmed ? 'confirmed-copy' : copy.id);
}

function clearError() {
  email.removeAttribute('aria-invalid');
  feedback.textContent = '';
}

launch.hidden = false;
launch.addEventListener('click', () => {
  dialog.showModal();
  if (!confirmation.hidden) confirmation.querySelector('h2').focus();
});
dialog.querySelector('#close').addEventListener('click', () => dialog.close());
confirmation.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  if (!submit.disabled) {
    form.reset();
    clearError();
    showConfirmation(false);
  }
});
email.addEventListener('input', clearError);

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  clearError();
  const address = email.value.trim();
  const [name, domain] = address.split('@');
  if (!email.validity.valid || !domain?.includes('.') || name.length > 64 ||
      name.startsWith('.') || name.endsWith('.') || name.includes('..')) {
    email.setAttribute('aria-invalid', 'true');
    feedback.textContent = 'Enter a valid email address, such as you@example.com.';
    email.focus();
    return;
  }

  if (!preview && !published) {
    feedback.textContent = 'Registration isn’t open yet. Please check back soon.';
    return;
  }

  submit.disabled = email.readOnly = true;
  submit.textContent = 'Joining…';
  form.setAttribute('aria-busy', 'true');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    await saveSignup(address, controller.signal);
    form.reset();
    showConfirmation(true);
    if (dialog.open) confirmation.querySelector('h2').focus();
  } catch {
    feedback.textContent = 'We couldn’t confirm your signup. Please try again.';
    if (dialog.open) email.focus();
  } finally {
    clearTimeout(timeout);
    submit.disabled = email.readOnly = false;
    submit.textContent = 'Join the waitlist';
    form.removeAttribute('aria-busy');
  }
});
