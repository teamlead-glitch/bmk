export interface FaqTopic {
  id: string;
  name: string;
}

/** FAQ as pages get it from src/lib/api/faqs.ts (CMS GET /v1/faqs). */
export interface Faq {
  id: string;
  /** Topic id; '' = no category (listed only under "All") */
  topic: string;
  q: string;
  /** Answer markup, cleaned on the server */
  html: string;
  /** Answer as plain text: the FAQ search */
  text: string;
}
