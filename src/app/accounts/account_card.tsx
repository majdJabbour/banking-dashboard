"use client";

import { useState } from "react";
import type { Account } from "./account_model";

type AccountCardProps = Pick<Account, "name" | "balance" | "currency">;

export function AccountCard({ name, balance, currency }: AccountCardProps) {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const formattedBalance = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency,
  }).format(balance);

  return (
    <article>
      <h2>{name}</h2>

      <p>{isBalanceVisible ? formattedBalance : "••••••"}</p>

      <button
        type="button"
        aria-pressed={!isBalanceVisible}
        onClick={() => setIsBalanceVisible((prev) => !prev)}
      >
        {isBalanceVisible ? "Hide" : "Show"}
      </button>
    </article>
  );
}
