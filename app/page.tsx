import CarteSecteur from "@/components/cartes/CarteSecteur";
import CarteSelection from "@/components/cartes/CarteSelection";
import CarteUnivers from "@/components/cartes/CarteUnivers";
import BandeauCompte from "@/components/cartes/BandeauCompte";
import Bouton from "@/components/boutons/Bouton";
import BoutonConnexionHero from "@/components/compte/BoutonConnexionHero";

const secteurs = [
  {
    titre: "Restauration",
    description: "Restaurants de quartier, brasseries ou snacks : explorez nos produits par catégorie.",
    href: "/catalogue/restauration",
    image: "/images/secteurs/secteur=restauration.png",
  },
  {
    titre: "Hôtellerie",
    description: "Petit-déjeuner, chambres et accueil : tout pour équiper votre établissement.",
    href: "/catalogue/hotellerie",
    image: "/images/secteurs/secteur=hotellerie.png",
  },
  {
    titre: "Traiteur & évènementiel",
    description: "Buffets, cocktails et réceptions : vaisselle de service et emballages.",
    href: "/catalogue/traiteur",
    image: "/images/secteurs/secteur=traiteur.png",
  },
  {
    titre: "Bar & Cafés",
    description: "Verrerie, matériel de bar et consommables pour le service.",
    href: "/catalogue/bar",
    image: "/images/secteurs/secteur=bar-cafe.png",
  },
];

const univers = [
  {
    titre: "Vaisselle",
    sousTitre: "Assiettes, verres, couverts",
    href: "/catalogue/vaisselle",
    image: "/images/categorie/cat=vaisselle.png",
  },
  {
    titre: "Petit matériel",
    sousTitre: "Ustensiles, cuisson, préparation",
    href: "/catalogue/petit-materiel",
    image: "/images/categorie/cat=petit-materiel.png",
  },
  {
    titre: "Hygiène",
    sousTitre: "Entretien, lavage, protection",
    href: "/catalogue/hygiene",
    image: "/images/categorie/cat=hygiène.png",
  },
  {
    titre: "Emballages",
    sousTitre: "Vente à emporter, livraison",
    href: "/catalogue/emballages",
    image: "/images/categorie/cat=emballage.png",
  },
];

export default function PageAccueil() {
  return (
    <div className="mt-[78px] mb-16 flex flex-col gap-8">
      {/* Hero */}
      <section className="bg-creme-100 border border-bordure rounded-bloc p-6">
        <div className="flex gap-4" style={{ height: 668 }}>
          <div className="grid grid-cols-2 gap-4" style={{ width: 764 }}>
            {secteurs.map((s) => (
              <CarteSecteur
                key={s.titre}
                titre={s.titre}
                description={s.description}
                href={s.href}
                imageUrl={s.image}
              />
            ))}
          </div>

          <div className="flex flex-col justify-between flex-1 bg-vert-500 rounded-carte p-10">
            <div className="flex flex-col gap-5">
              <span className="text-label font-medium text-vert-100">
                Distributeur CHR indépendant depuis 25 ans
              </span>
              <h1
                className="font-semibold text-blanc"
                style={{ fontSize: 56, lineHeight: "110%", letterSpacing: "-0.01em" }}
              >
                Équipement et consommables pour les pros de la restauration
              </h1>
              <div className="flex flex-col gap-3 text-corps-l text-vert-100">
                <p>Nous sommes le partenaire de confiance des hôtels, restaurants, traiteurs et bars.</p>
                <p>Avec +2 000 références, nous vous livrons partout en France et vous équipons de tout ce dont vous avez besoin.</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Bouton variante="cta" href="#" pleineLargeur>
                Créer un compte
              </Bouton>
              <div className="flex justify-center">
                <BoutonConnexionHero />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau compte */}
      <BandeauCompte
        fond="vert"
        titre="Rejoignez nos +1 500 clients professionnels"
        href="#"
      />

      {/* Nos sélections */}
      <section className="bg-creme-100 rounded-bloc px-12 py-10 flex flex-col gap-8">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-titre-01 font-semibold text-encre">Nos sélections</h2>
            <p className="text-corps-l text-encre-secondaire">
              Des produits choisis pour les temps forts de votre saison.
            </p>
          </div>
          <Bouton variante="03" href="#">Toutes les sélections →</Bouton>
        </div>

        <div className="flex gap-4" style={{ height: 600 }}>
          <CarteSelection
            taille="grande"
            surtitre="Fêtes de fin d'année"
            titre="Prêts pour Noël"
            description="Vaisselle de fête, nappage et emballages traiteur pour vos menus de fin d'année."
            href="#"
          />
          <div className="flex flex-col gap-4 flex-1">
            <CarteSelection
              taille="petite"
              surtitre="Nouveautés"
              titre="Nouveautés vaisselle"
              description="Les assiettes, verres et plats arrivés cette saison."
              href="#"
            />
            <CarteSelection
              taille="petite"
              surtitre="Collection"
              titre="Collection hôtellerie"
              description="Accueil, room service et petit-déjeuner : l'essentiel pour vos chambres."
              href="#"
            />
          </div>
        </div>
      </section>

      {/* Univers produits */}
      <section className="bg-creme-100 rounded-bloc px-12 py-10 flex flex-col gap-8">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-titre-01 font-semibold text-encre">Univers produits</h2>
            <p className="text-corps-l text-encre-secondaire">
              Plus de 2 000 références, classées comme dans votre réserve.
            </p>
          </div>
          <Bouton variante="03" href="/catalogue">Tout le catalogue →</Bouton>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {univers.map((u) => (
            <CarteUnivers
              key={u.titre}
              titre={u.titre}
              sousTitre={u.sousTitre}
              href={u.href}
              imageUrl={u.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
