import { PanelBrand } from '@/shared/ui/PanelBrand';

/** First, private status screen while ProtectedRoute validates the session. */
export default function AuthLoadingScreen() {
  return <div className="grid h-full place-items-center" role="status"><PanelBrand /></div>;
}
