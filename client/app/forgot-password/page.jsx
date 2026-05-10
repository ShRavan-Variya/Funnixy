import { AuthForm } from "@/components/auth-form";
import { FormShell } from "@/components/form-shell";

export default function ForgotPasswordPage() {
  return (
    <FormShell title="Forgot password" subtitle="Hook this flow to your email provider or auth service later.">
      <AuthForm mode="forgot" />
    </FormShell>
  );
}
