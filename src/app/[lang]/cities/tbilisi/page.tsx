import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const generateMetadata = ({ params }: PageProps<"/[lang]/cities/tbilisi">) => cityMetadata(params, "tbilisi");

export default function TbilisiPage({ params }: PageProps<"/[lang]/cities/tbilisi">) {
  return <CityPage params={params} city="tbilisi" />;
}
