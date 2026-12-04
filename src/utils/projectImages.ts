const images = import.meta.glob(
  "/src/assets/images/projects/**/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
    query: "?url"
  }
) as Record<string, string>;

export const getProjectImages = (projectName: string): string[] => {
  return Object.entries(images)
    .filter(([path]) => path.includes(`/projects/${projectName}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src);
};