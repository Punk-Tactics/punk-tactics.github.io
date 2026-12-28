/* The little that ties a page's markup to its script: named elements, clicks, and text that follows the page's state */
class DCLogic {
  constructor(props) { this.props = props; }
  setState(change, done) { Object.assign(this.state, change); this.update(); if (done) done(); }
  update() {
    const v = this.renderVals(), all = (s, f) => document.querySelectorAll(s).forEach(f), fill = (s) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
    all('[data-if]', (e) => { e.style.display = v[e.dataset.if] ? 'contents' : 'none'; });
    all('[data-text]', (e) => { e.textContent = v[e.dataset.text]; });
    all('[data-bind-style]', (e) => { e.style.cssText = fill(e.getAttribute('data-bind-style')); });
    all('[data-bind-aria-label]', (e) => { e.setAttribute('aria-label', fill(e.getAttribute('data-bind-aria-label'))); });
  }
}
function mount(Page) {
  const page = new Page({}), v = page.renderVals();
  document.querySelectorAll('[data-ref]').forEach((e) => v[e.dataset.ref](e));
  for (const type of ['click', 'pointerdown', 'pointerup']) document.querySelectorAll(`[data-on-${type}]`).forEach((e) => { const name = e.getAttribute(`data-on-${type}`); e.addEventListener(type, (event) => page.renderVals()[name](event)); });
  page.componentDidMount();
}
