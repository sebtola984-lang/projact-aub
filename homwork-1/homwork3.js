function withdraw() {
  const amountInput = document.getElementById("amount");
  const result = document.getElementById("result");
  const amount = Number(amountInput.value);
  const balance = 20000;
  const denominations = [100, 50, 20, 10, 5, 1];

  if (amountInput.value.trim() === "" || !Number.isInteger(amount) || amount <= 0) {
    result.textContent = "Please enter a valid whole-dollar amount.";
    return;
  }

  if (amount > balance) {
    result.textContent = "Insufficient balance. Please enter a smaller amount.";
    return;
  }

  let remaining = amount;
  const lines = [`Withdrawal: $${amount}`];

  denominations.forEach((denomination) => {
    const count = Math.floor(remaining / denomination);
    remaining -= count * denomination;

    if (count > 0) {
      lines.push(`${count} x $${denomination} bill${count === 1 ? "" : "s"}`);
    }
  });

  result.textContent = lines.join("\n");
}
