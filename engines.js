// Both engines return { reply(messages, onText), stop() }.
import { modelId } from './logic.js';

const settings = { temperature: 0.8, max_tokens: 500 };

export async function loadGpu(model, onStatus) {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter) throw new Error('This browser cannot use the graphics chip (no WebGPU)');
  const { CreateWebWorkerMLCEngine } = await import('./vendor/web-llm.js');
  const worker = new Worker('worker.js', { type: 'module' });
  let engine;
  try {
    engine = await CreateWebWorkerMLCEngine(worker, modelId(model, adapter.features.has('shader-f16')), {
      initProgressCallback: (p) => onStatus(p.text),
    });
  } catch (error) {
    worker.terminate();
    throw error;
  }
  return {
    async reply(messages, onText) {
      const stream = await engine.chat.completions.create({ messages, stream: true, ...settings });
      for await (const chunk of stream) onText(chunk.choices[0]?.delta?.content ?? '');
    },
    stop: () => engine.interruptGenerate(),
  };
}

export async function loadCpu(model, onStatus) {
  const { Wllama } = await import('./vendor/wllama.js');
  const wllama = new Wllama({ default: new URL('./vendor/wllama.wasm', import.meta.url).href }, { suppressNativeLog: true });
  try {
    await wllama.loadModelFromHF({ repo: model.repo, file: model.file }, {
      n_ctx: 4096,
      n_gpu_layers: 0,
      progressCallback: ({ loaded, total }) => onStatus(loaded < total
        ? `Downloading: ${Math.floor((loaded / total) * 100)}% of ${(total / 1e9).toFixed(1)} GB`
        : 'Starting the AI. This can take a minute…'),
    });
  } catch (error) {
    await wllama.exit().catch(() => {});
    throw error;
  }
  let abort;
  return {
    async reply(messages, onText) {
      abort = new AbortController();
      try {
        const stream = await wllama.createChatCompletion({ messages, stream: true, abortSignal: abort.signal, ...settings });
        for await (const chunk of stream) onText(chunk.choices[0]?.delta?.content ?? '');
      } catch (error) {
        if (!abort.signal.aborted) throw error;
      }
    },
    stop: () => abort?.abort(),
  };
}
