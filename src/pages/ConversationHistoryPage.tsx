import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

const mockConversations = [
  { id: "c1", title: "Security deposit dispute", updatedAt: "Today" },
  { id: "c2", title: "Contract review for freelancer", updatedAt: "Yesterday" },
  { id: "c3", title: "Family custody schedule question", updatedAt: "Last week" }
];

export default function ConversationHistoryPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-lg font-semibold tracking-tight">Conversation history</div>
        <div className="text-sm text-slate-600">Mock list of recent conversations.</div>
      </div>

      <div className="grid gap-3">
        {mockConversations.map((c) => (
          <Card key={c.id} className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{c.title}</div>
              <div className="mt-1 text-xs text-slate-600">Last updated: {c.updatedAt}</div>
            </div>
            <Badge>Mock</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

