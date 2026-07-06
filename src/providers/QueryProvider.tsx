import { ReactNode, useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
  MutationCache,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { toast } from "sonner";
import { parseError } from "@/utils/errors";

// Extend TanStack Query types to support optional query metadata configurations
declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: {
      preventGlobalErrorToast?: boolean;
    };
    mutationMeta: {
      preventGlobalErrorToast?: boolean;
    };
  }
}

interface Props {
  children: ReactNode;
}

export default function QueryProvider({ children }: Props) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => {
            // Skip showing global toast if the query explicitly handles it
            if (query.meta?.preventGlobalErrorToast) return;
            
            const parsed = parseError(error);
            toast.error(parsed.message);
          },
        }),
        mutationCache: new MutationCache({
          onError: (error, _variables, _context, mutation) => {
            // Skip showing global toast if the mutation explicitly handles it
            if (mutation.meta?.preventGlobalErrorToast) return;

            const parsed = parseError(error);
            toast.error(parsed.message);
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10,
            retry: 1,
            refetchOnWindowFocus: false,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {import.meta.env.DEV && (
          <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}