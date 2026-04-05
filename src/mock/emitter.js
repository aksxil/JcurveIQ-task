export function startMockRun(events, onEvent) {
  let i = 0;

  function emitNext() {
    if (i >= events.length) return;

    onEvent(events[i]);
    i++;

    setTimeout(emitNext, 1000); // simulate real-time
  }

  emitNext();
}