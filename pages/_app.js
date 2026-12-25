import { useContext, useEffect } from "react";
import { useRouter } from "next/router";
import { UserContext } from "../context/AuthContext";
import { firebaseConfigured } from "../utils/firebase-config";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap-css-only/css/bootstrap.min.css";
import "mdbreact/dist/css/mdb.css";
import "react-color-palette/lib/css/styles.css";
import "reactflow/dist/style.css";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { AuthContextProvider } from "../context/AuthContext";
import "../styles/globals.css";
import { RecoilRoot } from "recoil";

function AuthGate({ children }) {
  const { user, authLoading } = useContext(UserContext);
  const router = useRouter();
  const publicPage = ["/", "/login"].includes(router.pathname);
  useEffect(() => {
    if (firebaseConfigured && !authLoading && !user && !publicPage) router.replace("/");
  }, [authLoading, user, publicPage, router]);
  if (!firebaseConfigured) return <p role="alert">Configure Firebase in .env.local using .env.example, then restart the server.</p>;
  if (authLoading) return <p>Loading account…</p>;
  if (!publicPage && !user) return <p>Redirecting to sign in…</p>;
  return children;
}

function MyApp({ Component, pageProps }) {
  return (
    <AuthContextProvider>
      <RecoilRoot>
        <AuthGate><Component {...pageProps} /></AuthGate>
      </RecoilRoot>
    </AuthContextProvider>
  );
}

export default MyApp;
