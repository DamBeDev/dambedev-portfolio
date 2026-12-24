import { useTranslation } from "react-i18next";
import { Badge } from "../ui/Badge";

import profileImage from "@/assets/images/profile_image.png";

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="animate-fade-in scroll-mt-[8rem] flex flex-col items-center gap-6 px-4 lg:px-20 py-6 lg:py-24 md:flex-row bg-(--bg-dark)">
      <div className="content space-y-2 lg:space-y-4 flex-shrink-0 flex-1 text-left">
        <h2 className="text-xl md:text-2xl font-bold bg-linear-[135deg,var(--primary-blue),var(--accent-blue)] bg-clip-text text-transparent">{t("about.title")}</h2>
        <div className="flex flex-col justify-between md:flex-row items-center gap-4 lg:gap-12">
          <div className="md:w-1/2">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 md:mb-8 bg-linear-[135deg,var(--primary-blue),var(--accent-blue)] bg-clip-text color-transparent">Damian Berrojalvis</h3>
            <p className="mb-2 color-(--text-secondary) text-lg">
              {t("about.shortDescription1")}
            </p>
            <p className="mb-2 color-(--text-secondary) text-lg">
              {t("about.shortDescription2")}
            </p>
            <div className="mt-4 md:mt-8 flex flex-wrap md:no-wrap gap-2 items-center justify-center">
              <Badge>Django</Badge>
              <Badge>FastAPI</Badge>
              <Badge>Next.js</Badge>
              <Badge>React</Badge>
              <Badge>AWS</Badge>
              <Badge>GCP</Badge>
              <Badge>GitHub</Badge>
            </div>
          </div>
          <div className="w-[400px] flex justify-center px-4 hidden md:block">
            <div className="w-full max-w-[500px] lg:max-w-[500px]">
              <img
                className="w-full h-auto rounded-2xl overflow-hidden shadow-[0_10px_25px_rgba(46,144,255,0.2)] border-2 border-solid border-(--metallic-blue)"
                src={profileImage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}