import Card from "../components/ui/Card";
import Divider from "../components/ui/Divider";
import Badge from "../components/ui/Badge";
import { LANGUAGES } from "../i18n";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "../lib/cn";

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-lg font-semibold tracking-tight">{t("settings.title")}</div>
        <div className="text-sm text-slate-600">{t("settings.subtitle")}</div>
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">{t("settings.notifications.title")}</div>
            <div className="mt-1 text-sm text-slate-600">{t("settings.notifications.description")}</div>
          </div>
          <Badge>{t("common.off")}</Badge>
        </div>

        <div className="my-4">
          <Divider />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">{t("settings.theme.title")}</div>
            <div className="mt-1 text-sm text-slate-600">{t("settings.theme.description")}</div>
          </div>
          <Badge>{t("common.light")}</Badge>
        </div>

        <div className="my-4">
          <Divider />
        </div>

        <div>
          <div className="text-sm font-semibold">{t("settings.language.title")}</div>
          <div className="mt-1 text-sm text-slate-600">{t("settings.language.description")}</div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-6" role="radiogroup" aria-label={t("settings.language.title")}>
            {LANGUAGES.map((lang) => (
              <label
                key={lang.code}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 ring-1 transition-colors",
                  language === lang.code
                    ? "bg-slate-900 text-white ring-slate-900"
                    : "bg-white text-slate-900 ring-slate-200 hover:bg-slate-50"
                )}
              >
                <input
                  type="radio"
                  name="language"
                  value={lang.code}
                  checked={language === lang.code}
                  onChange={() => setLanguage(lang.code)}
                  className="h-4 w-4 accent-slate-900"
                />
                <span className="text-sm font-medium">{lang.nativeLabel}</span>
              </label>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
