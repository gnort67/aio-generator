import { HashRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ToastProvider } from "./context/ToastContext";
import { SettingsProvider } from "./context/SettingsContext";
import AppLayout from "./components/layout/AppLayout";
import Home from "./pages/Home";

const RandomUser = lazy(() => import("./pages/RandomUser"));
const PasswordGenerator = lazy(() => import("./pages/PasswordGenerator"));
const MetaTagGenerator = lazy(() => import("./pages/MetaTagGenerator"));
const UuidGenerator = lazy(() => import("./pages/UuidGenerator"));
const FakeDataGenerator = lazy(() => import("./pages/FakeDataGenerator"));
const RandomNumberGenerator = lazy(() => import("./pages/RandomNumberGenerator"));
const QrCodeGenerator = lazy(() => import("./pages/QrCodeGenerator"));
const RandomColorGenerator = lazy(() => import("./pages/RandomColorGenerator"));
const RandomImageGenerator = lazy(() => import("./pages/RandomImageGenerator"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="h-8 w-8 rounded-full border-2 border-zinc-300 dark:border-white/20 border-t-zinc-900 dark:border-t-white animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <SettingsProvider>
            <HashRouter>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route element={<AppLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/random-user" element={<RandomUser />} />
                    <Route path="/password" element={<PasswordGenerator />} />
                    <Route path="/meta-tag" element={<MetaTagGenerator />} />
                    <Route path="/uuid" element={<UuidGenerator />} />
                    <Route path="/fake-data" element={<FakeDataGenerator />} />
                    <Route path="/random-number" element={<RandomNumberGenerator />} />
                    <Route path="/qr-code" element={<QrCodeGenerator />} />
                    <Route path="/random-color" element={<RandomColorGenerator />} />
                    <Route path="/random-image" element={<RandomImageGenerator />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </Suspense>
            </HashRouter>
          </SettingsProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
