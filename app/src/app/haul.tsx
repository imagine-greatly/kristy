import { SettingsButton } from '@/components/auth/Settings';
import { SurfaceScaffold } from '@/components/SurfaceScaffold';

// Haul. Empty state copy is the locked iOS empty Haul line (kristy/CLAUDE.md).
export default function HaulScreen() {
  return (
    <SurfaceScaffold
      eyebrow="Haul"
      title="Your haul"
      action={<SettingsButton />}
      note="Finish a trip and it lands here. Next week starts from what you actually bought."
    />
  );
}
