import type { Language } from "../i18n";
import { getTranslations } from "../i18n";

export type ChatMessage = {
  id: string;
  role: "user" | "system";
  text: string;
  createdAt: string;
};

const seedTimestamps = [
  "2026-04-14T09:00:00.000Z",
  "2026-04-14T09:01:00.000Z",
  "2026-04-14T09:02:00.000Z"
];

export function getSeedMessages(language: Language): ChatMessage[] {
  const { seedMessages } = getTranslations(language).mock.chat;
  return seedMessages.map((msg, index) => ({
    id: `m${index + 1}`,
    role: msg.role,
    text: msg.text,
    createdAt: seedTimestamps[index]
  }));
}

export function getMockReply(language: Language): string {
  return getTranslations(language).mock.chat.mockReply;
}
