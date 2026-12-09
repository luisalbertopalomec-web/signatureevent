import type { Metadata } from "next";
import ServiceLandingPage from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Organización de Eventos Corporativos en CDMX",
  description:
    "Planeación y coordinación de eventos corporativos en Ciudad de México. Experiencias empresariales diseñadas con estrategia, creatividad y atención al detalle.",

  alternates: {
    canonical: "/servicios/eventos-corporativos",
  },

  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://signaturegroup.mx/servicios/eventos-corporativos",
    siteName: "Signature Events",
    title: "Organización de Eventos Corporativos en CDMX",
    description:
      "Diseñamos eventos empresariales para fortalecer marcas, relaciones y experiencias.",
    images: ["/2.webp"],
  },
};

export default function EventosCorporativosPage() {
  return (
    <ServiceLandingPage
      eyebrow="Eventos Corporativos"

      title="Experiencias empresariales que conectan personas y marcas."

      intro="
        Diseñamos y coordinamos eventos corporativos en Ciudad de México
        con atención al propósito del encuentro, la identidad de la
        organización y la experiencia de sus asistentes.
      "

      contentTitle="Eventos alineados con la identidad de tu organización."

      image="/2.webp"

      imageAlt="Montaje de alimentos y ambientación para un evento"

      sections={[
        {
          title: "Un evento con propósito",
          paragraphs: [
            "Cada evento corporativo responde a una intención: comunicar una idea, reunir equipos, fortalecer relaciones o representar la identidad de una organización.",
            "Definir ese propósito es el punto de partida para diseñar una experiencia coherente con los objetivos de la empresa.",
          ],
        },
        {
          title: "Planeación estratégica",
          paragraphs: [
            "La planeación conecta los tiempos, espacios, proveedores y necesidades de cada encuentro.",
            "Buscamos que cada decisión contribuya a una experiencia organizada, profesional y alineada con la marca.",
          ],
        },
        {
          title: "Coordinación integral",
          paragraphs: [
            "Cuidamos la relación entre los distintos elementos del evento para ofrecer una ejecución consistente y una experiencia memorable para los asistentes.",
          ],
        },
      ]}
    />
  );
}