import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const generateMetadata = ({ params }: PageProps<"/[lang]/cities/batumi">) => cityMetadata(params, "batumi");

export default function BatumiPage({ params }: PageProps<"/[lang]/cities/batumi">) {
  return <CityPage params={params} city="batumi" />;
}
