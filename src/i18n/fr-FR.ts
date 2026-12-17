export default {
  iso: {
    'fr-FR': 'Français',
    'en-GB': 'English',
  },
  Date: {
    days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    daySuffix: ['er'],
    defaultDaySuffix: '',
  },
  Achievements: {
    title: 'Succès',
    resetAchievement: 'Réinitialiser le succès "{0}"',
    resetProjectAchievements: 'Réinitialiser les succès du projet "{0}"',
  },
  Header: {
    myProfilOnLinkedIn: 'Consulter mon profil LinkedIn',
    myProfilOnMalt: 'Consulter mon profil Malt',
    myProfilOnGitHub: 'Consulter mon GitHub',
    backButton: 'Retour',
  },
  Home: {
    headerTitle: 'Bienvenue dans ma galaxie !',
    menu: {
      title: 'Choisissez une destination',
      portfolioBtn: 'Portfolio dév FullStack',
      collaborationBtn: 'Collaboration',
      animationsBtn: 'Animations intéractives',
      commentBtn: 'Laisser un commentaire',
    },
  },
  Animations: {
    title: 'Animations intéractives',
    galaxy: {
      title: 'La galaxie',
      btn: 'Galaxie',
      desc: 'Celle-ci prend la forme d\'une spirale, mais il existe également des galaxies elliptiques ou irrégulières. Elles sont principalement composées d\'étoiles, de gaz et de poussières, le tout baignant dans un vaste halo de matière noire. Leur population d\'étoiles peut se compter en centaines de milliards. Leur diamètre atteint souvent plusieurs centaines de milliers d\'années-lumière, voire davantage pour les plus grandes.',
    },
    blackHole: {
      title: 'Le trou noir',
      btn: 'Trou noir',
      desc: 'Celui-ci présente un disque d\'accrétion, mais tous les trous noirs n\'en possèdent pas, les rendant particulièrement difficiles à détecter. En son centre se trouverait une singularité, une région où la densité et la courbure de l\'espace-temps deviennent théoriquement infinies. La sphère noire qui l\'entoure constitue une frontière immatérielle appelée horizon des événements. Une fois franchie, les notions d\'espace et de temps s\'inversent.',
    },
    pulsar: {
      title: 'Le pulsar',
      btn: 'Pulsar',
      desc: 'Les pulsars sont des étoiles à neutrons, vestiges d\'étoiles massives ayant explosé en supernova. Extrêmement denses, ils possèdent un champ magnétique colossal et tournent sur eux-mêmes à une vitesse vertigineuse. Ils émettent des faisceaux de rayonnement depuis leurs pôles magnétiques. Lorsque ces faisceaux balaient notre ligne de visée, nous percevons des impulsions régulières, semblables à celles d\'un phare cosmique. Leur remarquable régularité en fait de véritables horloges naturelles.',
    },
    solarSystem: {
      title: 'Le système solaire',
      btn: 'Système solaire',
      desc: 'Celui-ci n\'est évidemment pas à l\'échelle, sans quoi il serait pratiquement impossible d\'y distinguer les planètes. On représente souvent le système solaire à plat, mais son orbite autour du centre de notre galaxie suit une trajectoire légèrement ondulée. Un tour complet lui prend environ 225 à 250 millions d\'années. Depuis sa formation, il aurait effectué une vingtaine de révolutions galactiques.',
    },
    binarySystem: {
      title: 'Système d\'étoiles binaire',
      btn: 'Système binaire',
      desc: 'Les systèmes multiples sont très répandus : les étoiles naissent souvent au sein de groupes issus d\'un même nuage de gaz et de poussières. Certaines se forment en duo, d\'autres en systèmes triples ou encore plus complexes. Dans un système binaire, deux étoiles orbitent autour d\'un centre de gravité commun. Notre Soleil, lui, est une étoile solitaire, ce qui le distingue d\'une grande partie des étoiles de la Voie lactée.',
    },
  },
  Hero: {
    hello: 'Bonjour',
    iam: 'Moi c’est Matthieu',
    jobName: 'Développeur FullStack',
    youGetAProject: 'Besoin d’une app complexe ?',
    aboutMe: 'À propos de moi...',
    aboutMeParagraph: 'Développeur JS senior, spécialisé dans les apps interactives et systèmes complexes, je livre des solutions performantes et évolutives.',
    numbers: {
      yearOfExperiences: 'Années\nd’expérience',
      accomplishedMissions: 'Missions\nlongues réalisées',
    },
  },
  Project: {
    tryIt: 'Essayer',
    tryProject: 'Essayer {0}',
    showOnGitHub: 'Voir le projet {0} sur GitHub',
    technologies: 'Technologies',
    deployment: 'Déploiement',
    tools: 'Outils',
    GravitySimulation: {
      regenerate: 'Redémarrer',
      showQuadTree: 'Afficher le QuadTree',
      hideQuadTree: 'Masquer le QuadTree',
      trackCenterOfMass: 'Suivre le centre de masse',
      untrackCenterOfMass: 'Ne plus suivre le centre de masse',
      start: 'Démarrer',
    },
  },
  Page: {
    backToPresentation: 'Revenir à la présentation',
    previousProject: 'Projet précédent',
    nextProject: 'Project suivant',
  },
  AxiosErrors: {
    RecaptchaV3: {
      MISSING_TOKEN_ERROR: 'Le token ReCaptcha V3 est manquant.',
      INVALID_TOKEN_ERROR: 'Le token Recaptcha V3 est invalide.',
      INVALID_ACTION_ERROR: 'L’action ReCaptcha V3 est invalide.',
      SUSPICIOUS_ACTIVITY_ERROR: 'ReCaptcha V3 a détecté une activité suspecte.',
    },
    YupValidation: {
      NO_MATCHING_SCHEMA_ERROR: 'La validation a échouée : aucun schéma valide.',
      MANDATORY_FIELD_ERROR: 'Ce champs est obligatoire.',
      EMAIL_FORMAT_ERROR: 'Adresse email invalide.',
      MAXIMUM_FIELD_LENGTH_ERROR: 'Limite de caractères dépassée.',
      UNKNOWN_DOCUMENT_VARIANT_ERROR: 'Ce modèle de CV n\'est pas pris en  charge.',
    },
    CustomValidation: {
      INVALID_REQUEST_TYPE_ERROR: 'Ce type de demande n’est pas pris en charge.',
      REQUEST_CREATION_ERROR: 'Votre demande n’a pas pu aboutir en raison d’une erreur serveur.',
      INVALID_EMAIL_ERROR: 'L’adresse email saisie n’est pas une adresse email professionnelle.',
      DUPLICATED_ERROR: 'Une demande de ce type est déjà en cours pour cette société.',
      BLACKLISTED_COMPAGNY_ERROR: 'Cette société est sur liste noire.',
    },
  },
  Collaboration: {
    title: 'Collaboration',
    nav: {
      contractTypes: 'Types de contrat',
      receiveCv: 'Recevoir mon CV',
      contactMe: 'Me contacter',
    },
    panels: {
      tag: {
        favorite: 'Préféré',
        possible: 'Envisageable',
      },
      form: {
        mandatoryFields: 'Champs obligatoires',
        fields: {
          lastName: {
            label: 'Nom',
            placeholder: 'Votre nom',
          },
          firstName: {
            label: 'Prénom',
            placeholder: 'Votre prénom',
          },
          email: {
            label: 'Email professionnelle',
            placeholder: 'Ex: prenom.nom{at}entreprise.fr',
          },
          message: {
            label: 'Raison de votre demande',
            placeholder: 'Détails de votre demande, de la mission ou de la collaboration souhaitée.',
          },
          variant: {
            label: 'Modèle de CV',
            options: {
              generic: 'CV générique',
              frontendGeneric: 'CV Développeur Front-End',
              frontendVue: 'CV Développeur Front-End Vue.js',
              frontendReact: 'CV Développeur Front-End React.js',
              fullstackVueNodeNest: 'CV Développeur FullStack Vue.js / NestJS / TypeScript',
              backendNodeNest: 'CV Développeur Back-End NestJS / TypeScript',
            },
          },
          appealMessage: {
            label: 'Faire appel de cette décision',
            placeholder: 'Expliquez pourquoi vous pensez que cette décision devrait être reconsidérée...',
          },
          sendSkillsPortfolio: {
            label: 'Joindre le dossier de compétences en plus du CV',
          },
          nextUpdateSubscription: {
            label: 'Je souhaite recevoir la prochaine mise à jour de ce document, lors de sa publication, sans avoir à effectuer une nouvelle demande. | Je souhaite recevoir la prochaine mise à jour de ces documents, lors de leur publication, sans avoir à effectuer une nouvelle demande.',
          },
        },
        consentWarning: 'Cette autorisation est ponctuelle et ne constitue pas un abonnement. Elle ne vaut que pour la prochaine mise à jour du document. | Cette autorisation est ponctuelle et ne constitue pas un abonnement. Elle ne vaut que pour la prochaine mise à jour des documents.',
        submit: {
          label: 'Envoyer la demande',
          portfolio: 'Retour au Portfolio',
          retry: 'Retour au formulaire',
          appeal: 'Envoyer la demande d’appel',
        },
        submitWarning: 'L’envoi de ce formulaire ne garantit pas la transmission du document. | L’envoi de ce formulaire ne garantit pas la transmission des documents.',
      },
      contractTypes: {
        freelance: {
          title: 'Freelance',
          description: 'Une collaboration basée sur l’expertise et la confiance',
          paragraphs: [
            'Le freelance vend une expertise et une prestation, pas une présence ni un nombre d’heures de disponibilité.',
            'Le cadre de la mission, les objectifs, les responsabilités, les modalités d’intervention et les conditions tarifaires sont définis conjointement.',
            'La présence sur site, les horaires imposés ou toute autre contrainte organisationnelle ne constituent pas intrinsèquement la prestation vendue et doivent faire l’objet d’une discussion et d’un accord préalable.',
          ],
        },
        cdi: {
          title: 'Salariat · CDI',
          description: 'Une opportunité qui fait sens',
          paragraphs: [
            'Le salariat n’est pas mon mode de collaboration privilégié, mais je reste ouvert aux opportunités en CDI.',
            'Une entreprise, ses valeurs, son environnement de travail, son management, les missions proposées et les perspectives d’évolution sont autant de critères qui peuvent faire la différence.',
            'Je privilégie avant tout une collaboration dans laquelle les attentes de chacun sont alignées et où je peux apporter une réelle valeur ajoutée.',
          ],
        },
      },
      receiveCv: {
        title: 'Recevoir mon CV',
        quotes: [
          'Mon CV contient des informations personnelles et professionnelles que je ne souhaite pas diffuser librement.',
          'Sa transmission est donc soumise à une demande préalable, afin de connaître l’identité et l’entreprise du destinataire.',
          'Chaque demande est examinée individuellement.',
        ],
      },
      receiveCvSuccess: {
        title: 'Votre demande a bien été transmise !',
        subtitle: 'Et maintenant ?',
        quote: {
          text1: 'Je vais recevoir une notification de votre demande et décider si je souhaite donner suite.',
          text2: 'Votre demande sera examinée individuellement. Un formulaire envoyé ne garantit pas la transmission de mon CV.',
          decision: {
            accepted: {
              strong: 'Demande acceptée :',
              text: '{strong} vous recevrez mon CV par email.',
            },
            rejected: {
              strong: 'Demande refusée :',
              text: '{strong} vous recevrez un email précisant mon refus ainsi que sa raison.',
            },
          },
        },
        appealQuote: {
          text1: 'Je vais recevoir une notification de votre demande et décider si je souhaite donner suite.',
          text2: 'Dans les deux cas, vous recevrez un email précisant ma décision ainsi que sa raison.',
          text3: 'Votre demande sera examinée individuellement.',
          decision: {
            accepted: {
              strong: 'Demande acceptée :',
              text: '{strong} votre société sera retirée de ma liste noire.',
            },
            rejected: {
              strong: 'Demande refusée :',
              text: '{strong} votre société restera sur ma liste noire.',
            },
          },
        },
      },
      receiveCvError: {
        title: 'Aïe ! Un problème est survenu !',
        subtitle: 'Votre demande a été automatiquement refusée.',
        quote: 'Mon système a refusé votre demande pour cette raison : | Mon système a refusé votre demande pour ces raisons :',
      },
      receiveCvBlacklisted: {
        title: 'Aïe ! Cette société est blacklistée !',
        subtitle: 'Votre société fait actuellement partie de ma liste de sociétés avec lesquelles je ne souhaite pas collaborer.',
        reasonTitle: 'Motifs retenus',
        cannotAppeal: {
          title: 'Malheureusement, vous ne pouvez pas faire appel de cette décision.',
          quote: {
            line1: 'Pour moi, la confiance est semblable à un objet en orbite autour d’un trou noir.',
            line2: 'Plus on s’approche, plus il est difficile de s’en échapper. Et une fois qu’on est tombé dedans, il est impossible d’en sortir.',
            line3: 'Votre société est tombée dedans. {line4}',
            line4: 'Il est donc déjà trop tard.',
          },
        },
        canAppeal: {
          title: 'Si vous estimez que cette décision mérite d’être reconsidérée, vous pouvez me soumettre un recours. Chaque recours sera étudié individuellement.',
          orbitWarning: 'Ma confiance en votre société s\'est érodée… mais tout n\'est pas perdu.',
          quote: 'Tout le monde n’a pas droit à une seconde chance. Vous, si. Alors pensez à saisir la vôtre.',
        },
      },
    },
  },
};
