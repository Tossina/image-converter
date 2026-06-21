import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.webpToJpg);

export default function WebpToJpgPage() {
  return (
    <ConverterPage
      title="Convertir WEBP en JPG"
      subtitle="Transformez vos fichiers WEBP en JPG avec compression réglable."
      defaultInputFormat="webp"
      defaultOutputFormat="jpeg"
      lockInputFormat
      lockOutputFormat
    />
  );
}
