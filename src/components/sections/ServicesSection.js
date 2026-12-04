import Image from 'next/image'

export default function ShootingSection() {
  const shootingTypes = [
    {
      title: "Mariage",
      description: "Deux offres : civil/religieux ou pack complet.",
      image: "/mariage/DF_Mariage.jpeg",
      duration: "Selon formule",
      price: "À partir de 750€ (civil/religieux) / 1500€ (pack complet)",
      link: "/services#mariage"
    },
    {
      title: "Séance Couple", 
      description: "Séance photo en duo, lieu au choix du couple.",
      image: "/couple/DFC_7731.jpg",
      duration: "À partir de 1h",
      price: "200€ / h",
      link: "/services#seance-couple"
    },
    {
      title: "Portrait Individuel",
      description: "Portrait artistique ou corporate, pour book ou réseaux sociaux.",
      image: "/portraits/DFS_0359.jpg",
      duration: "À partir de 1h",
      price: "175€ / h (1 photo 20x30) | Corporate : 200€ / h",
      link: "/services#portrait-individuel"
    },
    {
      title: "Famille & Maternité",
      description: "Séance sur devis uniquement.",
      image: "/pregnancy/Didier_FLAGEUL_Photography_photographe-grossesse-shooting-soisy-sur-seine-essonne_france_nb_1.jpg",
      duration: "Sur devis",
      price: "Sur devis",
      link: "/services#famille-maternite"
    }
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Titre de section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-8" 
              style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>
            Mes prestations
          </h2>
          <div className="w-24 h-px bg-slate-300 mx-auto mb-8"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-light">
            Chaque séance photo est unique et personnalisée selon vos envies et votre personnalité. 
            Découvrez mes différentes propositions de shooting.
          </p>
        </div>

        {/* Grille des prestations en ligne */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {shootingTypes.map((shooting, index) => (
            <div 
              key={index}
              className="group cursor-pointer bg-white border-r border-slate-200 last:border-r-0 hover:bg-gray-50 transition-all duration-500 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-80">
                <Image
                  src={shooting.image}
                  alt={shooting.title}
                  width={400}
                  height={320}
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 400px"
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105${shooting.title === 'Séance Couple' ? ' object-[center_5%]' : ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              {/* Contenu */}
              <div className="p-8 text-center space-y-4 flex flex-col flex-1">
                <h3 className="text-xl font-light text-slate-800 tracking-wide">
                  {shooting.title}
                </h3>
                <div className="w-12 h-px bg-slate-300 mx-auto"></div>
                <p className="text-sm text-slate-600 leading-relaxed font-light">
                  {shooting.description}
                </p>
                <div className="space-y-2 pt-4">
                  {shooting.title !== "Famille & Maternité" && (
                    <>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        Durée : {shooting.duration}
                      </p>
                      <p className="text-sm font-light text-slate-700">
                        {shooting.price}
                      </p>
                    </>
                  )}
                </div>
                <div className="pt-6 mt-auto">
                  <a 
                    href={shooting.link}
                    className="text-xs uppercase tracking-[0.15em] text-slate-800 border-b border-slate-800 pb-1 hover:text-slate-600 hover:border-slate-600 transition-colors duration-300"
                  >
                    En savoir plus
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bas de section */}
        <div className="text-center mt-20">
          <a href="/services" className="inline-block bg-slate-800 text-white px-12 py-4 uppercase tracking-[0.15em] text-sm font-light hover:bg-slate-700 border border-slate-800 transition-all duration-500">
            Voir tous les services
          </a>
        </div>
      </div>
    </section>
  )
}
