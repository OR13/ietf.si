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

for (const button of document.querySelectorAll('button.skill-prompt')) {
  const text = button.querySelector('.prompt-text');
  const status = document.getElementById(button.getAttribute('aria-describedby'));
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(text.textContent.trim());
      status.textContent = 'Prompt copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Could not copy automatically. The prompt is selected; copy it manually.';
    }
  });
}
