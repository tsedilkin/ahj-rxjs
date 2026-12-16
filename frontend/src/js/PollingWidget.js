import { interval, of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { catchError, exhaustMap, map, startWith } from 'rxjs/operators';
import { formatReceived, truncateSubject } from './format';

const POLL_MS = 5000;

export default class PollingWidget {
  constructor(container, getHost) {
    this.container = container;
    this.getHost = getHost;
    this.subscription = null;
    this.seenIds = new Set();
    this.tbody = null;
  }

  bindToDOM() {
    this.container.innerHTML = `
      <section class="inbox">
        <h1 class="inbox__title">Входящие</h1>
        <div class="inbox__table-wrap">
          <table class="inbox__table">
            <tbody class="inbox__body"></tbody>
          </table>
        </div>
        <p class="inbox__hint">Опрос сервера каждые ${POLL_MS / 1000} с (RxJS interval + ajax)</p>
      </section>
    `;
    this.tbody = this.container.querySelector('.inbox__body');
  }

  start() {
    this.stop();

    this.subscription = interval(POLL_MS)
      .pipe(
        startWith(0),
        exhaustMap(() => {
          const url = `${this.getHost()}/messages/unread`;
          return ajax.getJSON(url).pipe(
            map((response) => (response && Array.isArray(response.messages) ? response.messages : [])),
            catchError(() => of([]))
          );
        })
      )
      .subscribe((messages) => {
        this.prependMessages(messages);
      });
  }

  stop() {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
  }

  prependMessages(messages) {
    if (!this.tbody || !messages.length) {
      return;
    }

    const fresh = messages.filter((msg) => msg && msg.id && !this.seenIds.has(msg.id));
    if (!fresh.length) {
      return;
    }

    fresh.forEach((msg) => this.seenIds.add(msg.id));

    // Новые сверху: вставляем в обратном порядке пачки, чтобы первый в ответе был выше
    const fragment = document.createDocumentFragment();
    [...fresh].reverse().forEach((msg) => {
      fragment.appendChild(this.createRow(msg));
    });

    this.tbody.insertBefore(fragment, this.tbody.firstChild);
  }

  createRow(message) {
    const tr = document.createElement('tr');
    tr.className = 'inbox__row';
    tr.dataset.id = message.id;

    const from = document.createElement('td');
    from.className = 'inbox__from';
    from.textContent = message.from || '';

    const subject = document.createElement('td');
    subject.className = 'inbox__subject';
    subject.textContent = truncateSubject(message.subject);
    subject.title = message.subject || '';

    const received = document.createElement('td');
    received.className = 'inbox__received';
    received.textContent = formatReceived(message.received);

    tr.append(from, subject, received);
    return tr;
  }
}
