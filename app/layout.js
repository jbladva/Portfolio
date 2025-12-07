import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jaydeep Ladva | Java Backend Developer",
  description: "Java Developer with 4+ years of experience in Spring Boot, Kafka, AWS, and cloud-native microservices. Currently at Electronic Arts building scalable backend systems.",
  keywords: ["Java Developer", "Spring Boot", "Backend Engineer", "AWS", "Kafka", "Microservices", "gRPC"],
  authors: [{ name: "Jaydeep Ladva" }],
  creator: "Jaydeep Ladva",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jaydeep-ladva.vercel.app",
    title: "Jaydeep Ladva | Java Backend Developer",
    description: "Java Developer with 4+ years building robust, scalable, cloud-first backend systems.",
    siteName: "Jaydeep Ladva Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaydeep Ladva | Java Backend Developer",
    description: "Java Developer specializing in Spring Boot, Kafka, and AWS serverless architectures.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
