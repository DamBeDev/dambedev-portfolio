const images = import.meta.glob(
  "/src/assets/certificates/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
    query: "?url"
  }
) as Record<string, string>;

export const getCertificationImage = (filename: string): string => {
  const path = `/src/assets/certificates/${filename}`;

  return images[path] ?? "";
};