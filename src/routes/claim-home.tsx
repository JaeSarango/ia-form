import { createFileRoute } from '@tanstack/react-router'
import ClaimHome from '@/app/features/claim-home/ClaimHome'

export const Route = createFileRoute('/claim-home')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ClaimHome />
}
