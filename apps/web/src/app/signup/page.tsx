import React from 'react';
import { AuthSplitShell } from '../../modules/auth/presentation/organisms/AuthSplitShell';
import { AuthFormCard } from '../../modules/auth/presentation/molecules/AuthFormCard';

export default function SignupPage() {
  return (
    <AuthSplitShell>
      <AuthFormCard mode="SIGNUP" />
    </AuthSplitShell>
  );
}
