import { Suspense } from "react";
import { WorkshopApp } from "@/components/WorkshopApp";

async function WorkshopLoader({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const params = await searchParams;
  return <WorkshopApp initialDemo={params.demo === "1"} />;
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  return (
    <Suspense fallback={<WorkshopApp initialDemo={false} />}>
      <WorkshopLoader searchParams={searchParams} />
    </Suspense>
  );
}
