import { AppRoutes } from "./routes/AppRoutes";
import { SiteContentProvider } from "./lib/cms/SiteContentProvider";
import { LaunchPromotionProvider } from "./lib/launchPromotion";

export default function App() {
  return (
    <LaunchPromotionProvider>
      <SiteContentProvider>
        <AppRoutes />
      </SiteContentProvider>
    </LaunchPromotionProvider>
  );
}

