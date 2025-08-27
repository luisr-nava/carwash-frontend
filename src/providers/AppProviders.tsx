import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { router } from "../router";
import { HeroUIProvider, ToastProvider } from "@heroui/react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1,
    },
  },
});

export function AppProviders() {
  return (
    <HeroUIProvider className="dark" >
      <ToastProvider
        placement="top-right"
        toastProps={{
          color: "secondary",
          variant: "solid",
          classNames: {
            closeButton: "opacity-90 absolute right-4 top-1/2 -translate-y-1/2",
          },
        }}
      />
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} position="bottom" />
      </QueryClientProvider>
    </HeroUIProvider>
  );
}
