// import type { Metadata } from "next";
// import "./globals.css";

// export const metadata: Metadata = {
//   title: "Portfolio",
//   description: "My Portfolio",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body suppressHydrationWarning>{children}</body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://esha.onrender.com"),

  title: "Esha Pandey | Software Engineer & AI Engineer",

  description:
    "Software Engineer with 3+ years of experience building production AI systems, LLM agents, and scalable applications. NYU Master's Graduate.",

  openGraph: {
    title: "Esha Pandey | Software Engineer & AI Engineer",
    description:
      "Software Engineer | AI Engineer | NYU Graduate",
    url: "https://esha.onrender.com/",
    siteName: "Esha Pandey Portfolio",
    images: [
      {
        url: "/preview.jpg",
        width: 1200,
        height: 630,
        alt: "Esha Pandey - Software Engineer & AI Engineer",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Esha Pandey | Software Engineer & AI Engineer",
    description:
      "Building production AI systems, LLM agents, and scalable software.",
    images: ["/preview.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}