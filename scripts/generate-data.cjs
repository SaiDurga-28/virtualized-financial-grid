const fs = require("fs");
const { faker } = require("@faker-js/faker");

const TOTAL = 1_000_000;
const filePath = "./public/transactions.json";

const stream = fs.createWriteStream(filePath);

stream.write("[\n");

for (let i = 0; i < TOTAL; i++) {
  const record = {
    id: i,
    date: faker.date.past().toISOString(),
    merchant: faker.company.name(),
    category: faker.commerce.department(),
    amount: parseFloat(faker.finance.amount(1, 10000)),
    status: faker.helpers.arrayElement(["Completed", "Pending", "Failed"]),
    description: faker.commerce.productDescription(),
  };

  stream.write(JSON.stringify(record));
  if (i < TOTAL - 1) stream.write(",\n");
}

stream.write("\n]");
stream.end();

console.log("1,000,000 transactions generated.");