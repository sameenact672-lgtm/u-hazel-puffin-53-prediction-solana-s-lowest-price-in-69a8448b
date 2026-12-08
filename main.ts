import { mkdirSync, writeFileSync } from "node:fs";

const lowestPriceCall = "SOL's lowest price in the next 24 hours will be $57.4.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lowestPriceCall + "\n", "utf8");
console.log(lowestPriceCall);
