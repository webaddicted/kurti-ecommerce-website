import { AccountDemoNote, AccountShell } from "@/components/AccountShell";
import { AccountRegisterForm } from "@/components/AccountRegisterForm";

export default function AccountRegisterPage() {
  return (
    <AccountShell title="Create account">
      <AccountDemoNote />
      <AccountRegisterForm />
    </AccountShell>
  );
}