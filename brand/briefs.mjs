// Keep both panels readable without JavaScript; enhance each brief independently.
for (const brief of document.querySelectorAll('.agent-brief')) {
  const viewport = brief.querySelector('.brief-viewport');
  const reading = brief.querySelector('.brief-reading');
  const instructions = brief.querySelector('.brief-instructions');
  const explore = brief.querySelector('.brief-explore');
  const back = brief.querySelector('.brief-back');
  let expanded = false;
  const resize = () => {
    viewport.style.height = `${(expanded ? instructions : reading).getBoundingClientRect().height}px`;
  };
  const show = (next, moveFocus = true) => {
    expanded = next;
    reading.inert = next;
    instructions.inert = !next;
    reading.setAttribute('aria-hidden', String(next));
    instructions.setAttribute('aria-hidden', String(!next));
    explore.setAttribute('aria-expanded', String(next));
    brief.classList.toggle('is-exploring', next);
    resize();
    if (moveFocus) (next ? back : explore).focus({ preventScroll: true });
  };
  explore.hidden = back.hidden = false;
  brief.classList.add('brief-slider');
  show(false, false);
  explore.addEventListener('click', () => show(true));
  back.addEventListener('click', () => show(false));
  brief.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded) {
      event.preventDefault();
      show(false);
    }
  });
  const observer = new ResizeObserver(resize);
  observer.observe(reading);
  observer.observe(instructions);
}

for (const editor of document.querySelectorAll('.skill-content')) {
  const block = editor.querySelector('.prompt-text');
  const button = editor.querySelector('button.skill-prompt');
  const status = editor.querySelector('.copy-status');
  if (!block || !button || !status) continue;

  const copiedMessage = editor.dataset.copiedMessage || 'Prompt copied.';
  let resetLabel;
  button.addEventListener('click', async () => {
    clearTimeout(resetLabel);
    button.textContent = 'Copy';
    status.classList.remove('copy-error');
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(block.textContent);
    } catch {
      status.classList.add('copy-error');
      const selection = window.getSelection();
      if (!selection) {
        status.textContent = 'Select and copy the text.';
        return;
      }
      selection.selectAllChildren(block);
      status.textContent = 'Text selected. Use your device’s Copy command.';
      return;
    }
    button.textContent = copiedMessage;
    status.textContent = copiedMessage;
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => { button.textContent = 'Copy'; }, 1500);
  });
  button.hidden = false;
}
