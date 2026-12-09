import type { Metadata } from "next";
import ServiceLandingPage from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Organización de Eventos Sociales en CDMX",
  description:
    "Diseño y coordinación de celebraciones sociales, aniversarios y eventos privados en Ciudad de México. Experiencias personalizadas con elegancia y atención al detalle.",

  alternates: {
    canonical: "/servicios/celebraciones-sociales",
  },

  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://signaturegroup.mx/servicios/celebraciones-sociales",
    siteName: "Signature Events",
    title: "Organización de Eventos Sociales en CDMX",
    description:
      "Celebraciones privadas y eventos sociales diseñados alrededor de cada ocasión.",
    images: ["/1.webp"],
  },
};

export default function CelebracionesSocialesPage() {
  return (
    <ServiceLandingPage
      eyebrow="Celebraciones Sociales"

      title="Celebraciones extraordinarias para momentos que merecen recordarse."

      intro="
        Planeamos y coordinamos celebraciones sociales, aniversarios
        y eventos privados en Ciudad de México. Diseñamos cada
        experiencia en función de la ocasión, las personas y el
        ambiente que se quiere crear.
      "

      contentTitle="Cada celebración merece una historia propia."

      image="/1.webp"

      imageAlt="Iluminación decorativa de un evento social"

      sections={[
        {
          title: "Celebraciones a tu manera",
          paragraphs: [
            "No existen dos celebraciones iguales. Cada ocasión tiene una historia, una personalidad y una intención diferente.",
            "Por eso, buscamos que el concepto del evento refleje los gustos y expectativas de quienes lo comparten.",
          ],
        },
        {
          title: "Diseño y ambientación",
          paragraphs: [
            "La iluminación, los espacios, los elementos visuales y los detalles contribuyen a crear una atmósfera especial.",
            "Cada elemento debe integrarse de manera armónica para construir una experiencia coherente.",
          ],
        },
        {
          title: "Coordinación de la experiencia",
          paragraphs: [
            "Organizamos los distintos componentes de la celebración para que los invitados disfruten de un evento cuidado, personalizado y memorable.",
          ],
        },
      ]}
    />
  );
}