import ContactView from "@/components/views/ContactView";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact — RAFLY. | Rafly Al Razaq",
  description:
    "Get in touch with Rafly Al Razaq for backend engineering, full stack development, and software architecture opportunities.",
};

export default async function ContactPage() {
  const portfolio = await getPortfolioData();
  return <ContactView portfolio={portfolio} />;
}
