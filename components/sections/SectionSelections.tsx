import CarteSelection from '@/components/cartes/CarteSelection';
import Bouton from '@/components/boutons/Bouton';

interface Props {
  sousTitre?: string;
}

export default function SectionSelections({
  sousTitre = 'Des produits choisis pour les temps forts de votre saison.',
}: Props) {
  return (
    <section className="bg-creme-100 rounded-bloc px-12 py-10 flex flex-col gap-8">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-titre-01 font-semibold text-encre">Nos sélections</h2>
          <p className="text-corps-l text-encre-secondaire">{sousTitre}</p>
        </div>
        <Bouton variante="03" href="#">Toutes les sélections →</Bouton>
      </div>

      <div className="flex gap-4" style={{ height: 600 }}>
        <CarteSelection
          taille="grande"
          surtitre="Fêtes de fin d'année"
          titre="Prêts pour Noël"
          description="Vaisselle de fête, nappage et emballages traiteur pour vos menus de fin d'année."
          lien="Voir la sélection Noël →"
          href="#"
        />
        <div className="flex flex-col gap-4 flex-1">
          <CarteSelection
            taille="petite"
            surtitre="Nouveautés"
            titre="Nouveautés vaisselle"
            description="Les assiettes, verres et plats arrivés cette saison."
            lien="Découvrir →"
            href="#"
          />
          <CarteSelection
            taille="petite"
            surtitre="Collection"
            titre="Collection hôtellerie"
            description="Accueil, room service et petit-déjeuner : l'essentiel pour vos chambres."
            lien="Voir la collection →"
            href="#"
          />
        </div>
      </div>
    </section>
  );
}
