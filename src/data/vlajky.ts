/** Vlajky jazykov ako SVG (žiadne emoji). */
const F: Record<string, string> = {
sk:'<rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0b4ea2"/><rect y="10.67" width="24" height="5.33" fill="#ee1c25"/><path d="M4.2 4h6v5.2c0 1.9-1.6 3-3 3.6-1.4-.6-3-1.7-3-3.6z" fill="#ee1c25" stroke="#fff" stroke-width=".7"/><path d="M7.200 5.300v6M5.800 6.700h2.800M5.500 8.300h3.400" stroke="#fff" stroke-width=".8"/>',
cs:'<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#d7141a"/><path d="M0 0l12 8L0 16z" fill="#11457e"/>',
en:'<rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" stroke-width="1.2"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5.2"/><path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="3"/>',
de:'<rect width="24" height="5.34" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/><rect y="10.67" width="24" height="5.33" fill="#ffce00"/>',
hu:'<rect width="24" height="5.34" fill="#ce2939"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#477050"/>'};
export const vlajka = (l: string) => `<svg class="vlajka" viewBox="0 0 24 16" width="21" height="14" aria-hidden="true">${F[l] ?? ''}</svg>`;
