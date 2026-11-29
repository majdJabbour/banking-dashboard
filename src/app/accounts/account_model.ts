export type Account = {
  id: string;
  name: string;
  balance: number;
  currency: "EUR" | "USD";
};

export const accounts: Account[] = [
  {
    id: "acc-1",
    name: "Current Account",
    balance: 12500,
    currency: "EUR",
  },
  {
    id: "acc-2",
    name: "Savings Account",
    balance: 8300,
    currency: "EUR",
  },
  {
    id: "acc-3",
    name: "USD Account",
    balance: 4200,
    currency: "USD",
  },
];