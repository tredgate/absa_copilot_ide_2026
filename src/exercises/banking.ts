function calculateTransactionFee(
  amount: number,
  accountType: "standard" | "premium",
): number {
  if (accountType === "standard") {
    return amount * 0.02; // 2% fee for standard accounts
  } else if (accountType === "premium") {
    return amount * 0.01; // 1% fee for premium accounts
  }
  return 0;
}

console.log(
  "Transaction fee for standard account: " +
    calculateTransactionFee(100, "standard"),
);
console.log(
  "Transaction fee for premium account: " +
    calculateTransactionFee(100, "premium"),
);
