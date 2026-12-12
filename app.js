const bill = document.getElementById('bill');
const percent = document.getElementById('percent');
const people = document.getElementById('people');
const tipOut = document.getElementById('tip');
const totalOut = document.getElementById('total');
const eachOut = document.getElementById('each');

function splitBetween(total, count) {
  return total / count;
}

function update() {
  const amount = parseFloat(bill.value);
  const tip = amount * Number(percent.value) / 100;
  tipOut.textContent = tip.toFixed(2);
  totalOut.textContent = (amount + tip).toFixed(2);
  eachOut.textContent = splitBetween(amount + tip, Number(people.value)).toFixed(2);
}

bill.addEventListener('input', update);
percent.addEventListener('change', update);
people.addEventListener('input', update);
update();
