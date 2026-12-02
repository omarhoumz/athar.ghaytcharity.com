export default {
  meta: {
    title:
      'Une goutte qui change des vies | Initiative Athar, association Ghayt',
    description:
      'Aidez à creuser un nouveau puits pour le douar de Toughza, à Zagora (Maroc), avant le 25 décembre. Une campagne de l’Initiative Athar de l’association Ghayt.',
    descriptionEnded:
      'La campagne de l’Initiative Athar pour creuser un nouveau puits au douar de Toughza, à Zagora (Maroc), s’est terminée le 25 décembre. Merci à toutes celles et ceux qui ont donné.',
    ogTitle: 'Une goutte qui change des vies | Initiative Athar',
    siteName: 'Association caritative Ghayt',
    aboutTitle: 'Qui sommes-nous | Association caritative Ghayt',
    aboutDescription:
      'Découvrez l’association Ghayt pour les œuvres sociales : statut juridique, équipe et projets passés.',
  },
  skip: 'Aller au contenu',
  logo: 'Initiative Athar, accueil',
  languages: 'Langue',
  nav: {
    home: 'Accueil',
    campaign: 'La campagne',
    project: 'Le projet',
    about: 'Qui sommes-nous',
    contact: 'Contact',
  },
  menu: { open: 'Ouvrir le menu', close: 'Fermer le menu' },
  cta: 'Faire un don',
  currency: 'MAD',

  hero: {
    title: 'Une goutte qui change des vies',
    text: 'Au douar de Toughza, dans la province de Zagora, les familles peuvent attendre jusqu’à deux ou trois jours pour remplir leurs bidons à un puits qui ne suffit pas. Aidez-nous à creuser un nouveau puits, source d’eau durable.',
    cta: 'Faire un don',
  },

  progress: {
    aria: 'Avancement de la campagne',
    raised: 'Collectés :',
    of: 'sur',
    goal: 'Objectif :',
    remaining: 'Reste à collecter :',
    updated: (date) => `Mis à jour le ${date}`,
    until: (date) => `La campagne se poursuit jusqu’au ${date}`,
    ended: (date) =>
      `La campagne s’est terminée le ${date}. Merci à toutes celles et ceux qui ont donné`,
    reached: 'Objectif atteint, merci !',
    daysLeft: (n) =>
      n === 0
        ? 'Dernier jour aujourd’hui'
        : n === 1
          ? 'Plus qu’1 jour'
          : `Plus que ${n} jours`,
    donors:
      'De nombreux dons, petits et grands, de personnes comme vous nous ont menés jusqu’ici',
  },

  status: {
    title: 'Que se passe-t-il aujourd’hui ?',
    text: 'À Toughza, un douar de la commune de Tamezmoute (province de Zagora) visité par les bénévoles de l’Initiative Athar, 120 familles dépendent d’un seul puits au débit faible, et le point d’eau en est éloigné. En automne et en hiver, sa pompe ne fonctionne que 45 minutes par jour ; en été, 45 minutes, puis elle s’arrête jusqu’à deux ou trois jours. Chaque famille ne peut remplir que 10 bidons de 5 litres par jour (50 litres), et peut attendre jusqu’à deux ou trois jours son tour.',
    quote:
      '« Il y a des dizaines de bidons pour chaque famille, chaque foyer… ils attendent d’un jour jusqu’à deux jours. »',
    cite: '— Un bénévole de l’Initiative Athar pendant la visite (traduit de la darija)',
    conclusion:
      'La solution est claire : un nouveau puits. Et l’occasion est entre nos mains aujourd’hui.',
    imgAlt: 'Des habitants remplissent des bidons d’eau au point d’eau',
  },

  project: {
    title: 'Ce que nous voulons accomplir',
    text: 'Avec cette campagne, nous voulons creuser un nouveau puits profond à Toughza, pour soulager le puits actuel et offrir au douar une source d’eau durable et suffisante.',
    whyTitle: 'Pourquoi maintenant ?',
    why: [
      'Parce que le puits actuel ne suffit pas, et que les familles peuvent attendre jusqu’à deux ou trois jours leur tour',
      'Parce que les habitants sont prêts à contribuer à la réussite du projet',
      'Parce que chaque retard prolonge la souffrance',
    ],
    goalTitle: 'Notre objectif',
    goalText:
      'Offrir aux villages touchés une source d’eau potable durable et sûre, qui change leur vie en profondeur et leur rend leur dignité.',
    imgAlt: 'Station de pompage solaire près du site du projet',
  },

  costs: {
    badge: 'Où va votre don',
    title: 'Ce dont le nouveau puits a besoin',
    text: 'Les panneaux solaires et le réservoir existent déjà au douar. Vos dons financent ce qui manque : le forage, la pompe et les tuyaux. Le reste va à des paniers alimentaires.',
    diagramLabel:
      'Schéma du puits : un forage de 260 mètres jusqu’à la nappe, une pompe au fond, et des tuyaux qui mènent l’eau vers le réservoir existant puis vers les sqayas du douar, grâce aux panneaux solaires existants.',
    siting:
      'L’emplacement du forage a été choisi par un technicien à l’aide d’instruments modernes et de données hydrogéologiques, puis confirmé par la méthode traditionnelle.',
    depth: '260 m',
    items: {
      drilling: 'Forage du puits',
      drillingDetail: (m, p) => `${m} m × ${p} MAD le mètre`,
      pump: 'Pompe',
      pipes: 'Tuyaux et autres équipements',
      solar: 'Panneaux solaires',
      tank: 'Réservoir',
      sqayas: 'Sqayas (fontaines publiques)',
      qofaf: 'Paniers alimentaires (qoffa)',
      qofafDetail: 'Le reste de l’objectif',
    },
    total: 'Total',
    existing: 'Déjà en place',
    perMeter: (p) => `${p} MAD = un mètre de forage`,
    perMeterText:
      'Chaque don, quel que soit son montant, rapproche l’eau de la surface.',
    cta: 'Financer un mètre du puits',
  },

  video: {
    badge: 'Vidéo de la campagne',
    title: 'Voyez le chemin, ressentez le besoin',
    text: 'Dans cette vidéo, un bénévole de l’Initiative Athar nous emmène au douar : un seul point d’eau, un puits qui ne suffit pas, et des familles qui attendent leur tour pour remplir leurs bidons. De la voix du réel naît la volonté de changer.',
    cta: 'Regardez, partagez, donnez',
    play: 'Lire la vidéo de la campagne',
  },

  donate: {
    badge: 'Faire un don',
    title: 'Le moment est venu d’agir',
    text: 'Chaque dirham nous rapproche de la première goutte d’eau. Aidez à financer un nouveau puits qui mettra fin aux difficultés de 120 familles à Toughza. Pas besoin de miracles, juste de la volonté… et de votre soutien.',
    bankTitle: 'Coordonnées bancaires',
    fields: {
      name: 'Titulaire :',
      account: 'Numéro de compte :',
      bank: 'Banque :',
      code: 'Code banque :',
      iban: 'IBAN :',
      swift: 'SWIFT / BIC :',
      reference: 'Motif du virement :',
    },
    abroad: 'Vous donnez depuis l’étranger ? Utilisez l’IBAN et le code SWIFT.',
    copy: 'Copier',
    copied: 'Copié',
    copyLabel: (label) => `Copier ${label}`,
    receipt: 'Envoyer votre reçu de virement sur WhatsApp',
    receiptMessage:
      'Bonjour, j’ai fait un virement pour le forage du puits. Voici mon reçu :',
    media: 'Je veux soutenir la campagne dans les médias',
    other: 'Je veux contribuer autrement',
    share: 'Partager la campagne avec vos amis',
    linkCopied: 'Lien copié',
  },

  impact: {
    badge: 'Notre impact',
    title: 'Comment un seul puits peut-il tout changer ?',
    text: 'Une source d’eau durable change complètement la vie des gens : la santé, l’éducation, la dignité.',
    cards: [
      {
        title: 'Une meilleure santé',
        text: 'L’eau propre réduit les maladies hydriques et protège enfants et femmes des effets de la sécheresse et du manque d’hygiène, pour la santé de toute la communauté.',
      },
      {
        title: 'L’éducation',
        text: 'Quand les enfants ne passent plus de longues heures à chercher de l’eau, ils peuvent se concentrer sur l’école et bâtir un meilleur avenir pour eux et leur famille.',
      },
      {
        title: 'Une communauté plus forte',
        text: 'L’eau ne fait pas que désaltérer, elle fait vivre. Elle permet de cultiver et d’élever du bétail, et renforce l’autonomie et l’économie locale.',
      },
    ],
  },

  partners: {
    badge: 'Partenaires',
    title: 'Nos amis et partenaires',
    text: 'Ils nous font confiance',
  },

  aboutSection: {
    badge: 'Qui sommes-nous',
    title: 'L’association caritative Ghayt',
    p1: 'L’association Ghayt pour les œuvres sociales est une initiative humanitaire marocaine qui améliore les conditions de vie en milieu rural par des projets durables dans l’eau, la santé et l’éducation.',
    p2: 'Notre campagne actuelle pour creuser un puits à Toughza naît de notre engagement pour le droit de tous à une eau propre.',
    quote:
      'Parce que l’eau, c’est la vie… et nous croyons que chacun y a droit.',
    follow: 'Suivez nos actions :',
    more: 'En savoir plus sur l’association',
  },

  aboutPage: {
    badge: 'Qui sommes-nous',
    title: 'Association Ghayt pour les œuvres sociales',
    intro:
      'Une initiative humanitaire marocaine qui améliore les conditions de vie en milieu rural par des projets durables dans l’eau, la santé et l’éducation.',
    legalTitle: 'Statut juridique',
    legal: {
      name: 'Nom légal',
      status: 'Statut',
      registration: 'Numéro d’enregistrement',
      founded: 'Création',
      seat: 'Siège',
    },
    teamTitle: 'Notre équipe',
    projectsTitle: 'Projets passés',
    back: 'Retour à la campagne',
    website: 'Visiter le site de l’association',
    imgAlt: 'Des bénévoles de l’association lors d’une initiative',
    pending: 'Bientôt',
  },

  footer: {
    orgTitle: 'Association Ghayt',
    orgText:
      'Une initiative humanitaire marocaine qui améliore la vie en milieu rural par des projets durables.',
    contactTitle: 'Nous contacter',
    email: 'E-mail :',
    phone: 'Téléphone / WhatsApp :',
    quickTitle: 'Liens rapides',
    quick: {
      about: 'Qui sommes-nous',
      share: 'Partager la campagne',
      contact: 'Contact',
    },
    shareTitle: 'Aidez à diffuser la campagne :',
    rights: (year) =>
      `© ${year} Association caritative Ghayt. Tous droits réservés.`,
  },

  share: {
    title: 'Une goutte qui change des vies | Initiative Athar',
    text: 'Aidez à creuser un nouveau puits pour le douar de Toughza (Zagora, Maroc) avant le 25 décembre.',
    textEnded:
      'La campagne pour creuser un nouveau puits au douar de Toughza (Zagora, Maroc) s’est terminée le 25 décembre. Merci à toutes celles et ceux qui ont donné.',
    via: (name) => `Partager sur ${name}`,
    copyLink: 'Copier le lien de la campagne',
    linkCopied: 'Lien copié',
  },
}
