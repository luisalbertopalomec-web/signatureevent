import Image from "next/image";

interface ServiceSection {
  title: string;
  paragraphs: string[];
}

interface ServiceLandingPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  contentTitle: string;
  image: string;
  imageAlt: string;
  sections: ServiceSection[];
}

export default function ServiceLandingPage({
  eyebrow,
  title,
  intro,
  contentTitle,
  image,
  imageAlt,
  sections,
}: ServiceLandingPageProps) {
  return (
    <main className="bg-[#F6F3EF]">

      {/* HERO DEL SERVICIO */}
      <section className="bg-[#111111] text-white">

        <div className="
          mx-auto
          max-w-7xl
          px-6
          pt-36
          pb-20
          lg:pt-40
          lg:pb-24
        ">

          <nav className="mb-12 text-sm text-gray-400">
            <a href="/" className="hover:text-[#D4AF37]">
              Inicio
            </a>

            <span className="mx-3">/</span>

            <a href="/#servicios" className="hover:text-[#D4AF37]">
              Servicios
            </a>

            <span className="mx-3">/</span>

            <span className="text-[#D4AF37]">
              {eyebrow}
            </span>
          </nav>

          <p className="
            mb-6
            text-sm
            uppercase
            tracking-[0.4em]
            text-[#D4AF37]
          ">
            {eyebrow}
          </p>

          <h1
            style={{ fontFamily: "var(--font-cinzel)" }}
            className="
              max-w-5xl
              text-4xl
              leading-tight
              sm:text-5xl
              lg:text-6xl
            "
          >
            {title}
          </h1>

          <div className="my-8 h-px w-24 bg-[#D4AF37]" />

          <p className="
            max-w-3xl
            text-lg
            leading-9
            text-[#E8DCC0]
          ">
            {intro}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="/#contacto"
              className="
                inline-flex
                items-center
                justify-center
                rounded-md
                bg-[#D4AF37]
                px-8
                py-4
                font-semibold
                text-black
                transition-colors
                hover:bg-[#E8CC69]
              "
            >
              Solicitar Cotización
            </a>

            <a
              href="https://wa.me/525662842573?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20sus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                justify-center
                rounded-md
                border
                border-white/40
                px-8
                py-4
                text-white
                transition-all
                hover:border-[#D4AF37]
                hover:text-[#D4AF37]
              "
            >
              Consultar por WhatsApp
            </a>

          </div>

        </div>
      </section>

      {/* CONTENIDO DEL SERVICIO */}
      <section className="py-16 sm:py-20 lg:py-24">

        <div className="
          mx-auto
          grid
          max-w-7xl
          items-start
          gap-12
          px-6
          lg:grid-cols-2
          lg:gap-16
        ">

          {/* TEXTO */}
          <div>

            <p className="
              mb-4
              text-sm
              uppercase
              tracking-[0.35em]
              text-[#B58F21]
            ">
              Signature Events
            </p>

            <h2
              style={{ fontFamily: "var(--font-cinzel)" }}
              className="
                mb-8
                text-4xl
                leading-tight
                text-[#1A1A1A]
                sm:text-5xl
              "
            >
              {contentTitle}
            </h2>

            <div className="space-y-9">

              {sections.map((section) => (
                <article key={section.title}>

                  <h3 className="
                    mb-3
                    text-xl
                    font-semibold
                    text-[#1A1A1A]
                  ">
                    {section.title}
                  </h3>

                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="
                        mb-3
                        text-base
                        leading-8
                        text-gray-700
                      "
                    >
                      {paragraph}
                    </p>
                  ))}

                </article>
              ))}

            </div>

          </div>

          {/* FOTOGRAFÍA */}
          <div className="lg:sticky lg:top-28">

            <Image
              src={image}
              alt={imageAlt}
              width={1000}
              height={1200}
              quality={85}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="
                h-[420px]
                w-full
                rounded-2xl
                object-cover
                shadow-2xl
                sm:h-[520px]
              "
            />

          </div>

        </div>

      </section>

      {/* LLAMADA A LA ACCIÓN */}
      <section className="bg-[#111111] px-6 py-20 text-center">

        <div className="mx-auto max-w-4xl">

          <p className="
            mb-5
            text-sm
            uppercase
            tracking-[0.4em]
            text-[#D4AF37]
          ">
            Hagamos algo extraordinario
          </p>

          <h2
            style={{ fontFamily: "var(--font-cinzel)" }}
            className="
              text-3xl
              leading-tight
              text-white
              sm:text-5xl
            "
          >
            Planeemos tu próximo evento.
          </h2>

          <p className="
            mx-auto
            mt-6
            max-w-2xl
            leading-8
            text-[#E8DCC0]
          ">
            Cuéntanos tu idea y diseñemos juntos una experiencia
            que refleje tu estilo y tus expectativas.
          </p>

          <a
            href="/#contacto"
            className="
              mt-9
              inline-flex
              rounded-md
              bg-[#D4AF37]
              px-9
              py-4
              font-semibold
              text-black
              transition-colors
              hover:bg-[#E8CC69]
            "
          >
            Solicitar una cotización
          </a>

        </div>

      </section>

    </main>
  );
}