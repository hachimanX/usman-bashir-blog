import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ContactEmail from "@/components/ContactEmail";
import { Calendar, Clock, ExternalLink } from "lucide-react";

const CAL_URL = "https://cal.com/usman-bashir/15min";

export default function Book() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const embedSrc = `${CAL_URL}?embed=true&layout=month_view&theme=${theme}`;

  return (
    <div className="flex min-h-screen flex-col">
      <Seo
        title="Book a 15-Minute Call — Usman Bashir"
        description="Schedule a 15-minute intro call with Usman Bashir to discuss SEO, organic growth, content strategy, or a site audit."
        path="/book"
      />
      <Header />
      <main id="main" className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src="/usman.jpg"
              alt="Usman Bashir"
              width={64}
              height={64}
              {...{ fetchpriority: "high" }}
              className="h-16 w-16 rounded-full border object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Book a 15-minute call
              </h1>
              <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  15 min intro
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Times shown in your local timezone
                </span>
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Use the calendar below to pick a time for a quick intro call about SEO, organic growth,
            content strategy, a site audit, or a potential role or project.
          </p>

          <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
            <iframe
              src={embedSrc}
              title="Schedule a 15-minute call with Usman Bashir"
              className="h-[720px] w-full border-0"
              loading="eager"
              allow="payment"
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="flex flex-wrap items-center gap-2">
              <span>Prefer email?</span>
              <ContactEmail className="text-primary hover:underline" />
            </p>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              Open calendar in a new tab
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
