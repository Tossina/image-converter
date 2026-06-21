import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.pngToWebp);

export default function PngToWebpPage() {
  return (
    <ConverterPage
      title="Convertir PNG en WEBP"
      subtitle="Réduisez la taille de vos images PNG en les convertissant au format WEBP moderne."
      defaultInputFormat="png"
      defaultOutputFormat="webp"
      lockInputFormat
      lockOutputFormat
    />
  );
}
