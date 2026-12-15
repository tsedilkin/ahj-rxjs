import PollingWidget from './PollingWidget';
import {
  backendHelpMessage,
  getHttpHost,
  isLikelyUnreachableLocalBackend,
  setHttpHost,
} from './config';

export default class App {
  constructor(root) {
    this.root = root;
    this.widget = null;
  }

  init() {
    this.root.innerHTML = `
      <div class="page">
        <div class="backend-bar" hidden>
          <p class="backend-bar__text"></p>
          <form class="backend-bar__form">
            <label class="backend-bar__label">
              Адрес сервера
              <input
                class="backend-bar__input"
                type="url"
                name="host"
                placeholder="http://localhost:3000"
                required
              />
            </label>
            <button class="backend-bar__btn" type="submit">Сохранить</button>
          </form>
        </div>
        <div class="widget-root"></div>
      </div>
    `;

    const bar = this.root.querySelector('.backend-bar');
    const barText = this.root.querySelector('.backend-bar__text');
    const form = this.root.querySelector('.backend-bar__form');
    const input = this.root.querySelector('.backend-bar__input');
    const widgetRoot = this.root.querySelector('.widget-root');

    input.value = getHttpHost();

    if (isLikelyUnreachableLocalBackend()) {
      bar.hidden = false;
      barText.textContent = backendHelpMessage();
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      setHttpHost(input.value);
      bar.hidden = true;
      if (this.widget) {
        this.widget.start();
      }
    });

    this.widget = new PollingWidget(widgetRoot, getHttpHost);
    this.widget.bindToDOM();
    this.widget.start();
  }
}
