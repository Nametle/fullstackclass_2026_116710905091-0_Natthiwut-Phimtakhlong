class HistoryList extends HTMLElement {
  constructor() {
    super();
    this.history = [];
  }

  connectedCallback() {
    this.render();
  }

  setHistory(history) {
    this.history = history;
    this.render();
  }

  render() {
    this.innerHTML = '';

    const box = document.createElement('div');
    box.className = 'history-box';

    const title = document.createElement('h3');
    title.textContent = 'ประวัติการคำนวณ';
    box.appendChild(title);

    if (this.history.length === 0) {
      const emptyText = document.createElement('p');
      emptyText.className = 'empty-text';
      emptyText.textContent = 'ยังไม่มีประวัติการคำนวณ';
      box.appendChild(emptyText);
    } else {
      const list = document.createElement('ul');
      list.className = 'history-list';

      this.history.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item.text;
        list.appendChild(li);
      });

      box.appendChild(list);
    }

    this.appendChild(box);
  }
}

customElements.define('history-list', HistoryList);