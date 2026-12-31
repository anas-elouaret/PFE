import ServiceFamilyPage from "./ServiceFamilyPage";
import { services, bundles, categories } from "../../data/automationServicesData";

/**
 * The family the offer was written for before the site had a page for it.
 *
 * The title leads with "automatisation" and "agent WhatsApp" rather than
 * "intelligence artificielle": what a business owner types is the problem,
 * not the technology, and the offer's own rule is to open on the client's
 * numbers — how many messages a day, how many still unanswered after six in
 * the evening — never on the model behind it.
 */
export default function AutomationServicesPage() {
  return (
    <ServiceFamilyPage
      slug="automation"
      i18nKey="automation"
      name="Automatisation et agents IA"
      seoTitle="Automatisation et agent WhatsApp au Maroc"
      seoDescription="Agent WhatsApp en darija et en français, organisation des commandes, confirmation COD et intégration CRM. Diagnostic de 30 minutes offert, chiffrage après."
      services={services}
      bundles={bundles}
      categories={categories}
    />
  );
}
