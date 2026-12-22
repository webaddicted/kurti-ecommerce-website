import { AccountDemoNote, AccountShell } from "@/components/AccountShell";
import { AccountLoginForm } from "@/components/AccountLoginForm";

export default function AccountLoginPage() {
  return (
    <AccountShell title="Sign in">
      <AccountDemoNote />
      <AccountLoginForm />
    </AccountShell>
  );
}