import css from './page.module.css';

import PlantDetailsClient from '@/app/components/PlantDetailsPage/PlantDetailsClient/PlantDetailsClient';

export interface PageProps {
  params: Promise<{ id: string }>;
}
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <PlantDetailsClient id={id} />;
}
