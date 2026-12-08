import { Redirect } from 'expo-router';

/** The community opens later in MUT Premium; until then this page leads to its "coming soon" screen. */
export default function CommunitySoonRedirect() {
  return <Redirect href="/community" />;
}
