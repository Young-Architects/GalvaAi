import type { LegalPage } from '@/lib/cms/types'

export const privacyPage: LegalPage = {
  slug: 'privacy-policy',
  seo: {
    title: 'Privacy Policy for GALVA.AI',
    description:
      'How GALVA.AI collects, processes and protects personal data, in line with the Swiss Data Protection Act (DSG).',
  },
  title: 'Privacy Policy for GALVA.AI',
  sections: [
    {
      id: 'responsible-party',
      heading: '1. Responsible Party',
      intro: 'The responsible party for the processing of your personal data is:',
      clauses: [
        { id: 'company', body: 'GALVA.AI Gmbh' },
        { id: 'country', body: 'Switzerland' },
        { id: 'email', body: 'Email: patrick@galva.ai' },
        { id: 'web', body: 'www.galva.ai' },
      ],
    },
    {
      id: 'collection-and-processing',
      heading: '2. Collection and Processing of Personal Data',
      clauses: [{ id: '2-1', label: '2.1 Data Categories', body: '' }],
      bullets: [
        'Identification data: Name, email address, username, password.',
        'Usage data: Information about the use of the platform, including IP address, browser type, access times, visited pages, navigation behavior, and MAC address.',
        'Communication data: Contents of inquiries or support requests.',
        'Payment data: Information necessary for processing payments, such as credit card details, when paid services are used.',
      ],
    },
    {
      id: 'purposes',
      heading: '2.2 Purposes of Data Processing',
      clauses: [],
      bullets: [
        'Provision of services: Management and operation of the platform.',
        'Personalization of user experience: Tailoring content and services to your preferences.',
        'Communication: Responding to inquiries and providing customer support.',
        'Marketing and advertising: Sending information about our services, offers, or events, as permitted by law and if you have consented.',
        'Compliance with legal obligations: Adherence to legal requirements and regulatory demands.',
      ],
    },
    {
      id: 'legal-basis',
      heading: '3. Legal Basis for Processing',
      clauses: [],
      bullets: [
        'Performance of a contract: Processing is necessary for the performance of a contract to which you are a party.',
        'Legal obligation: Processing is required to fulfill a legal obligation.',
        'Consent: You have consented to the processing of your personal data for specific purposes.',
        'Legitimate interests: Processing is necessary for the purposes of legitimate interests pursued by the provider, provided that your interests or fundamental rights and freedoms do not override those interests.',
      ],
    },
    {
      id: 'disclosure',
      heading: '4. Disclosure and Transfer of Data',
      clauses: [
        {
          id: '4-1',
          label: '4.1 Disclosure to Third Parties',
          body: 'Your personal data will not be disclosed to third parties without your consent, except in the following cases:',
        },
      ],
      bullets: [
        'Service providers: We work with external service providers who assist us in providing the platform and services (e.g., hosting providers, payment service providers).',
        'Legal obligations: When required to disclose your data by law, such as to law enforcement authorities.',
      ],
      outro:
        '4.2 Data Transfer Abroad — If personal data is transferred to countries outside of Switzerland, we ensure that the transfer complies with applicable data protection laws, such as by implementing appropriate safeguards like Standard Contractual Clauses.',
    },
    {
      id: 'retention-and-security',
      heading: '5. Data Retention and Security',
      clauses: [
        {
          id: '5-1',
          label: '5.1 Retention Period',
          body: 'We will retain your personal data only as long as necessary to achieve the purposes outlined here or as required by law.',
        },
        {
          id: '5-2',
          label: '5.2 Security Measures',
          body: 'We implement appropriate technical and organizational measures to ensure the security of your personal data and protect it from unauthorized access, loss, or misuse.',
        },
      ],
    },
    {
      id: 'rights',
      heading: '6. Rights of Data Subjects',
      intro: 'Under Swiss data protection law, you have the following rights:',
      clauses: [],
      bullets: [
        'Right of access: You can request information about the personal data we hold about you.',
        'Right to rectification: You have the right to have inaccurate or incomplete data corrected.',
        'Right to erasure: You can request the deletion of your personal data, provided that there is no legal obligation to retain it.',
        'Right to restriction of processing: You can request the restriction of processing your personal data under certain circumstances.',
        'Right to object: You can object to the processing of your data if we process it based on legitimate interests.',
        'Right to data portability: You have the right to receive your personal data in a structured, commonly used, and machine-readable format.',
      ],
      outro: 'Requests to exercise your rights should be addressed to patrick@galva.ai.',
    },
    {
      id: 'changes',
      heading: '7. Changes to the Privacy Policy',
      clauses: [
        {
          id: '7-1',
          body: 'We reserve the right to modify this privacy policy as needed to reflect legal, technical, or business developments. The current version is available on our website. We will inform you of significant changes in a timely and appropriate manner.',
        },
      ],
    },
    {
      id: 'contact',
      heading: '8. Contact',
      clauses: [
        {
          id: '8-1',
          body: 'For questions regarding the privacy policy or the exercise of your rights, please contact us at patrick@galva.ai.',
        },
      ],
      outro:
        'This privacy policy complies with the Swiss Data Protection Act (DSG) and reflects current data protection requirements and developments. It is intended to protect the privacy and data of users of the GALVA.AI platform.',
    },
  ],
}
