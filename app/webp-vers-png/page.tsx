import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.webpToPng);

export default function WebpToPngPage() {
  return (
    <ConverterPage
      title="Convertir WEBP en PNG"
      subtitle="Convertissez vos images WEBP en PNG pour une compatibilité universelle."
      defaultInputFormat="webp"
      defaultOutputFormat="png"
      lockInputFormat
      lockOutputFormat
    />
  );
}
