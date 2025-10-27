import { createFileRoute } from '@tanstack/react-router'
import Home from '@/app/features/home/Home'
// import logo from '../logo.svg'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      <Home />
    </div>
  )
}
