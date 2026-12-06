const tabs = await (await fetch("http://127.0.0.1:9223/json")).json() as { type: string; url: string; webSocketDebuggerUrl: string }[];
const page = tabs.find((tab) => tab.type === "page" && tab.url.includes("3041"));
if (!page) throw new Error("Portfolio tab unavailable");

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise<void>((resolve, reject) => {
  ws.addEventListener("open", () => resolve(), { once: true });
  ws.addEventListener("error", (event) => reject(event), { once: true });
});
let nextId = 1;
const pending = new Map<number, (value: any) => void>();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data as string);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)!(message);
    pending.delete(message.id);
  }
});
const call = (method: string, params: Record<string, unknown> = {}) => new Promise<any>((resolve) => {
  const id = nextId++;
  pending.set(id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression: string) => {
  const result = await call("Runtime.evaluate", { expression, returnByValue: true });
  return result.result?.result?.value;
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

await call("Runtime.enable");
await sleep(1200);
const dimensions = await evaluate("({max: document.scrollingElement.scrollHeight - innerHeight, height: document.scrollingElement.scrollHeight})");
await evaluate("window.scrollTo(0, document.scrollingElement.scrollHeight - innerHeight - 650)");
await sleep(350);
await call("Input.dispatchMouseEvent", { type: "mouseWheel", x: 950, y: 550, deltaX: 0, deltaY: 1100 });
const samples: { t: number; y: number }[] = [];
for (let i = 0; i < 100; i++) {
  samples.push({ t: i * 30, y: await evaluate("window.scrollY") });
  await sleep(30);
}
const tail = samples.slice(-30).map((sample) => sample.y);
const deltas = samples.slice(1).map((sample, i) => sample.y - samples[i].y);
const reverseSteps = deltas.filter((delta) => delta < -0.5).length;
const summary = {
  dimensions,
  start: samples[0],
  finish: samples.at(-1),
  reverseSteps,
  tailRange: Math.max(...tail) - Math.min(...tail),
  tail: tail.slice(-8),
};
console.log(JSON.stringify(summary));
ws.close();
if (reverseSteps > 0 || summary.tailRange > 1) process.exit(1);
