import { Education } from "@/components/about/education";
import { TechEcosystem } from "@/components/about/tech_ecosystem";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-b border-foreground/30 pb-0.5">
                Faurel Alfarizi
              </span>
              .
            </h1>
            <div className="mt-8 space-y-6 text-justify text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                A{" "}
                <strong className="font-semibold text-foreground">
                  full-stack web and mobile developer
                </strong>{" "}
                passionate about building fast, reliable, and scalable digital
                applications. With a background in{" "}
                <strong className="font-semibold text-foreground">
                  Information Technology
                </strong>{" "}
                and hands-on experience across both{" "}
                <strong className="font-semibold text-foreground">
                  frontend and backend development
                </strong>
                , I bring a balance of clean interface craft and solid system
                architecture to every project.
              </p>
              <p>
                My journey into software development began with a curiosity
                about how everyday problems could be solved through practical,
                well-structured software. That led me to embrace{" "}
                <strong className="font-semibold text-foreground">
                  full-stack engineering
                </strong>
                —bridging databases, backend logic, and responsive interfaces
                using technologies like{" "}
                <strong className="font-semibold text-foreground">
                  JavaScript, PHP, Flutter, MySQL, and PostgreSQL
                </strong>
                .
              </p>
              <p>
                Currently pursuing my degree in{" "}
                <strong className="font-semibold text-foreground">
                  Information Technology
                </strong>{" "}
                while building real-world web and mobile applications,
                I&rsquo;m always looking for opportunities to collaborate, solve
                meaningful problems, and ship software that is{" "}
                <strong className="font-semibold text-foreground">
                  clean, maintainable, and built to last
                </strong>
                .
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <TechEcosystem />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
