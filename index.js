// Static exchange rates (approximate, for demo)
const exchangeRates = {
  INR: { JPY: 1.82, CNY: 0.087, KRW: 16.15, SGD: 0.016, THB: 0.42, INR: 1 },
  JPY: { INR: 0.55, CNY: 0.048, KRW: 8.9, SGD: 0.0078, THB: 0.21, JPY: 1 },
  CNY: { INR: 11.45, JPY: 20.8, KRW: 183.5, SGD: 0.16, THB: 2.9, CNY: 1 },
  KRW: { INR: 0.062, JPY: 0.11, CNY: 0.0054, SGD: 0.00086, THB: 0.016, KRW: 1 },
  SGD: { INR: 61.3, JPY: 128.6, CNY: 6.22, KRW: 1162.4, THB: 36.5, SGD: 1 },
  THB: { INR: 2.38, JPY: 4.8, CNY: 0.34, KRW: 31.82, SGD: 0.027, THB: 1 }
};

document.getElementById("convertBtn").addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultText = document.getElementById("resultText");

  if (isNaN(amount) || amount <= 0) {
    resultText.textContent = "Please enter a valid amount!";
    return;
  }

  const rate = exchangeRates[from][to];
  const converted = (amount * rate).toFixed(2);
  resultText.textContent = `${amount} ${from} = ${converted} ${to}`;
});
