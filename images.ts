// Las imágenes son opcionales: si no están en esta carpeta, la app se ve igual (sin foto de fondo).
const found = import.meta.glob("./*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

export const blasHero: string | undefined = found["./blas-de-lezo-cartagena.jpg"];
export const campaignMap: string | undefined = found["./historical-campaign-map.jpg"];
