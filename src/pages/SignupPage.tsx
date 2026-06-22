import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function SignupPage() {
  const auth = useAuth();
  const { t, dir } = useLanguage();
  const navigate = useNavigate();
  const [name, setName] = useState("Abdelrahman hamad");
  const [email, setEmail] = useState("abdelrahman@gmail.com");
  const [password, setPassword] = useState("");

  const backArrow = dir === "rtl" ? "→" : "←";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    auth.signup(name, email, password);
    navigate("/app/chat");
  }

  return (
    <div className="min-h-dvh bg-slate-50">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-10">
        <Link to="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
          {backArrow} {t("common.backToLanding")}
        </Link>

        <Card className="p-6">
          <div className="mb-6">
            <div className="text-xl font-semibold tracking-tight">{t("auth.signup.title")}</div>
            <div className="mt-1 text-sm text-slate-600">{t("auth.signup.subtitle")}</div>
          </div>

          <form className="flex flex-col gap-4" onSubmit={onSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-700">{t("auth.signup.fullName")}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("auth.signup.namePlaceholder")} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-700">{t("auth.signup.email")}</label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("auth.signup.emailPlaceholder")}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-700">{t("auth.signup.password")}</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("auth.signup.passwordPlaceholder")}
              />
            </div>

            <Button type="submit" className="w-full">
              {t("auth.signup.submit")}
            </Button>

            <div className="text-center text-xs text-slate-600">
              {t("auth.signup.hasAccount")}{" "}
              <Link to="/login" className="font-medium text-slate-900 hover:underline">
                {t("auth.signup.login")}
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
