import { ConverterPage } from "@/components/converter/ConverterPage";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";

export const metadata = createConverterMetadata(SEO_PAGES.pngToJpg);

export default function PngToJpgPage() {
  return (
    <ConverterPage
      title="Convertir PNG en JPG"
      subtitle="Transformez vos PNG en JPG avec gestion de la transparence et compression optimisée."
      defaultInputFormat="png"
      defaultOutputFormat="jpeg"
      lockInputFormat
      lockOutputFormat
    />
  );
}
