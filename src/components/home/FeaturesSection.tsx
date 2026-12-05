import { CalendarPlus, ClipboardList, HandHeart, ShieldCheck, Moon, Search } from "lucide-react";

const features = [
  { icon: CalendarPlus, title: "Host in a few minutes", text: "Add a title, place, date and photo. Your event goes live on the upcoming list right away." },
  { icon: HandHeart, title: "Join with one tap", text: "Sign in once, then claim your spot on any event. Changed plans? Leave the event the same way." },
  { icon: Search, title: "Find drives near you", text: "Search by area or filter by cleanup, plantation, donation and more." },
  { icon: ClipboardList, title: "Keep your own record", text: "Joined Events lists everything you signed up for, ordered by date." },
  { icon: ShieldCheck, title: "Only you edit your events", text: "Updates and deletes are locked to the person who created the event." },
  { icon: Moon, title: "Easy on the eyes", text: "Switch between light and dark themes, on any screen size." },
];

export default function FeaturesSection() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <h2 className="section-title">Built for people who show up</h2>
        <p className="section-sub">Everything you need to organise or join community service, and nothing that gets in the way.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card h-full p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
