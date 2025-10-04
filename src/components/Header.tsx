import { Link } from "react-router-dom";
import { Settings, Zap } from "lucide-react";
import { useStore } from "../lib/store";
import { useTranslation } from "../lib/i18n";

export function Header() {
  const { settings, updateSettings } = useStore();
  const t = useTranslation(settings.language);

  const toggleLanguage = () => {
    updateSettings({ language: settings.language === "tr" ? "en" : "tr" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-monad-gradient rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-lg">
                {t.appName}
              </div>
              <div className="text-xs text-gray-400">{t.demo}</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-300 hover:text-white transition">
              {t.nav.home}
            </Link>
            <Link
              to="/create"
              className="text-gray-300 hover:text-white transition"
            >
              {t.nav.create}
            </Link>
            <Link
              to="/profile"
              className="text-gray-300 hover:text-white transition"
            >
              {t.nav.profile}
            </Link>
            <Link
              to="/how-it-works"
              className="text-gray-300 hover:text-white transition"
            >
              {t.nav.howItWorks}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition"
            >
              {settings.language.toUpperCase()}
            </button>
            <Link
              to="/settings"
              className="p-2 hover:bg-white/10 rounded-lg transition"
            >
              <Settings className="w-5 h-5 text-gray-300" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
