class CalculatorApp extends HTMLElement {
  constructor() {
    super();
    this.history = []; 
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="container">
        <h2>เครื่องคิดเลข</h2>

        <form class="input-group">
          <input
            type="text"
            class="num1-input"
            placeholder="ตัวแปรที่ 1"
          />
          <input
            type="text"
            class="operator-input"
            placeholder="Operator (+, -, *, /)"
          />
          <input
            type="text"
            class="num2-input"
            placeholder="ตัวแปรที่ 2"
          />
          <button type="submit">คำนวณ</button>
        </form>

        <p class="error-text"></p>

        <!-- เรียกใช้ Component ย่อยภายใน Component หลัก -->
        <history-list></history-list>
      </div>
    `;

    this.form = this.querySelector('.input-group');
    this.num1Input = this.querySelector('.num1-input');
    this.operatorInput = this.querySelector('.operator-input');
    this.num2Input = this.querySelector('.num2-input');
    this.errorText = this.querySelector('.error-text');
    this.historyList = this.querySelector('history-list');

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCalculate();
    });
  }

  handleCalculate() {
    const trimmedNum1 = this.num1Input.value.trim();
    const trimmedOp = this.operatorInput.value.trim();
    const trimmedNum2 = this.num2Input.value.trim();

    const a = Number(trimmedNum1);
    const b = Number(trimmedNum2);

    if (
      trimmedNum1 === '' ||
      trimmedNum2 === '' ||
      !Number.isFinite(a) ||
      !Number.isFinite(b)
    ) {
      this.errorText.textContent =
        'กรุณากรอกตัวแปรที่ 1 และตัวแปรที่ 2 เป็นตัวเลขให้ถูกต้อง';
      return;
    }

    let result;

    switch (trimmedOp) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.errorText.textContent = 'ไม่สามารถหารด้วย 0 ได้';
          return;
        }
        result = a / b;
        break;
      default:
        this.errorText.textContent =
          'กรุณากรอก Operator ให้ถูกต้อง (+, -, *, /)';
        return;
    }

    const formattedResult = Number(result.toFixed(6));
    const recordText = `${a} ${trimmedOp} ${b} = ${formattedResult}`;

    this.history.push({ id: this.history.length + 1, text: recordText });
    this.historyList.setHistory(this.history);

    this.errorText.textContent = '';
  }
}

customElements.define('calculator-app', CalculatorApp);