import React from 'react';
import { AuthSplitShell } from '../../modules/auth/presentation/organisms/AuthSplitShell';
import { OnboardingWizard } from '../../modules/auth/presentation/organisms/OnboardingWizard';

export default function OnboardingPage() {
  return (
    <AuthSplitShell>
      <OnboardingWizard />
    </AuthSplitShell>
  );
}
