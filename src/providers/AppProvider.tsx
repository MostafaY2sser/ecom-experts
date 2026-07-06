import { ReactNode } from "react";
import QueryProvider from "./QueryProvider";
// import ThemeProvider from "./ThemeProvider";
// import AuthProvider from "./AuthProvider";
// import I18nProvider from "./I18nProvider";

interface Props {
  children: ReactNode;
}

export default function AppProvider({ children }: Props) {
  return (
    <QueryProvider>
      {/* <ThemeProvider>
        <AuthProvider>
          <I18nProvider> */}
            {children}
          {/* </I18nProvider>
        </AuthProvider>
      </ThemeProvider> */}
    </QueryProvider>
  );
}