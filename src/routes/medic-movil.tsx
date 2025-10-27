import { createFileRoute } from '@tanstack/react-router'
import MedicMovil from '@/app/features/medic-movil/MedicMovil'

export const Route = createFileRoute('/medic-movil')({
  component: RouteComponent,
})

function RouteComponent() {
  return <MedicMovil />
}
