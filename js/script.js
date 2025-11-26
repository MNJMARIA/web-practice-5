// js/script.js
// Лаба №5, варіант 4 — повністю робочий скрипт

document.addEventListener('DOMContentLoaded', () => {

  // 1. Міняємо місцями вміст блоку 1 (header) і блоку 6 (footer)
  const block1 = document.querySelector('.block1');
  const block6 = document.querySelector('.block6');
  const temp = block1.innerHTML;
  block1.innerHTML = block6.innerHTML;
  block6.innerHTML = temp;

  // 2. Площа ромба
  const d1 = 12;   // можна міняти значення
  const d2 = 8;
  const area = (d1 * d2) / 2;
  document.getElementById('rhombus-result').textContent = 
    `Площа ромба: ${area} (d₁ = ${d1}, d₂ = ${d2})`;

    // 3. Перевірка трикутника + cookies — ПРАВИЛЬНА РЕАЛІЗАЦІЯ
  const triangleDiv = document.getElementById('triangle-check');

  const setCookie = (name, value, days = 365) => {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${encodeURIComponent(value)};expires=${date.toUTCString()};path=/`;
  };

  const getCookie = (name) => {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
  };

  const deleteCookie = (name) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  };

  // Якщо cookie вже є — приховуємо форму і питаємо про видалення
  if (getCookie('triangleResult')) {
    const savedResult = getCookie('triangleResult');
    
    // Форма завжди прихована, якщо є cookie
    triangleDiv.style.display = 'none';

    const userChoice = confirm(`${savedResult}\n\nВидалити збережені дані з cookies?`);
    
    if (userChoice) {
      // Підтвердив — видаляємо і повертаємо форму
      deleteCookie('triangleResult');
      location.reload();
    } else {
      // Відмовився — залишаємо cookie і тримаємо форму прихованою
      alert('Дані залишено в cookies. Перезавантажте сторінку ще раз, щоб ввести нові значення.');
      // Форма залишається прихованою — це правильно!
    }
  } else {
    // Cookie немає — показуємо форму і вішаємо обробник
    triangleDiv.style.display = 'block'; // на всяк випадок

    document.getElementById('check-triangle').addEventListener('click', () => {
      const a = parseFloat(document.getElementById('a').value);
      const b = parseFloat(document.getElementById('b').value);
      const c = parseFloat(document.getElementById('c').value);

      if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
        alert('Введіть додатні числа!');
        return;
      }

      const canBuild = (a + b > c) && (a + c > b) && (b + c > a);
      const resultMsg = `Сторони ${a}, ${b}, ${c} → трикутник ${canBuild ? 'МОЖНА' : 'НЕМОЖНА'} побудувати`;

      alert(resultMsg);
      setCookie('triangleResult', resultMsg);

      // Після першої перевірки — ховаємо форму (бо тепер cookie є)
      triangleDiv.style.display = 'none';
    });
  }

  // 4. Курсив у блоці 2 при mouseover + localStorage
  const block2 = document.querySelector('.block2');
  const italicRadio = document.querySelector('input[name="italic"]');

  // Відновлюємо стан при завантаженні
  if (localStorage.getItem('italicBlock2') === 'true') {
    block2.style.fontStyle = 'italic';
    italicRadio.checked = true;
  }

  italicRadio.addEventListener('change', () => {
    const isItalic = italicRadio.checked;
    block2.style.fontStyle = isItalic ? 'italic' : 'normal';
    localStorage.setItem('italicBlock2', isItalic);
  });

  block2.addEventListener('mouseenter', () => {
    if (localStorage.getItem('italicBlock2') === 'true') {
      block2.style.fontStyle = 'italic';
    }
  });

  // 5. Нумеровані списки з зеброю у всіх блоках 1-6
  const applyZebra = (listId) => {
    document.querySelectorAll(`#${listId} li`).forEach((li, idx) => {
      li.style.backgroundColor = idx % 2 === 0 ? '#ffffff' : '#000000';
      li.style.color = idx % 2 === 0 ? '#000000' : '#ffffff';
      li.style.padding = '6px 10px';
      li.style.margin = '3px 0';
    });
  };

  // Клік по посиланню «Створити нумерований список»
