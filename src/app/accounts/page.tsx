import { AccountCard } from "./account_card";
import { SessionTimer } from "@/features/session/components/session_timer";
import { getAccounts } from "./server/get_accounts";

export default async function AccountsPage() {
  const accounts = await getAccounts();

  return (
    <main>
      <h1>My Accounts</h1>

      <ul>
        {accounts.map(account => (
          <li key={account.id}>
            <AccountCard
              name={account.name}
              balance={account.balance}
              currency={account.currency}
            />
          </li>
        ))}
      </ul>
      <SessionTimer/>
    </main>
  );
}