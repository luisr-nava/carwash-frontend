import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/cashflow')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/cashflow"!</div>
}
