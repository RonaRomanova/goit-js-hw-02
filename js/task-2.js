// Task 2 Форматування повідомлення

function formatMessage(message, maxLength) {
  // Перевіряємо, чи довжина рядка не перевищує максимальну довжину
  if (message.length <= maxLength) {
    return message; // Повертаємо початковий рядок без змін
  } else {
    // Обрізаємо рядок до maxLength символів і додаємо трикрапку
    return message.slice(0, maxLength) + "...";
  }
}

console.log(formatMessage("Curabitur ligula sapien", 16)); // "Curabitur ligula..."
console.log(formatMessage("Curabitur ligula sapien", 23)); // "Curabitur ligula sapien"
console.log(formatMessage("Vestibulum facilisis purus nec", 20)); // "Vestibulum facilisis..."
console.log(formatMessage("Vestibulum facilisis purus nec", 30)); // "Vestibulum facilisis purus nec"
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 15)); // "Nunc sed turpis..."
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 41)); // "Nunc sed turpis a felis in nunc fringilla"

