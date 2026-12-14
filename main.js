"use strict";

// Лабораторна робота № 11. Варіант 1

// 1. Іменована функція. Сума чисел від 1 до n.
function calculateSum(n) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("Потрібне ціле n ≥ 0");
  }
  return n * (n + 1) / 2;
}

// 2. Функціональний вираз. Добуток двох чисел.
const multiply = function (a, b) {
  return a * b;
};

// 3. Стрілкова функція. Піднесення до степеня.
const power = (a, b) => a ** b;

// 4. Рекурсія. Сума перших n членів гармонічного ряду.
function harmonicSeries(n) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("Потрібне ціле n ≥ 0");
  }
  if (n === 0) return 0;
  if (n === 1) return 1;
  return harmonicSeries(n - 1) + 1 / n;
}

// 5. Замикання. Внутрішня функція пам'ятає свій множник.
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

// 6*. Колбек виконується один раз для кожного елемента множини.
function processSet(set, callback) {
  const results = [];
  for (const value of set) {
    results.push(callback(value));
  }
  return results;
}

// Приклад колбека для завдання 6*.
const square = x => x ** 2;

// Приклади для сторінки та консолі розробника.
if (typeof document !== "undefined") {
  const form = document.querySelector("form");
  const rows = form.querySelectorAll("tbody tr");

  function readNumber(text) {
    const number = Number(text.replace(",", "."));
    if (!text.trim() || !Number.isFinite(number)) {
      throw new Error("Введіть число");
    }
    return number;
  }

  function runExample(row) {
    const output = row.querySelector("output");
    const inputs = row.querySelectorAll("input");
    output.classList.remove("error");

    try {
      let result;
      if (row.id === "set") {
        const values = inputs[0].value.split(",").map(readNumber);
        const numbers = new Set(values);
        result = processSet(numbers, square);
      } else {
        const [a, b] = Array.from(inputs, input => readNumber(input.value));
        switch (row.id) {
          case "sum":
            result = calculateSum(a);
            if (!Number.isSafeInteger(result)) throw new Error("Зменште n");
            break;
          case "product":
            result = multiply(a, b);
            break;
          case "power":
            result = power(a, b);
            break;
          case "series":
            if (a > 1000) throw new Error("Введіть n ≤ 1000");
            result = harmonicSeries(a);
            break;
          case "closure": {
            const scale = createMultiplier(a);
            result = scale(b);
            break;
          }
        }
      }

      // Округлення стосується лише відображення.
      const values = Array.isArray(result) ? result : [result];
      if (!values.every(Number.isFinite)) throw new Error("Немає скінченного результату");
      const format = x => Number.isSafeInteger(x) ? x : Number(x.toPrecision(10));
      output.value = Array.isArray(result) ? "[" + result.map(format).join(", ") + "]" : format(result);

      const example = Array.from(row.querySelector("code").childNodes, node => {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent;
        return row.id === "set" ? node.value : readNumber(node.value);
      }).join("");
      console.log(example + " =", result);
    } catch (error) {
      output.value = error.message;
      output.classList.add("error");
    }
  }

  rows.forEach(runExample);
  form.addEventListener("input", event => runExample(event.target.closest("tr")));
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("reset", () => {
    // Браузер відновлює значення полів після події reset.
    setTimeout(() => rows.forEach(runExample), 0);
  });
}
