import PassportPage from "@/components/PassportPage";

export default async function CityPassportPage({ params }) {
  const resolvedParams = await params;
  return <PassportPage citySlug={resolvedParams.city} />;
}
