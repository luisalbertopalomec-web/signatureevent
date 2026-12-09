import type { Metadata } from "next";
import ServiceLandingPage from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Wedding Planner en CDMX | Bodas Premium",
  description:
    "Diseño, planeación y coordinación de bodas premium en Ciudad de México. En Signature Events creamos celebraciones con identidad, elegancia y atención a cada detalle.",

  alternates: {
    canonical: "/servicios/bodas-premium",
  },

  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://signaturegroup.mx/servicios/bodas-premium",
    siteName: "Signature Events",
    title: "Wedding Planner en CDMX | Bodas Premium",
    description:
      "Diseñamos y coordinamos bodas en Ciudad de México con elegancia y atención a cada detalle.",
    images: ["/hero.webp"],
  },
};

export default function BodasPremiumPage() {
  return (
    <ServiceLandingPage
      eyebrow="Bodas Premium"

      title="Bodas diseñadas para convertirse en recuerdos inolvidables."

      intro="
        En Signature Events diseñamos y coordinamos bodas en Ciudad de
        México. Partimos de la historia, el estilo y las prioridades de
        cada pareja para construir una celebración coherente, cuidada
        y memorable.
      "

      contentTitle="Una boda con identidad propia."

      image="/hero.webp"

      imageAlt="Ambientación elegante de una celebración de Signature Events"

      sections={[
        {
          title: "Una celebración con identidad propia",
          paragraphs: [
            "Cada boda cuenta una historia. Por eso, el diseño de la celebración debe reflejar la personalidad, los gustos y las expectativas de quienes la protagonizan.",
            "Trabajamos para convertir las ideas de cada pareja en una experiencia visual y emocionalmente coherente.",
          ],
        },
        {
          title: "Planeación y coordinación integral",
          paragraphs: [
            "La organización de una boda reúne decisiones relacionadas con espacios, tiempos, ambientación, proveedores y experiencia de los invitados.",
            "Una planeación estructurada permite conectar cada elemento y cuidar que todos formen parte de una misma experiencia.",
          ],
        },
        {
          title: "Atención a cada detalle",
          paragraphs: [
            "Desde el concepto inicial hasta la celebración, buscamos que cada decisión contribuya a crear un evento elegante, personalizado y memorable.",
          ],
        },
      ]}
    />
  );
}