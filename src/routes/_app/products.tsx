import ProductsView from "@/modules/products/products-view";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/products")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <ProductsView />
    </div>
  );
}
