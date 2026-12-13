import Head from "next/head";

const site = "https://sanghoy.com";
const pages = {
  "/": ["Sang Ho Yoon – HCI & Haptics Research at KAIST", "Sang Ho Yoon is an Associate Professor at KAIST and leads HCI Tech Lab. Explore his research on haptics, sensing and human-computer interaction."],
  "/publications": ["Publications", "Browse Sang Ho Yoon’s publications in human-computer interaction, XR and wearable haptics, with papers, videos and project websites."],
  "/join": ["Join HCI Tech Lab", "Find information about joining Professor Sang Ho Yoon’s HCI Tech Lab at KAIST for research in human-computer interaction."],
  "/students": ["Students", "Meet students and alumni advised by Sang Ho Yoon at the KAIST HCI Tech Lab."],
  "/news": ["News", "Research news, paper acceptances, awards, academic service and opportunities from Sang Ho Yoon at KAIST."],
  "/travels": ["Travel & Events", "Find Sang Ho Yoon’s conference visits, academic events and research travel."],
};
const person = {
  "@type": "Person", "@id": site + "/#person", name: "Sang Ho Yoon", alternateName: "윤상호",
  url: site + "/", image: site + "/img/Sang1.png", jobTitle: "Associate Professor",
  worksFor: { "@type": "CollegeOrUniversity", name: "KAIST", url: "https://www.kaist.ac.kr/en/" },
  affiliation: { "@type": "ResearchOrganization", name: "HCI Tech Lab", "@id": "https://hcitech.org/#lab", url: "https://hcitech.org/" },
  sameAs: ["https://orcid.org/0000-0002-3780-5350", "https://scholar.google.com/citations?user=ejaRQn8AAAAJ", "https://www.linkedin.com/in/sanghoy/"],
};

export default function App({ Component, pageProps, router }) {
  const path = router.pathname;
  const entry = pages[path];
  if (!entry) return <>
    <Head><title>Page Not Found | Sang Ho Yoon</title><meta name="robots" content="noindex" /></Head>
    <Component {...pageProps} />
  </>;
  const title = entry[0] + (path === "/" ? "" : " | Sang Ho Yoon at KAIST");
  const description = entry[1];
  const url = site + path;
  const json = {
    "@context": "https://schema.org", "@type": path === "/" ? "ProfilePage" : "WebPage",
    name: title, description, url, ...(path === "/" ? { mainEntity: person } : { author: { "@id": person["@id"] } }),
  };
  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={path === "/" ? "profile" : "website"} />
      <meta property="og:site_name" content="Sang Ho Yoon" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={person.image} />
      <meta name="twitter:card" content="summary" />
      <script type="application/ld+json" key="profile" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />
    </Head>
    <Component {...pageProps} />
  </>;
}
