'use strict';

const originalPage = document.querySelector('.access a');
if (['#home','#home-draft','#/'].includes(location.hash)) originalPage.href = '../../website/#/';
const form = document.querySelector('.access form');
const code = form.querySelector('input');
const show = form.querySelector('.show');
const submit = form.querySelector('.enter');
const statusLine = form.querySelector('[role=status]');

show.addEventListener('click', () => {
  const reveal = code.type === 'password';
  code.type = reveal ? 'text' : 'password';
  show.textContent = reveal ? 'Hide' : 'Show';
});

async function unlock(bytes, passphrase) {
  // Binary format: salt (16), nonce (12), authenticated payload with tag (16).
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase),
    'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    {name:'PBKDF2', hash:'SHA-256', salt:bytes.subarray(0,16), iterations:600000},
    material, {name:'AES-GCM',length:256}, false, ['decrypt']);
  return crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(16,28)}, key, bytes.subarray(28));
}

async function renderReview(buffer) {
  const size = new DataView(buffer).getUint32(0);
  const page = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  let offset = 4 + size;
  for (const {path, type, length} of page.assets) {
    const url = URL.createObjectURL(new Blob([new Uint8Array(buffer,offset,length)], {type}));
    page.body = page.body.replaceAll(path, url);
    page.css = page.css.replaceAll(path, url);
    offset += length;
  }

  const style = document.createElement('style');
  style.textContent = page.css;
  document.querySelector('#access-styles').replaceWith(style);
  document.title = page.title;
  document.documentElement.className = 'pp-review';
  document.body.innerHTML = page.body;
  const script = document.createElement('script');
  script.src = URL.createObjectURL(new Blob([page.script], {type:'text/javascript'}));
  script.onload = async () => {
    await document.fonts.ready;
    const section = document.getElementById(location.hash.slice(1));
    if (section && !section.closest('[hidden]')) section.scrollIntoView();
  };
  document.head.appendChild(script);
}

let download;
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!window.crypto?.subtle) {
    statusLine.textContent = 'Use a current browser and the secure HTTPS link to open this review.';
    return;
  }

  submit.disabled = true;
  code.disabled = true;
  show.disabled = true;
  statusLine.textContent = 'Opening the preview…';
  try {
    if (!download) {
      const response = await fetch('review.bin?v=home1', {cache:'no-store',credentials:'omit'});
      if (!response.ok) throw new Error('Download failed');
      download = new Uint8Array(await response.arrayBuffer());
    }
    const content = await unlock(download, code.value.trim());
    code.value = '';
    download = null;
    await renderReview(content);
  } catch (error) {
    if (error.name === 'OperationError') {
      statusLine.textContent = 'That code did not unlock the preview. Check the code and try again.';
    } else {
      download = null;
      statusLine.textContent = 'The preview could not load. Check your connection and try again.';
    }
    code.disabled = false;
    show.disabled = false;
    submit.disabled = false;
    code.focus();
    code.select();
  }
});
