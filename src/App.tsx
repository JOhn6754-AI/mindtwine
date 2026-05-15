import { AppShell } from '@/components/layout/AppShell'
import { Toaster } from '@/components/ui/toaster'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'

function AppInner() {
  useKeyboardShortcuts()
  return (
    <>
      <AppShell />
      <Toaster />
    </>
  )
}

export default function App() {
  return <AppInner />
}
