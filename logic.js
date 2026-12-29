// cpu models run on the processor (no WebGPU needed). The others run on the graphics chip.
export const MODELS = [
  { key: 'hermes3', label: 'Graphics chip: Hermes 3, 3B (about 2 GB)', base: 'Hermes-3-Llama-3.2-3B' },
  { key: 'hermes8', label: 'Graphics chip: Hermes 3, 8B, good PC only (about 5 GB)', base: 'Hermes-3-Llama-3.1-8B' },
  { key: 'small', label: 'Graphics chip: Llama 1B, refuses more (under 1 GB)', base: 'Llama-3.2-1B-Instruct' },
  { key: 'cpu1', cpu: true, label: 'Processor: Llama 1B unfiltered, faster (about 1 GB)', repo: 'mradermacher/Llama-3.2-1B-Instruct-abliterated-GGUF', file: 'Llama-3.2-1B-Instruct-abliterated.Q4_K_M.gguf' },
  { key: 'cpu3', cpu: true, label: 'Processor: Hermes 3, 3B, smarter but slow (about 2 GB)', repo: 'NousResearch/Hermes-3-Llama-3.2-3B-GGUF', file: 'Hermes-3-Llama-3.2-3B.Q4_K_M.gguf' },
];

export const modelId = (model, hasF16) => `${model.base}-q4${hasF16 ? 'f16' : 'f32'}_1-MLC`;

// Keep the saved choice if it can run here, otherwise pick one that can.
export function defaultModel(saved, hasGpu) {
  const model = MODELS.find((m) => m.key === saved);
  if (model && (hasGpu || model.cpu)) return model.key;
  return hasGpu ? 'hermes3' : 'cpu1';
}

// The models hold about 4096 tokens. Leave room for the reply.
const BUDGET_CHARS = 8500;

export function buildMessages(bot, history) {
  const system = `You are ${bot.name}. ${bot.persona}\nStay in character as ${bot.name} and reply to the user directly.`.slice(0, 4000);
  let room = BUDGET_CHARS - system.length;
  const kept = [];
  for (let i = history.length - 1; i >= 0; i--) {
    const { role, content } = history[i];
    if (content.length > room) {
      if (!kept.length) kept.unshift({ role, content: content.slice(-room) });
      break;
    }
    room -= content.length;
    kept.unshift({ role, content });
  }
  return [{ role: 'system', content: system }, ...kept];
}
