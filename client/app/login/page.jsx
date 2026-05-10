import { AuthForm } from "@/components/auth-form";
import { FormShell } from "@/components/form-shell";

export default function LoginPage() {
  return (
    <FormShell title="Welcome back" subtitle="Sign in to track orders, save products, and check out faster.">
      <AuthForm mode="login" />
    </FormShell>
  );
}
