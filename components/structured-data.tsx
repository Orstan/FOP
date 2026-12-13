export function ArticleStructuredData({ 
  title, 
  description, 
  datePublished, 
  dateModified,
  authorName = "ФОП Помічник",
  image = "https://www.fop-help.com/og-image.png",
  inLanguage = "uk-UA",
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
  inLanguage?: string;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image,
    "inLanguage": inLanguage,
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    "author": {
      "@type": "Organization",
      "name": authorName,
      "url": "https://www.fop-help.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ФОП Помічник",
      "url": "https://www.fop-help.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.fop-help.com/logo.png"
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function FAQStructuredData({ 
  questions 
}: {
  questions: Array<{ question: string; answer: string }>;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(q => ({
      "@type": "Question",
      "name": q.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function HowToStructuredData({
  name,
  description,
  steps
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function OrganizationStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ФОП Помічник",
    "alternateName": "FOP Help Ukraine",
    "description": "Безкоштовний онлайн-конструктор договорів і документів (PDF), розумні калькулятори податків ФОП 2027, ЄСВ, зарплати та експертний блог для українських підприємців",
    "url": "https://www.fop-help.com",
    "logo": "https://www.fop-help.com/logo.png",
    "areaServed": "UA",
    "knowsLanguage": ["uk", "en"],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Support",
      "url": "https://www.fop-help.com/contact",
      "availableLanguage": ["Ukrainian", "English"]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function WebSiteStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ФОП Помічник",
    "url": "https://www.fop-help.com",
    "inLanguage": "uk-UA",
    "description": "Безкоштовні онлайн-калькулятори податків ФОП 2027 та конструктор юридичних документів (договори, акти, рахунки) у PDF для підприємців України"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function WebApplicationStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ФОП Помічник",
    "url": "https://www.fop-help.com",
    "description": "Безкоштовний конструктор документів (14 шаблонів PDF) та 10 калькуляторів податків, ЄСВ і фінансів для українських підприємців",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Any",
    "inLanguage": "uk-UA",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "UAH"
    },
    "featureList": [
      "Конструктор договорів надання послуг, оренди, NDA, купівлі-продажу",
      "Генератор актів виконаних робіт та рахунків-фактур (PDF)",
      "Калькулятор податків ФОП 1, 2, 3 груп (2027/2026)",
      "Калькулятор ЄСВ, зарплати, пені, відпускних та розмитнення",
      "AI-Помічник для ФОП України",
      "База знань та податковий календар 2027"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ToolStructuredData({
  name,
  description,
  url,
  category = "BusinessApplication",
  inLanguage = "uk-UA",
}: {
  name: string;
  description: string;
  url: string;
  category?: string;
  inLanguage?: string;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": name,
    "description": description,
    "url": `https://www.fop-help.com${url}`,
    "applicationCategory": category,
    "operatingSystem": "Any",
    "inLanguage": inLanguage,
    "isAccessibleForFree": true,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "UAH",
    },
    "provider": {
      "@type": "Organization",
      "name": "ФОП Помічник",
      "url": "https://www.fop-help.com",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
