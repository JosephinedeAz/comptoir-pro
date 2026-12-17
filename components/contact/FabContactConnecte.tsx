'use client';

import { useSession } from '@/lib/session';
import FabContact from './FabContact';

export default function FabContactConnecte() {
  const { connecte } = useSession();
  return <FabContact connecte={connecte} />;
}
