// Entry point — redirects based on onboarding state
import { Redirect } from 'expo-router';
import { useAppStore } from '../src/stores/useAppStore';

export default function Index() {
  const onboardingComplete = useAppStore((s) => s.onboardingComplete);
  return <Redirect href={onboardingComplete ? '/(main)' : '/(onboarding)'} />;
}
