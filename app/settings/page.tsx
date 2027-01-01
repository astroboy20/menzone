import type { Metadata } from 'next'
import { AppShell } from '@/components/app/app-shell'
import { SettingsScreen } from '@/components/settings/settings-screen'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your Menzone identity, privacy preferences and blocked accounts.',
}

export default function SettingsPage() {
  return (
    <AppShell>
      <SettingsScreen />
    </AppShell>
  )
}
