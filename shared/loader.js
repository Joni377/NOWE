// Ladeanzeige: drei Punkte, die nacheinander pulsieren, mit kurzem Text.
// text ist ein fester Text aus dem Code, nicht aus Nutzereingaben.
export function loaderHtml(text = 'Lade') {
    return `<span class="nowe-loader" role="status" aria-live="polite"><span class="nowe-loader__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="nowe-loader__text">${text}…</span></span>`;
}
