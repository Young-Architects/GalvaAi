import type { HomePage } from '@/lib/cms/types'

export const homePage: HomePage = {
  seo: {
    title: 'GALVA AI',
    description:
      'GALVA.AI - The Electroplating Assistant. A wealth of knowledge for electroplating, comprehensive and easy to understand, is conveniently available to each of your employees.',
    keywords: ['GALVA.AI', 'GALVA', 'AI', 'ChatGPT', 'Electroplating'],
  },

  hero: {
    welcomeText: 'Welcome to',
    brandName: 'GALVA.AI',
    subheadline: 'The Electroplating Assistant',
    description:
      'A wide base of electroplating knowledge, comprehensive and easy to understand, is available to everyone in a convenient way.',
    ctaLabel: 'TRY NOW',
    ctaHref: '/dashboard',
    backgroundVideo: { url: '/Video/LandingPageVideo.mp4', alternativeText: '' },
  },

  introCta: {
    body: "GALVA.AI offers a highly specialized AI chat with its own database. It is customized to the requirements of electroplating technology. Our AI chat enables you to get the right answers quickly and easily. You find support for your questions. Take advantage of our AI chat and optimize your electroplating processes with GALVA.AI's know-how.",
    ctaLabel: 'TRY NOW',
    ctaHref: '/dashboard',
  },

  problems: {
    heading: 'We know the problem!',
    cards: [
      {
        id: 'defective-coating',
        title: 'Defective Coating',
        description:
          'GALVA.AI enables fast error detection and correction, which improves the surface quality and durability of the coating.',
      },
      {
        id: 'chemical-equations',
        title: 'Calculating Chemical Equations',
        description:
          'GALVA.AI solves complicated chemical equations efficiently, which makes processing these tasks much easier.',
      },
      {
        id: 'finding-experts',
        title: 'Finding Experts',
        description:
          'GALVA.AI provides employees with technical support, alleviates bottlenecks and strengthens the industry by making hard-to-find expert knowledge accessible.',
      },
      {
        id: 'skilled-personnel',
        title: 'Lack of Skilled Personnel',
        description:
          'GALVA.AI educates employees in the basics of electroplating technology. GALVA.AI improves their knowledge to counteract the shortage of qualified workers.',
      },
      {
        id: 'learning',
        title: 'Learning about Electroplating',
        description:
          'GALVA.AI imparts knowledge and skills in electroplating, improves the quality of training and offers a modern learning platform for employees and trainees.',
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting',
        description:
          'For technical, chemical and physical problems, GALVA.AI offers expert advice on efficient problem solving.',
      },
    ],
  },

  capabilities: {
    heading: 'What can GALVA.AI do?',
    subheading:
      'GALVA.AI is your reliable partner for solving your problems in electroplating with the support of the latest artificial intelligence (AI). Our specialized AI offers you a variety of functions that help you optimize your processes and solve problems quickly and effectively.',
    cards: [
      {
        id: 'powerful-support',
        text: 'Powerful Support in Electroplating',
        revealText:
          'Our AI offers comprehensive support in all areas of electroplating. From error diagnosis to process optimization to imparting know-how to your employees - GALVA.AI is always there to help and advise you. Use our AI to sustainably secure and improve the efficiency and quality of your galvanic processes.',
      },
      {
        id: 'reliable-knowledge',
        text: 'Current and Reliable Knowledge',
        revealText:
          'GALVA.AI has its own extensive library of verified electroplating content. This ensures the quality of the answers. Our database is continuously updated. It provides you with the latest findings and best practices. You can be sure that you are always up to date and benefit from the best information available.',
      },
      {
        id: 'latest-model',
        text: 'Use of the Latest openAI Model',
        revealText:
          'Our AI always runs on the latest openAI model, which is continuously developed and improved. This means you benefit from the latest advances in artificial intelligence and can be sure that our AI will provide you with the best possible solutions and answers based on our own library.',
      },
    ],
  },

  benefits: {
    heading: 'Benefits for the Customer',
    subheading:
      'Using GALVA.AI offers you numerous advantages with direct impact on your efficiency, product quality and competitiveness.',
    cards: [
      {
        id: 'efficiency',
        title: 'Increased Efficiency and Error Reduction',
        description:
          'With GALVA.AI you can make your processes more efficient. You can identify and correct errors at an early stage. Our AI helps you solve complex problems quickly and helps you to continuously improve the quality of your products.',
      },
      {
        id: 'savings',
        title: 'Time and Cost Savings',
        description:
          'With the support of our AI, you save valuable time and reduce costs. GALVA.AI provides you with results and recommendations for improvements, based on your problem description. More time for you to concentrate on your core business.',
      },
      {
        id: 'knowledge-on-demand',
        title: 'Knowledge and Expertise on Demand',
        description:
          'With GALVA.AI, you always have access to extensive knowledge and expertise in the field of electroplating. Whether you need a quick answer to a specific question or want to conduct in-depth research for improvements - our AI is available to you around the clock.',
      },
      {
        id: 'app-soon',
        title: 'Soon Available as an APP',
        description:
          'Look forward to even more flexibility and access options - GALVA.AI will be soon available as an app for Android and Apple! No matter where you are, you always have the support of our powerful AI at hand.',
      },
    ],
  },

  appShowcase: {
    body: 'Let our intelligent assistant, GALVA.AI, accompany you through everyday life in electroplating. It offers you real-time support to optimize the efficiency and precision of your galvanic processes.',
    image: {
      url: '/assets/LandingPage-App.png',
      alternativeText: 'GALVA.AI APP',
      width: 900,
      height: 1200,
    },
  },

  founderStory: {
    heading: 'A decade of experience in the electroplating industry.',
    paragraphs: [
      'With a decade of experience in electroplating, I experienced the growing challenges and opportunities in the industry every day. Producing first-class surfaces requires precision and specialist knowledge. Unfortunately, the lack of qualified personnel has become a serious problem. This puts a strain on skilled workers through training and monitoring efforts.',
      'Innovative solutions using digital means and AI technologies strengthen employee skills, increase efficiency and expand valuable knowledge. As an experienced electroplater EFZ (official Swiss professional qualification), I see GALVA.AI as a promising answer to our challenges.',
      'In an era where quality and efficiency are crucial, the integration of AI into electroplating represents a groundbreaking step to ensure long-term success.',
    ],
    portrait: {
      url: '/assets/Patrik_picture.png',
      alternativeText: 'Profile',
      width: 1000,
      height: 1200,
    },
    signature: {
      url: '/assets/Signature.png',
      alternativeText: 'Patrick Boehm',
      width: 300,
      height: 120,
    },
    authorName: 'Patrick Boehm',
    authorRole: 'Electroplating engineer and founder of GALVA.AI',
    ctaLabel: 'TRY NOW',
    ctaHref: '/dashboard',
  },
}
