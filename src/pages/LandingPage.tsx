import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const auth = useAuth();
  const { t } = useLanguage();

  return (
    <div className="min-h-dvh bg-slate-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
        <header className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
            {t("landing.badge")}
          </div>
          <h1 className="text-pretty text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t("landing.title")}
          </h1>
          <p className="max-w-2xl text-pretty text-sm leading-6 text-slate-600 sm:text-base">
            {t("landing.subtitle")}
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <Card className="flex flex-col gap-3">
            <div className="text-sm font-semibold">{t("landing.incognito.title")}</div>
            <div className="text-sm text-slate-600">
              {t("landing.incognito.description")}{" "}
              <span className="font-medium">{t("landing.incognito.lawyersNote")}</span>
            </div>
            <div className="mt-2">
              <Button
                onClick={() => {
                  auth.startIncognito();
                  navigate("/app/chat");
                }}
                className="w-full"
              >
                {t("landing.incognito.button")}
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-3">
            <div className="text-sm font-semibold">{t("landing.login.title")}</div>
            <div className="text-sm text-slate-600">{t("landing.login.description")}</div>
            <div className="mt-2">
              <Button variant="secondary" onClick={() => navigate("/login")} className="w-full">
                {t("landing.login.button")}
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-3">
            <div className="text-sm font-semibold">{t("landing.signup.title")}</div>
            <div className="text-sm text-slate-600">{t("landing.signup.description")}</div>
            <div className="mt-2">
              <Button variant="secondary" onClick={() => navigate("/signup")} className="w-full">
                {t("landing.signup.button")}
              </Button>
            </div>
          </Card>
        </section>

        <footer className="text-xs text-slate-500">{t("landing.footerTip")}</footer>
      </div>
    </div>
  );
}
