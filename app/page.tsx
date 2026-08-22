import { ConverterPage } from "@/components/converter/ConverterPage";

export default function HomePage() {
  return (
    <ConverterPage
      title="Convertissez vos images en PNG, JPG ou WEBP"
      accent="vos images"
      subtitle="Convertissez, compressez et optimisez vos images en quelques secondes, directement dans votre navigateur."
      showLanding
    />
  );
}
