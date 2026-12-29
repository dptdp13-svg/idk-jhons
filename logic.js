export const MODELS = [
  { key: 'hermes3', label: 'Hermes 3, 3B: best for phones (about 2 GB)', base: 'Hermes-3-Llama-3.2-3B' },
  { key: 'hermes8', label: 'Hermes 3, 8B: smarter, for a good PC (about 5 GB)', base: 'Hermes-3-Llama-3.1-8B' },
  { key: 'small', label: 'Llama 1B: small and fast, refuses more (under 1 GB)', base: 'Llama-3.2-1B-Instruct' },
];

export const modelId = (model, hasF16) => `${model.base}-q4${hasF16 ? 'f16' : 'f32'}_1-MLC`;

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
