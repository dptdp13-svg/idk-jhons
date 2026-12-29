import { MODELS, buildMessages, defaultModel } from './logic.js';
import { loadGpu, loadCpu } from './engines.js';

const $ = (id) => document.getElementById(id);
const KEY = 'mybots-v1';

const starter = () => ({
  id: crypto.randomUUID(),
  name: 'Helper',
  persona: 'A friendly, direct assistant who helps with ideas, writing, questions and roleplay.',
  greeting: 'Hey! What do you want to do?',
  history: [],
});

let state;
try { state = JSON.parse(localStorage.getItem(KEY)); } catch { state = null; }
if (!state?.bots?.length) state = { bots: [starter()], current: 0, model: MODELS[0].key };

let engine = null;
let busy = false;
let editing = null;

const bot = () => state.bots[state.current] ?? state.bots[0];

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch { $('loader').hidden = false; $('status').textContent = 'Storage is full. Restart or delete some chats so new messages get saved.'; }
}

function bubble(role, text) {
  const el = document.createElement('div');
  el.className = `msg ${role}`;
  el.textContent = text;
  $('chat').append(el);
  $('chat').scrollTop = $('chat').scrollHeight;
  return el;
}

function controls() {
  $('send').disabled = !engine || busy;
  $('send').hidden = busy;
  $('stop').hidden = !busy;
  $('redo').disabled = !engine || busy || bot().history.at(-1)?.role !== 'assistant';
  for (const id of ['bots', 'new', 'edit', 'clear']) $(id).disabled = busy;
}

function render() {
  $('bots').replaceChildren(...state.bots.map((b, i) => new Option(b.name, i, false, i === state.current)));
  $('chat').replaceChildren();
  if (bot().greeting) bubble('assistant', bot().greeting);
  for (const m of bot().history) bubble(m.role, m.content);
  controls();
}

async function load() {
  const model = MODELS.find((m) => m.key === $('model').value);
  $('load').disabled = $('model').disabled = true;
  $('status').textContent = 'Loading…';
  try {
    await navigator.storage?.persist?.();
    engine = await (model.cpu ? loadCpu : loadGpu)(model, (text) => { $('status').textContent = text; });
    state.model = model.key;
    save();
    $('loader').hidden = true;
  } catch (error) {
    $('status').textContent = `Could not load: ${error.message || error}`;
    if (!model.cpu) {
      $('model').value = 'cpu1';
      $('status').textContent += '. I switched to a processor model: tap Load AI again.';
    }
    $('load').disabled = $('model').disabled = false;
  }
  controls();
}

async function reply() {
  const current = bot();
  const messages = buildMessages(current, current.history);
  const el = bubble('assistant', '…');
  let text = '';
  busy = true;
  controls();
  try {
    await engine.reply(messages, (piece) => {
      text += piece;
      el.textContent = text || '…';
      $('chat').scrollTop = $('chat').scrollHeight;
    });
    if (!text) el.remove();
  } catch (error) {
    el.textContent = `${text}\n[Error: ${error.message || error}. If this keeps happening, reload the page or pick a smaller model.]`;
  }
  if (text) current.history.push({ role: 'assistant', content: text });
  save();
  busy = false;
  controls();
}

$('composer').onsubmit = (event) => {
  event.preventDefault();
  const text = $('input').value.trim();
  if (!text || !engine || busy) return;
  $('input').value = '';
  bot().history.push({ role: 'user', content: text });
  save();
  bubble('user', text);
  reply();
};

$('input').onkeydown = (event) => {
  // On a phone, Enter makes a new line. With a keyboard and mouse it sends.
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && matchMedia('(pointer: fine)').matches) {
    event.preventDefault();
    $('composer').requestSubmit();
  }
};

$('stop').onclick = () => engine.stop();
$('redo').onclick = () => { bot().history.pop(); render(); reply(); };
$('load').onclick = load;
$('bots').onchange = () => { state.current = Number($('bots').value); save(); render(); };
$('clear').onclick = () => {
  if (!confirm(`Erase the chat with ${bot().name}?`)) return;
  bot().history = [];
  save();
  render();
};

function openEditor(target) {
  editing = target;
  $('f-name').value = target?.name ?? '';
  $('f-persona').value = target?.persona ?? '';
  $('f-greeting').value = target?.greeting ?? '';
  $('delete').hidden = !target;
  $('editor').returnValue = '';
  $('editor').showModal();
}

$('new').onclick = () => openEditor(null);
$('edit').onclick = () => openEditor(bot());
$('editor').onclose = () => {
  const action = $('editor').returnValue;
  if (action === 'save' && $('f-name').value.trim()) {
    const fields = { name: $('f-name').value.trim(), persona: $('f-persona').value.trim(), greeting: $('f-greeting').value.trim() };
    if (editing) Object.assign(editing, fields);
    else state.current = state.bots.push({ id: crypto.randomUUID(), history: [], ...fields }) - 1;
  } else if (action === 'delete' && editing && confirm(`Delete ${editing.name}?`)) {
    state.bots.splice(state.bots.indexOf(editing), 1);
    if (!state.bots.length) state.bots.push(starter());
    state.current = 0;
  } else return;
  save();
  render();
};

$('model').replaceChildren(...MODELS.map((m) => new Option(m.label, m.key)));
$('load').disabled = true;
render();
const adapter = await navigator.gpu?.requestAdapter().catch(() => null);
$('model').value = defaultModel(state.model, !!adapter);
$('load').disabled = false;

// The service worker adds the headers that let the processor models use several cores.
// They only apply after a reload, so reload once.
if (navigator.serviceWorker) {
  await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
  if (!crossOriginIsolated && !sessionStorage.getItem('reloaded') && !engine) {
    sessionStorage.setItem('reloaded', '1');
    location.reload();
  }
}