document.querySelectorAll('.create-list').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const blockNum = link.dataset.block;
    const block = document.querySelector(`.block${blockNum}`);

    block.innerHTML = `
      <input type="text" id="item-${blockNum}" placeholder="Введіть пункт списку">
      <button data-add="${blockNum}">Додати</button>
      <button data-save="${blockNum}">Зберегти в localStorage</button>
      
      <!-- Ось тут додаємо кнопку очищення -->
      <button data-clear="${blockNum}" style="background:#c33; color:white; margin-left:8px; padding:8px 12px; border:none; border-radius:4px; cursor:pointer;">
        Очистити список і повернути початковий вміст
      </button>
      
      <ol id="list-${blockNum}"></ol>
    `;

    // Відновлюємо збережений список (якщо є)
    const savedHTML = localStorage.getItem(`listBlock${blockNum}`);
    if (savedHTML) {
      document.getElementById(`list-${blockNum}`).innerHTML = savedHTML;
      applyZebra(`list-${blockNum}`);
    }

    // Додавання нового пункту
    document.querySelector(`[data-add="${blockNum}"]`).addEventListener('click', () => {
      const input = document.getElementById(`item-${blockNum}`);
      const text = input.value.trim();
      if (text) {
        const li = document.createElement('li');
        li.textContent = text;
        document.getElementById(`list-${blockNum}`).appendChild(li);
        input.value = '';
        applyZebra(`list-${blockNum}`);
      }
    });

    // Збереження списку
    document.querySelector(`[data-save="${blockNum}"]`).addEventListener('click', () => {
      const currentHTML = document.getElementById(`list-${blockNum}`).innerHTML;
      localStorage.setItem(`listBlock${blockNum}`, currentHTML);
      alert('Список успішно збережено!');
    });
  });
});

  // При завантаженні сторінки — відновлюємо всі збережені списки
  /*for (let i = 1; i <= 6; i++) {
    const saved = localStorage.getItem(`listBlock${i}`);
    if (saved) {
      const block = document.querySelector(`.block${i}`);
      if (block) {
        block.innerHTML = `<ol id="list-${i}">${saved}</ol>`;
        applyZebra(`list-${i}`);
      }
    }
  }
    */
     // При завантаженні сторінки — відновлюємо всі збережені списки + додаємо кнопки!
  for (let i = 1; i <= 6; i++) {
    const saved = localStorage.getItem(`listBlock${i}`);
    if (saved) {
      const block = document.querySelector(`.block${i}`);
      if (block) {
        block.innerHTML = `
          <div style="margin-bottom: 10px;">
            <input type="text" id="item-${i}" placeholder="Введіть новий пункт (якщо треба)">
            <button data-add="${i}">Додати</button>
            <button data-save="${i}">Оновити збереження</button>
            <button data-clear="${i}" style="background:#c33; color:white; margin-left:8px; padding:8px 12px; border:none; border-radius:4px;">
              Очистити список і повернути початковий вигляд
            </button>
          </div>
          <ol id="list-${i}">${saved}</ol>
        `;

        // Зебра
        applyZebra(`list-${i}`);

        // Додавання нового пункту
        document.querySelector(`[data-add="${i}"]`).onclick = () => {
          const input = document.getElementById(`item-${i}`);
          const text = input.value.trim();
          if (text) {
            const li = document.createElement('li');
            li.textContent = text;
            document.getElementById(`list-${i}`).appendChild(li);
            input.value = '';
            applyZebra(`list-${i}`);
          }
        };

        // Оновлення збереження
        document.querySelector(`[data-save="${i}"]`).onclick = () => {
          localStorage.setItem(`listBlock${i}`, document.getElementById(`list-${i}`).innerHTML);
          alert('Список оновлено!');
        };
      }
    }
  }
});

// УНІВЕРСАЛЬНА КНОПКА ОЧИЩЕННЯ (додай в самий кінець script.js)
document.addEventListener('click', function(e) {
  if (e.target.hasAttribute('data-clear')) {
    const num = e.target.getAttribute('data-clear');
    if (confirm(`Очистити збережений список у блоці ${num} і повернути початковий вигляд?`)) {
      localStorage.removeItem(`listBlock${num}`);
      location.reload(); // просте і надійне рішення
    }
  }
});