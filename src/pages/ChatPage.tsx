import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { cn } from "../lib/cn";
import { ChatMessage, getMockReply, getSeedMessages } from "../mock/chat";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

function formatTime(iso: string, locale: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function MessageBubble(props: { msg: ChatMessage; locale: string }) {
  const isUser = props.msg.role === "user";
  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-soft ring-1",
          isUser ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-900 ring-slate-100"
        )}
      >
        <div className="whitespace-pre-wrap">{props.msg.text}</div>
        <div className={cn("mt-2 text-[11px] opacity-80", isUser ? "text-slate-200" : "text-slate-500")}>
          {formatTime(props.msg.createdAt, props.locale)}
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const auth = useAuth();
  const { t, language } = useLanguage();
  const locale = language === "ar" ? "ar-SA" : "en-US";
  const [messages, setMessages] = useState<ChatMessage[]>(() => getSeedMessages(language));
  const [draft, setDraft] = useState("");
  const [uploadName, setUploadName] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages(getSeedMessages(language));
  }, [language]);

  const accessNote = useMemo(() => {
    if (auth.session.isIncognito) {
      return t("chat.incognitoNote");
    }
    return null;
  }, [auth.session.isIncognito, t]);

  function scrollToBottom() {
    requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }));
  }

  function onSend(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const now = new Date().toISOString();
    const next: ChatMessage[] = [
      ...messages,
      { id: `u_${now}`, role: "user", text, createdAt: now },
      {
        id: `s_${now}`,
        role: "system",
        text: getMockReply(language),
        createdAt: new Date(Date.now() + 20_000).toISOString()
      }
    ];
    setMessages(next);
    setDraft("");
    setUploadName(null);
    scrollToBottom();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold tracking-tight">{t("chat.title")}</div>
          <div className="text-sm text-slate-600">{t("chat.subtitle")}</div>
          {accessNote ? (
            <div className="mt-2 inline-flex rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
              {accessNote}
            </div>
          ) : null}
        </div>
        <div className="hidden sm:flex">
          <Button variant="secondary" onClick={scrollToBottom}>
            {t("chat.jumpToLatest")}
          </Button>
        </div>
      </div>

      <Card className="flex h-[60dvh] flex-col p-0 sm:h-[68dvh]">
        <div ref={listRef} className="flex-1 space-y-3 overflow-auto px-4 py-4" onLoad={scrollToBottom}>
          {messages.map((m) => (
            <MessageBubble key={m.id} msg={m} locale={locale} />
          ))}
        </div>

        <form onSubmit={onSend} className="border-t border-slate-200 p-3">
          <div className="flex flex-col gap-2">
            {uploadName ? (
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700 ring-1 ring-slate-200">
                <span>{t("chat.attached", { name: uploadName })}</span>
                <button
                  type="button"
                  className="text-slate-900 underline-offset-2 hover:underline"
                  onClick={() => setUploadName(null)}
                >
                  {t("chat.remove")}
                </button>
              </div>
            ) : null}

            <div className="flex items-end gap-2">
              <label className="sr-only" htmlFor="legal-query">
                {t("chat.queryLabel")}
              </label>
              <textarea
                id="legal-query"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t("chat.queryPlaceholder")}
                rows={1}
                className="min-h-11 flex-1 resize-none rounded-xl bg-white px-4 py-3 text-sm leading-5 ring-1 ring-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />

              <label className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-white px-3 text-sm font-medium text-slate-900 ring-1 ring-slate-200 transition-colors hover:bg-slate-50">
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    setUploadName(f ? f.name : null);
                  }}
                />
                {t("chat.upload")}
              </label>

              <Button type="submit" disabled={!draft.trim()}>
                {t("chat.send")}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
