export interface ScannedLayerBox {
  id: string;
  label: string;
  agentName: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

export function scanBtLayers(): ScannedLayerBox[] {
  if (typeof document === 'undefined') return [];
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-bt-layer]'));
  const boxes: ScannedLayerBox[] = [];

  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const rect = el.getBoundingClientRect();
    if (rect.width < 12 || rect.height < 12) continue;
    boxes.push({
      id: `${el.dataset.btLayer ?? 'layer'}-${i}`,
      label: el.dataset.btLayer ?? 'Layer',
      agentName: el.dataset.btAgent ?? 'ShellAgent',
      left: Math.round(rect.left),
      top: Math.round(rect.top),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    });
  }
  return boxes;
}
