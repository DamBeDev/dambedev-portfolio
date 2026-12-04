import { getProjectImages } from "@/utils/projectImages";
import flowperImage from "@/assets/images/flowper.png";

export type projectImage = {
  id: number;
  src: string;
}

export type Project = {
  id: number;
  title: string;
  description: string;
  images: projectImage[];
  alt?: string;
  siteLink?: string;
  codeLink?: string;
  important?: boolean;
}

export const getProjects = (t: (key: string) => string): Project[] => [
  {
    id: 7,
    title: t("projectsList.grupoImpresor.title"),
    description: t("projectsList.grupoImpresor.description"),
    images: getProjectImages("grupo-impresor").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.grupoImpresor.alt"),
    important: true,
  },
  {
    id: 6,
    title: t("projectsList.fotoesfera.title"),
    description: t("projectsList.fotoesfera.description"),
    images: getProjectImages("fotoesfera").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.fotoesfera.alt"),
    siteLink: "https://fotoesfera3d.com/",
    important: true,
  },
  {
    id: 5,
    title: t("projectsList.ecowood.title"),
    description: t("projectsList.ecowood.description"),
    images: getProjectImages("ecowood").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.ecowood.alt"),
    important: true,
  },
  {
    id: 4,
    title: t("projectsList.kairos.title"),
    description: t("projectsList.kairos.description"),
    images: getProjectImages("kairos").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.kairos.alt"),
    siteLink: "https://www.kairospatagonia.com/",
    important: true,
  },
  {
    id: 3,
    title: t("projectsList.gmRunning.title"),
    description: t("projectsList.gmRunning.description"),
    images: getProjectImages("gm-running").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.gmRunning.alt"),
  },
  {
    id: 2,
    title: t("projectsList.lvlogistica.title"),
    description: t("projectsList.lvlogistica.description"),
    images: getProjectImages("lv-logistica").map((src, index) => ({
      id: index + 1,
      src
    })),
    alt: t("projectsList.lvlogistica.alt"),
  },
  {
    id: 1,
    title: t("projectsList.flowper.title"),
    description: t("projectsList.flowper.description"),
    images: [
      {
        id: 1,
        src: flowperImage
      }
    ],
    alt: t("projectsList.flowper.alt"),
    siteLink: "https://flowper.tech/",
  },
];