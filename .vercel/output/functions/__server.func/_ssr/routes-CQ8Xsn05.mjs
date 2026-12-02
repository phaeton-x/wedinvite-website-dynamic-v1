import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Plus, r as Minus } from "../_libs/lucide-react.mjs";
import { n as DESCRIPTION } from "./router-CT-llbep.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CQ8Xsn05.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLAY = "https://play.google.com/store/apps/details?id=com.matrimony.wedinvite";
var FUNCTIONS = [
	{
		id: "wedding",
		label: "Wedding",
		attending: 186,
		waiting: 42,
		declined: 18,
		unsent: 24
	},
	{
		id: "reception",
		label: "Reception",
		attending: 240,
		waiting: 61,
		declined: 12,
		unsent: 30
	},
	{
		id: "engagement",
		label: "Engagement",
		attending: 74,
		waiting: 11,
		declined: 6,
		unsent: 8
	}
];
var POINTS = [
	{
		title: "The guest list is not one list",
		body: "Mehandi, Engagement, Wedding, Reception. The same family is not on every function."
	},
	{
		title: "A chat reply is not a count",
		body: "Someone says yes on WhatsApp. The sheet still says no reply."
	},
	{
		title: "Three people, three copies",
		body: "The couple, a parent, and a sibling each keep a version. Nobody knows which one was sent."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Design the card",
		body: "Pick a template, then adjust it for each function."
	},
	{
		n: "02",
		title: "Build the list",
		body: "Import contacts or upload a file. A Co-Host or a Contributor can add their own guests."
	},
	{
		n: "03",
		title: "Send, then watch",
		body: "The invitation goes on WhatsApp. Guests open a link. They do not install the app, and they do not log in."
	}
];
var ROLES = [
	{
		title: "Host",
		body: "Owns the celebration. Only the Host changes roles, or archives it."
	},
	{
		title: "Co-Host",
		body: "Adds guests and can share an invite code. Cannot change roles or archive."
	},
	{
		title: "Contributor",
		body: "Adds guests, sends to those guests, and sees RSVPs only for them."
	}
];
var PACKS = [
	{
		price: "249",
		count: "200"
	},
	{
		price: "499",
		count: "500"
	},
	{
		price: "999",
		count: "1,200"
	}
];
function HomePage({ faq }) {
	const [fn, setFn] = (0, import_react.useState)("wedding");
	const active = FUNCTIONS.find((item) => item.id === fn) ?? FUNCTIONS[0];
	const rows = [
		{
			label: "Attending",
			n: active.attending,
			edge: "border-yes"
		},
		{
			label: "Awaiting reply",
			n: active.waiting,
			edge: "border-wait"
		},
		{
			label: "Not attending",
			n: active.declined,
			edge: "border-no"
		},
		{
			label: "Yet to send",
			n: active.unsent,
			edge: "border-send"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						className: "flex items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/logo.png",
							alt: "WedInvite",
							className: "h-10 w-auto"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex items-center gap-8 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#work",
								className: "hidden hover:text-ink md:inline",
								children: "How it works"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#roles",
								className: "hidden hover:text-ink md:inline",
								children: "Roles"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#questions",
								className: "hidden hover:text-ink sm:inline",
								children: "Questions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: PLAY,
								className: "rounded-lg bg-maroon px-4 py-2.5 font-medium text-paper hover:bg-maroon-deep",
								children: "Get the app"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto grid max-w-6xl items-start gap-x-20 gap-y-12 px-5 py-16 lg:grid-cols-2 lg:py-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "flex h-11 items-end pb-3 text-sm text-muted",
								children: "Wedding invitations, Made Easier"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "enter mt-8 max-w-xl font-display text-5xl leading-none font-medium tracking-tight text-maroon sm:text-6xl",
								children: "See who is coming, before you send the next message."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "enter d1 mt-6 max-w-md text-lg leading-relaxed text-muted",
								children: "One guest list for the celebration. A separate count for each function. Replies come back from WhatsApp. You start with 100 free credits."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: PLAY,
								className: "enter d2 mt-8 inline-block rounded-lg bg-maroon px-5 py-3.5 font-medium text-paper transition-transform duration-150 ease-out hover:bg-maroon-deep active:scale-[0.96]",
								children: "Get the app"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "enter bg-cream px-6 sm:px-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-11 items-end gap-6 border-b border-line",
								role: "tablist",
								"aria-label": "Function",
								children: FUNCTIONS.map((item) => {
									const on = item.id === fn;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "tab",
										"aria-selected": on,
										onClick: () => setFn(item.id),
										className: on ? "-mb-px border-b-2 border-maroon pb-3 text-sm font-medium text-maroon" : "-mb-px border-b-2 border-transparent pb-3 text-sm text-muted hover:text-ink",
										children: item.label
									}, item.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2",
								children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: `grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-l-2 border-line py-5 pl-4 ${row.edge}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: row.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "count font-display text-4xl tabular-nums",
										children: row.n
									}, `${active.id}-${row.label}`)]
								}, row.label))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-line bg-cream",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-medium lg:col-span-4",
								children: "A sheet hides the part that matters."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "lg:col-span-8",
								children: POINTS.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "pt-1 text-sm text-muted",
										children: ["0", index + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl font-medium",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 max-w-lg leading-relaxed text-muted",
										children: item.body
									})] })]
								}, item.title))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "work",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-medium lg:col-span-4",
								children: "Three steps, then the list is live."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "lg:col-span-8",
								children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pt-1 text-sm text-maroon",
										children: step.n
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl font-medium",
										children: step.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 max-w-lg leading-relaxed text-muted",
										children: step.body
									})] })]
								}, step.n))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "roles",
						className: "border-t border-line bg-cream",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-medium lg:col-span-4",
								children: "The family can help. They do not all get the same control."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "lg:col-span-8",
								children: ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-display text-xl font-medium",
										children: role.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "max-w-lg leading-relaxed text-muted",
										children: role.body
									})]
								}, role.title))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "invitations",
						className: "border-t border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-medium",
									children: "100 credits to start"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 max-w-xs leading-relaxed text-muted",
									children: "Free credits are used first. What you buy stays with that celebration. It does not move to the next one."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-5 sm:grid-cols-4 lg:col-span-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-4xl tabular-nums text-maroon",
									children: "100"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "free credits"
								})] }), PACKS.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-4xl tabular-nums",
									children: ["Rs ", pack.price]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-sm text-muted",
									children: [pack.count, " invitations"]
								})] }, pack.price))]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "questions",
						className: "border-t border-line bg-cream",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-medium lg:col-span-4",
								children: "Questions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:col-span-8",
								children: faq.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group border-t border-line py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "flex cursor-pointer list-none items-center justify-between gap-6 font-medium",
										children: [
											item.q,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 shrink-0 text-muted group-open:hidden" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "hidden size-4 shrink-0 text-muted group-open:block" })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 max-w-lg leading-relaxed text-muted",
										children: item.a
									})]
								}, item.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-line bg-maroon text-paper",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "max-w-md font-display text-4xl font-medium",
								children: "The list is ready when the replies start."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: PLAY,
								className: "rounded-lg bg-paper px-5 py-3.5 font-medium text-maroon hover:bg-cream",
								children: "Get the app"
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Matrimony.com Limited" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "hover:text-ink",
						href: "mailto:support@wedinvite.com",
						children: "support@wedinvite.com"
					})]
				})
			})
		]
	});
}
var FAQ = [
	{
		q: "What is WedInvite?",
		a: "WedInvite is a mobile app for a multi-part celebration. The Host builds the guest list, sends a personalised WhatsApp invitation to each guest, and sees RSVPs as they arrive."
	},
	{
		q: "Do guests need to download an app?",
		a: "No. Each guest gets a magic link and opens it in the phone browser. There is no guest login."
	},
	{
		q: "How many invitations are free?",
		a: "Your first 100 invitations are free. Free invitations are used before paid ones."
	},
	{
		q: "Can family help with the guest list?",
		a: "Yes. The Host can add a Co-Host or a Contributor. A Contributor adds guests, sends invitations to those guests, and sees RSVPs only for the guests they added."
	},
	{
		q: "Does each function have its own count?",
		a: "Yes. Wedding, Reception, Engagement, Party, and Mehandi each keep their own family and guest count."
	},
	{
		q: "What do paid invitations cost?",
		a: "After the free invitations: Rs 249 for 200, Rs 499 for 500, and Rs 999 for 1,200. Invitations belong to that celebration. They are not carried to another one."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "SoftwareApplication",
		name: "WedInvite",
		applicationCategory: "LifestyleApplication",
		operatingSystem: "Android",
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "INR",
			description: "Your first 100 invitations are free"
		},
		description: DESCRIPTION
	}, {
		"@type": "FAQPage",
		mainEntity: FAQ.map((item) => ({
			"@type": "Question",
			name: item.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.a
			}
		}))
	}]
};
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(schema) }
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, { faq: FAQ })] });
}
//#endregion
export { Page as component };
