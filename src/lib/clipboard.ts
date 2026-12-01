export type CopyResult = 'copied' | 'selected';

function selectContents(el: HTMLElement): void {
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

export async function copyText(text: string, fallbackEl: HTMLElement | null): Promise<CopyResult> {
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    if (fallbackEl) selectContents(fallbackEl);
    return 'selected';
  }
}
