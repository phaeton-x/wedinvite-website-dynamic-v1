import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const PLAY =
  "https://play.google.com/store/apps/details?id=com.matrimony.wedinvite";

const FUNCTIONS = [
  {
    id: "wedding",
    label: "Wedding",
    attending: 186,
    waiting: 42,
    declined: 18,
    unsent: 24,
  },
  {
    id: "reception",
    label: "Reception",
    attending: 240,
    waiting: 61,
    declined: 12,
    unsent: 30,
  },
  {
    id: "engagement",
    label: "Engagement",
    attending: 74,
    waiting: 11,
    declined: 6,
    unsent: 8,
  },
] as const;

type FunctionId = (typeof FUNCTIONS)[number]["id"];

const POINTS = [
  {
    title: "The guest list is not one list",
    body: "Mehandi, Engagement, Wedding, Reception. The same family is not on every function.",
  },
  {
    title: "A chat reply is not a count",
    body: "Someone says yes on WhatsApp. The sheet still says no reply.",
  },
  {
    title: "Three people, three copies",
    body: "The couple, a parent, and a sibling each keep a version. Nobody knows which one was sent.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Design the card",
    body: "Pick a template, then adjust it for each function.",
  },
  {
    n: "02",
    title: "Build the list",
    body: "Import contacts or upload a file. A Co-Host or a Contributor can add their own guests.",
  },
  {
    n: "03",
    title: "Send, then watch",
    body: "The invitation goes on WhatsApp. Guests open a link. They do not install the app, and they do not log in.",
  },
];

const ROLES = [
  {
    title: "Host",
    body: "Owns the celebration. Only the Host changes roles, or archives it.",
  },
  {
    title: "Co-Host",
    body: "Adds guests and can share an invite code. Cannot change roles or archive.",
  },
  {
    title: "Contributor",
    body: "Adds guests, sends to those guests, and sees RSVPs only for them.",
  },
];

const PACKS = [
  { price: "249", count: "200" },
  { price: "499", count: "500" },
  { price: "999", count: "1,200" },
];

export function HomePage({ faq }: { faq: { q: string; a: string }[] }) {
  const [fn, setFn] = useState<FunctionId>("wedding");
  const active = FUNCTIONS.find((item) => item.id === fn) ?? FUNCTIONS[0];
  const rows = [
    { label: "Attending", n: active.attending, edge: "border-yes" },
    { label: "Awaiting reply", n: active.waiting, edge: "border-wait" },
    { label: "Not attending", n: active.declined, edge: "border-no" },
    { label: "Yet to send", n: active.unsent, edge: "border-send" },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
          <a href="#top" className="flex items-center">
            <img src="/logo.png" alt="WedInvite" className="h-10 w-auto" />
          </a>
          <nav className="flex items-center gap-8 text-sm text-muted">
            <a href="#work" className="hidden hover:text-ink md:inline">
              How it works
            </a>
            <a href="#roles" className="hidden hover:text-ink md:inline">
              Roles
            </a>
            <a href="#questions" className="hidden hover:text-ink sm:inline">
              Questions
            </a>
            <a
              href={PLAY}
              className="rounded-lg bg-maroon px-4 py-2.5 font-medium text-paper hover:bg-maroon-deep"
            >
              Get the app
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-start gap-x-20 gap-y-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="flex h-11 items-end pb-3 text-sm text-muted">
              Wedding invitations, Made Easier
            </p>
            <h1 className="enter mt-8 max-w-xl font-display text-5xl leading-none font-medium tracking-tight text-maroon sm:text-6xl">
              See who is coming, before you send the next message.
            </h1>
            <p className="enter d1 mt-6 max-w-md text-lg leading-relaxed text-muted">
              One guest list for the celebration. A separate count for each
              function. Replies come back from WhatsApp. You start with 100
              free credits.
            </p>
            <a
              href={PLAY}
              className="enter d2 mt-8 inline-block rounded-lg bg-maroon px-5 py-3.5 font-medium text-paper transition-transform duration-150 ease-out hover:bg-maroon-deep active:scale-[0.96]"
            >
              Get the app
            </a>
          </div>

          <aside className="enter bg-cream px-6 sm:px-8">
            <div
              className="flex h-11 items-end gap-6 border-b border-line"
              role="tablist"
              aria-label="Function"
            >
              {FUNCTIONS.map((item) => {
                const on = item.id === fn;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFn(item.id)}
                    className={
                      on
                        ? "-mb-px border-b-2 border-maroon pb-3 text-sm font-medium text-maroon"
                        : "-mb-px border-b-2 border-transparent pb-3 text-sm text-muted hover:text-ink"
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <ul className="mt-2">
              {rows.map((row) => (
                <li
                  key={row.label}
                  className={`grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-l-2 border-line py-5 pl-4 ${row.edge}`}
                >
                  <span className="text-muted">{row.label}</span>
                  <span
                    key={`${active.id}-${row.label}`}
                    className="count font-display text-4xl tabular-nums"
                  >
                    {row.n}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="border-t border-line bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              A sheet hides the part that matters.
            </h2>
            <ol className="lg:col-span-8">
              {POINTS.map((item, index) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5"
                >
                  <span className="pt-1 text-sm text-muted">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-medium">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-lg leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              Three steps, then the list is live.
            </h2>
            <ol className="lg:col-span-8">
              {STEPS.map((step) => (
                <li
                  key={step.n}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5"
                >
                  <span className="pt-1 text-sm text-maroon">{step.n}</span>
                  <div>
                    <h3 className="font-display text-xl font-medium">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-lg leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="roles" className="border-t border-line bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              The family can help. They do not all get the same control.
            </h2>
            <dl className="lg:col-span-8">
              {ROLES.map((role) => (
                <div
                  key={role.title}
                  className="grid gap-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-8"
                >
                  <dt className="font-display text-xl font-medium">
                    {role.title}
                  </dt>
                  <dd className="max-w-lg leading-relaxed text-muted">
                    {role.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="invitations" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium">
                100 credits to start
              </h2>
              <p className="mt-4 max-w-xs leading-relaxed text-muted">
                Free credits are used first. What you buy stays with that
                celebration. It does not move to the next one.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-5 sm:grid-cols-4 lg:col-span-8">
              <div>
                <p className="font-display text-4xl tabular-nums text-maroon">
                  100
                </p>
                <p className="mt-2 text-sm text-muted">free credits</p>
              </div>
              {PACKS.map((pack) => (
                <div key={pack.price}>
                  <p className="font-display text-4xl tabular-nums">
                    Rs {pack.price}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {pack.count} invitations
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="questions" className="border-t border-line bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              Questions
            </h2>
            <div className="lg:col-span-8">
              {faq.map((item) => (
                <details
                  key={item.q}
                  className="group border-t border-line py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium">
                    {item.q}
                    <Plus className="size-4 shrink-0 text-muted group-open:hidden" />
                    <Minus className="hidden size-4 shrink-0 text-muted group-open:block" />
                  </summary>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-maroon text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-end">
            <h2 className="max-w-md font-display text-4xl font-medium">
              The list is ready when the replies start.
            </h2>
            <a
              href={PLAY}
              className="rounded-lg bg-paper px-5 py-3.5 font-medium text-maroon hover:bg-cream"
            >
              Get the app
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>Matrimony.com Limited</p>
          <a className="hover:text-ink" href="mailto:support@wedinvite.com">
            support@wedinvite.com
          </a>
        </div>
      </footer>
    </div>
  );
}
