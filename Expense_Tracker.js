const monthlyBudget = 1000;
const expenses = {
    "Food": 180,
    "Rent": 550,
    "Hobby": 120
};
let totalSpent = 0;
console.log(`Monthly Budget: $${monthlyBudget}`);
console.log("----------------------------");
for (let category in expenses) {
    let amount = expenses[category];
        let percentage = (amount / monthlyBudget) * 100;
      console.log(`${category}: $${amount} (${percentage.toFixed(1)}%)`);
        totalSpent += amount;
}
console.log("----------------------------");
console.log(`Total Spent: $${totalSpent}`);
let remainingBalance = monthlyBudget - totalSpent;
console.log(`Remaining: $${remainingBalance}`);
