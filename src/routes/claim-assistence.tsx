import { createFileRoute } from '@tanstack/react-router'
import ClaimAssistance from '@/app/features/claim-assistance/ClaimAssistance'

export const Route = createFileRoute('/claim-assistence')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ClaimAssistance />
}
