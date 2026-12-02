import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home";

const TITLE = "WedInvite | Wedding invitations, Made Easier";
const DESCRIPTION =
  "See who is coming before you send the next message. WedInvite keeps the guest list, WhatsApp invitations, and replies together, with a separate count for each function. You start with 100 free credits.";

const FAQ = [
  {
    q: "What is WedInvite?",
    a: "WedInvite is a mobile app for a multi-part celebration. The Host builds the guest list, sends a personalised WhatsApp invitation to each guest, and sees RSVPs as they arrive.",
  },
  {
    q: "Do guests need to download an app?",
    a: "No. Each guest gets a magic link and opens it in the phone browser. There is no guest login.",
  },
  {
    q: "How many invitations are free?",
    a: "Your first 100 invitations are free. Free invitations are used before paid ones.",
  },
  {
    q: "Can family help with the guest list?",
    a: "Yes. The Host can add a Co-Host or a Contributor. A Contributor adds guests, sends invitations to those guests, and sees RSVPs only for the guests they added.",
  },
  {
    q: "Does each function have its own count?",
    a: "Yes. Wedding, Reception, Engagement, Party, and Mehandi each keep their own family and guest count.",
  },
  {
    q: "What do paid invitations cost?",
    a: "After the free invitations: Rs 249 for 200, Rs 499 for 500, and Rs 999 for 1,200. Invitations belong to that celebration. They are not carried to another one.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "WedInvite",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Your first 100 invitations are free",
      },
      description: DESCRIPTION,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HomePage faq={FAQ} />
    </>
  );
}
