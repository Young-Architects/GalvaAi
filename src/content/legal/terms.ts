import type { LegalPage } from '@/lib/cms/types'

export const termsPage: LegalPage = {
  slug: 'terms-and-conditions',
  seo: {
    title: 'GALVA.AI Terms & Conditions',
    description:
      'Terms and Conditions (T&Cs) for GALVA.AI — the electroplating assistant platform operated by GALVA.AI Gmbh, Switzerland.',
  },
  title: 'Terms and Conditions (T&Cs) for GALVA.AI',
  sections: [
    {
      id: 'general-provisions',
      heading: 'General Provisions',
      clauses: [
        {
          id: '1-1',
          label: '1.1 Scope of Application:',
          body: 'These Terms and Conditions (T&Cs) apply to the use of the GALVA.AI website and all services and content provided by the provider.',
        },
        {
          id: '1-2',
          label: '1.2 Contracting Parties:',
          body: 'The contract is concluded between the user and GALVA.AI (hereinafter referred to as the "Provider").',
        },
        {
          id: '1-3',
          label: '1.3 Platform Character:',
          body: 'GALVA.AI is an artificial intelligence-powered platform and is not a human-operated entity. The information and recommendations provided by GALVA.AI are based on algorithms and machine learning. Users should be aware that artificial intelligence cannot replace human decisions or consultations, and instructions provided by artificial intelligence should not be followed.',
        },
      ],
    },
    {
      id: 'use-of-the-platform',
      heading: 'Use of the Platform',
      clauses: [
        {
          id: '2-1',
          label: '2.1 Registration and User Account:',
          body: 'Certain features of the platform require registration. Users are obligated to provide accurate and complete information. Multiple registrations are prohibited. A user account may only be used on one device at a time.',
        },
        {
          id: '2-2',
          label: '2.2 User Obligations:',
          body: 'Users agree not to misuse the platform, particularly by distributing content that violates applicable laws. Following instructions provided by artificial intelligence is not permitted.',
        },
        {
          id: '2-3',
          label: '2.3 User Account Security:',
          body: 'Users are responsible for maintaining the confidentiality of their passwords and are fully accountable for all activities conducted under their account.',
        },
      ],
    },
    {
      id: 'services-and-content',
      heading: 'Services and Content',
      clauses: [
        {
          id: '3-1',
          label: '3.1 Scope of Services:',
          body: 'The provider offers various services, including educational and informational content on electroplating technology.',
        },
        {
          id: '3-2',
          label: '3.2 Availability and Liability:',
          body: 'The provider aims to ensure continuous platform availability. However, there is no guarantee of uninterrupted access.',
        },
        {
          id: '3-3',
          label: '3.3 User Content:',
          body: 'Users can create content that must comply with the guidelines and applicable laws. The provider reserves the right to remove content that does not meet these requirements. Created content must not be shared or published.',
        },
      ],
    },
    {
      id: 'rights-and-obligations',
      heading: 'Rights and Obligations of the Provider',
      clauses: [
        {
          id: '4-1',
          label: '4.1 Modification of T&Cs:',
          body: 'The provider may amend these Terms and Conditions at any time. Users will be informed of changes, and continued use of the platform constitutes acceptance.',
        },
        {
          id: '4-2',
          label: '4.2 Limitation of Liability:',
          body: 'The provider is only liable for intent and gross negligence. Liability for slight negligence is excluded unless essential contractual obligations are breached.',
        },
      ],
    },
    {
      id: 'safety-and-protective-measures',
      heading: 'Safety and Protective Measures',
      clauses: [
        {
          id: '5-1',
          label: '5.1 Use of Chemicals:',
          body: 'The use of chemicals should only be carried out with appropriate protective equipment and by qualified personnel. The provider assumes no liability for damages resulting from improper handling of chemicals.',
        },
      ],
    },
    {
      id: 'data-protection',
      heading: 'Data Protection',
      clauses: [
        {
          id: '6-1',
          label: '6.1 Data Protection:',
          body: "The provider is committed to protecting users' personal data in accordance with Swiss data protection regulations. Further information is available in the privacy policy.",
        },
      ],
    },
    {
      id: 'termination-and-suspension',
      heading: 'Termination and Suspension of User Accounts',
      clauses: [
        {
          id: '7-1',
          label: '7.1 Termination:',
          body: 'Users may terminate their accounts at any time. The provider reserves the right to suspend or delete user accounts if they violate the Terms and Conditions.',
        },
        {
          id: '7-2',
          label: '7.2 Consequences of Termination:',
          body: 'Upon termination of the contract, all user rights to use the platform expire.',
        },
      ],
    },
    {
      id: 'subscriptions-and-payments',
      heading: 'Subscriptions and Payments',
      clauses: [
        {
          id: '8-1',
          label: '8.1 Subscription Types:',
          body: 'The provider offers various subscription models detailed on the platform. Users can choose between monthly or annual subscriptions based on their needs.',
        },
        {
          id: '8-2',
          label: '8.2 Payment Terms:',
          body: 'All payments are to be made in advance for the selected subscription period. Accepted payment methods are specified on the platform.',
        },
        {
          id: '8-3',
          label: '8.3 Price Adjustments:',
          body: 'The provider reserves the right to adjust subscription prices. Changes will be communicated to users at least 30 days in advance.',
        },
        {
          id: '8-4',
          label: '8.4 Default and Suspension:',
          body: 'If a user defaults on payment, the provider reserves the right to temporarily suspend platform access until payment is received.',
        },
      ],
    },
    {
      id: 'termination-and-cancellation',
      heading: 'Termination and Contract Cancellation',
      clauses: [
        {
          id: '9-1',
          label: '9.1 Termination by the User:',
          body: 'Subscriptions can be canceled by users at any time via their user account.',
        },
        {
          id: '9-2',
          label: '9.2 Notice Period:',
          body: 'Subscriptions must be canceled at least 7 days before the end of the current subscription period; otherwise, they will be automatically renewed.',
        },
        {
          id: '9-3',
          label: '9.3 Termination by the Provider:',
          body: "The provider may terminate the contract with 14 days' notice unless serious user violations warrant immediate termination.",
        },
        {
          id: '9-4',
          label: '9.4 Refunds:',
          body: "No refunds will be provided for payments already made upon subscription cancellation unless an error on the provider's part occurs.",
        },
      ],
    },
    {
      id: 'data-access-after-termination',
      heading: 'Data Access After Termination',
      clauses: [
        {
          id: '10-1',
          label: '10.1 Data Export:',
          body: 'Users have 30 days after contract termination to export their data stored on the platform.',
        },
        {
          id: '10-2',
          label: '10.2 Data Deletion:',
          body: 'After the export period expires, all user-specific data will be permanently deleted unless legal retention requirements prevent this.',
        },
      ],
    },
    {
      id: 'availability-and-support',
      heading: 'Availability and Support',
      clauses: [
        {
          id: '11-1',
          label: '11.1 Service Level Agreement (SLA):',
          body: 'The provider aims for 98.0% platform availability annually.',
        },
        {
          id: '11-2',
          label: '11.2 Maintenance Work:',
          body: 'Planned maintenance work will be announced at least 48 hours in advance and conducted outside peak usage times whenever possible.',
        },
        {
          id: '11-3',
          label: '11.3 Support:',
          body: 'Users can contact support via email for technical issues or questions.',
        },
      ],
    },
    {
      id: 'applicable-law',
      heading: 'Applicable Law and Jurisdiction',
      clauses: [
        {
          id: '12-1',
          label: '12.1 Applicable Law:',
          body: 'Exclusively Swiss law applies.',
        },
        {
          id: '12-2',
          label: '12.2 Jurisdiction:',
          body: "The jurisdiction for all disputes arising from or related to these Terms and Conditions is the provider's registered office in Switzerland.",
        },
      ],
    },
    {
      id: 'final-provisions',
      heading: 'Final Provisions',
      clauses: [
        {
          id: '13-1',
          label: '13.1 Severability Clause:',
          body: 'If any provision of these Terms and Conditions is invalid, the remaining provisions shall remain unaffected.',
        },
        {
          id: '13-2',
          label: '13.2 Entire Agreement:',
          body: 'These Terms and Conditions constitute the entire agreement between the user and the provider.',
        },
      ],
      outro: 'Contact: patrick@galva.ai',
    },
  ],
}
