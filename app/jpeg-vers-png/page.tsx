import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.jpegToPng);

export default function JpegToPngPage() {
  return (
    <ConverterPage
      title="Convertir JPEG en PNG"
      subtitle="Convertissez vos photos JPEG en PNG pour une meilleure compatibilité."
      defaultInputFormat="jpeg"
      defaultOutputFormat="png"
      lockInputFormat
      lockOutputFormat
    />
  );
}
