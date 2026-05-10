import { AuthForm } from "@/components/auth-form";
import { FormShell } from "@/components/form-shell";

export default function RegisterPage() {
  return (
    <FormShell title="Create your account" subtitle="A smooth first-party signup flow for stronger retention.">
      <AuthForm mode="register" />
    </FormShell>
  );
}
