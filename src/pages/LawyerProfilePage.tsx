import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Divider from "../components/ui/Divider";
import { lawyers } from "../mock/lawyers";

export default function LawyerProfilePage() {
  const { lawyerId } = useParams();
  const navigate = useNavigate();
  const lawyer = useMemo(() => lawyers.find((l) => l.id === lawyerId) ?? null, [lawyerId]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  if (!lawyer) {
    return (
      <Card>
        <div className="text-sm font-semibold">Lawyer not found</div>
        <div className="mt-2 text-sm text-slate-600">Return to the lawyers list.</div>
        <div className="mt-4">
          <Button variant="secondary" onClick={() => navigate("/app/lawyers")}>
            Back to lawyers
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link to="/app/lawyers" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            ← Back to lawyers
          </Link>
          <div className="mt-2 text-xl font-semibold tracking-tight">{lawyer.name}</div>
          <div className="mt-1 text-sm text-slate-600">{lawyer.description}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {lawyer.consultationTypes.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            <Badge className="bg-slate-900 text-white">${lawyer.pricePerConsultation}/consult</Badge>
          </div>
        </div>

        <div className="hidden sm:block">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-slate-900 text-white shadow-soft">
            <span className="text-lg font-semibold">{lawyer.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="sm:col-span-2">
          <div className="text-sm font-semibold">Contact info</div>
          <Divider />
          <div className="mt-3 grid gap-3 text-sm">
            <div>
              <div className="text-xs font-medium text-slate-600">Address</div>
              <div className="mt-1">{lawyer.address}</div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-slate-600">Phone number</div>
                <div className="mt-1">{lawyer.phone}</div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-600">Working hours</div>
                <div className="mt-1">{lawyer.workingHours}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="text-sm font-semibold">Available time slots</div>
          <Divider />
          <div className="mt-3 grid gap-2">
            {lawyer.availableSlots.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSelectedSlot(s);
                  setBooked(false);
                }}
                className={
                  "w-full rounded-xl px-3 py-2 text-left text-sm ring-1 transition-colors " +
                  (selectedSlot === s
                    ? "bg-slate-900 text-white ring-slate-900"
                    : "bg-white text-slate-900 ring-slate-200 hover:bg-slate-50")
                }
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <Button
              className="w-full"
              disabled={!selectedSlot}
              onClick={() => {
                setBooked(true);
              }}
            >
              Book consultation
            </Button>
            {booked ? (
              <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200">
                Booked (mock): {selectedSlot}
              </div>
            ) : (
              <div className="mt-3 text-xs text-slate-600">Booking is simulated in state only.</div>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <div className="text-sm font-semibold">Case studies / experience</div>
        <Divider />
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          {lawyer.experience.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

