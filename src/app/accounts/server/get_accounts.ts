import "server-only";
import type { Account } from "../types/account";


export async function getAccounts(): Promise<Account[]> {
   await new Promise((resolve) => setTimeout(resolve, 2000));
  return [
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
  ];
}