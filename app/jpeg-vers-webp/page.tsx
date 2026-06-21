import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.jpegToWebp);

export default function JpegToWebpPage() {
  return (
    <ConverterPage
      title="Convertir JPEG en WEBP"
      subtitle="Optimisez vos images JPEG en les convertissant au format WEBP plus léger."
      defaultInputFormat="jpeg"
      defaultOutputFormat="webp"
      lockInputFormat
      lockOutputFormat
    />
  );
}
