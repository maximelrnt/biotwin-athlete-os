import React from 'react';
import { AuthSplitShell } from '../../modules/auth/presentation/organisms/AuthSplitShell';
import { ResetPasswordCard } from '../../modules/auth/presentation/molecules/ResetPasswordCard';

export default function ResetPasswordPage() {
  return (
    <AuthSplitShell>
      <ResetPasswordCard />
    </AuthSplitShell>
  );
}
