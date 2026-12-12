const bill = document.getElementById('bill');
const percent = document.getElementById('percent');
const tipOut = document.getElementById('tip');
const totalOut = document.getElementById('total');

function update() {
  const amount = parseFloat(bill.value) || 0;
  const tip = amount * Number(percent.value) / 100;
  tipOut.textContent = tip.toFixed(2);
  totalOut.textContent = (amount + tip).toFixed(2);
}

bill.addEventListener('input', update);
percent.addEventListener('change', update);
update();
