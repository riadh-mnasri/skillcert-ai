import type { Certification } from "@/content/types";

// Aligné sur le guide officiel « Claude Certified Associate – Foundations » v1.1,
// en vigueur depuis le 7 décembre 2026 (code d'examen CCAO-F).
const certification: Certification = {
  slug: "anthropic-claude-certified-associate",
  providerId: "anthropic",
  code: "CCAO-F",
  name: "Claude Certified Associate – Foundations",
  level: "Associate",
  tagline:
    "Utilisez Claude au travail avec méthode : demandes précises, sorties vérifiées, bons outils, workflows reproductibles et usage responsable.",
  description:
    "Cette préparation suit le guide officiel de la certification Claude Certified Associate – Foundations (CCAO-F), version 1.1 en vigueur depuis le 7 décembre 2026. L'examen s'adresse aux professionnels qui utilisent Claude comme outil de travail principal (opérations, marketing, gestion de projet, RH, communication, enseignement, conseil) et vérifie six compétences : formuler une tâche, évaluer une sortie, choisir la capacité et le modèle, concevoir un workflow, configurer Projects et sources, et appliquer les règles de protection des données et d'usage responsable. Aucune connaissance de l'API n'est demandée : tout se passe dans claude.ai (web, desktop ou mobile).",
  officialUrl:
    "https://anthropic-partners.skilljar.com/claude-certified-associate-foundations-certification",
  format: {
    questionCount: 70,
    durationMinutes: 120,
    passingScore: "720 sur une échelle de 100 à 1 000 (60 questions notées, 10 non notées)",
    price: "99 USD (Claude Partner Network)",
    deliveryMode: "Examen surveillé via Pearson VUE, en ligne (OnVUE) ou en centre ; en anglais ou en japonais",
    isOfficialCertification: true,
  },
  domains: [
    {
      id: "definition-tache",
      title: "Définition de tâche et prompts",
      weightPercent: 15,
      summary:
        "Transformer un objectif métier en demande complète, découper les livrables trop larges et diagnostiquer un prompt qui donne un résultat décevant.",
    },
    {
      id: "evaluation-sorties",
      title: "Évaluation des sorties et contrôle qualité",
      weightPercent: 20,
      summary:
        "Juger si une sortie est prête à l'emploi, détecter les hallucinations, adapter la profondeur de relecture à l'enjeu et choisir le bon format pour le destinataire.",
    },
    {
      id: "choix-capacite-modele",
      title: "Choix de la capacité, du modèle et du contexte",
      weightPercent: 15,
      summary:
        "Choisir entre chat, Projects, Artifacts, recherche, analyse par exécution de code, Skills, connecteurs et mémoire, puis le niveau de modèle et d'effort, et gérer le contexte des travaux longs.",
    },
    {
      id: "workflows",
      title: "Conception de workflows et intégration",
      weightPercent: 18,
      summary:
        "Répartir les étapes entre Claude et les personnes, éviter la sur-délégation, rendre une tâche récurrente reproductible et expliquer honnêtement ce que Claude peut faire.",
    },
    {
      id: "configuration-connaissances",
      title: "Configuration et gestion des connaissances",
      weightPercent: 15,
      summary:
        "Configurer un Project (instructions, sources, Skills, mémoire), gérer connecteurs et téléversements, écrire des instructions durables et diagnostiquer une configuration qui se dégrade.",
    },
    {
      id: "usage-responsable",
      title: "Usage responsable, protection des données et gouvernance",
      weightPercent: 17,
      summary:
        "Évaluer si un cas d'usage est approprié, protéger les données sensibles, contrôler les Skills et connecteurs tiers et distinguer un manque de politique d'un manque de formation.",
    },
  ],
  modules: [
    {
      slug: "formuler-une-tache",
      domainId: "definition-tache",
      title: "Formuler une tâche que Claude peut réussir du premier coup",
      readMinutes: 9,
      summary:
        "Ce module montre comment passer d'un objectif métier à une demande complète, comment découper un livrable trop large et comment trouver la cause d'un prompt qui déçoit.",
      keyPoints: [
        "Une bonne demande précise le rôle, le contexte, la tâche, le public, les contraintes et le format de sortie.",
        "Claude ne connaît ni votre entreprise, ni vos clients, ni vos décisions passées : ce contexte doit être fourni.",
        "Un livrable large se découpe en étapes, avec un point de validation entre chaque étape.",
        "Un prompt décevant s'explique presque toujours par un manque de contexte, une consigne ambiguë, une contrainte absente ou une mauvaise stratégie.",
        "Quand la conversation est encombrée de versions contradictoires, il vaut mieux repartir d'un fil neuf avec une demande propre.",
      ],
      sections: [
        {
          heading: "Les éléments d'une demande complète",
          body: "Une demande efficace répond aux questions qu'un collègue poserait avant de commencer : pour qui, dans quel but, avec quelles informations, sous quelles contraintes et sous quelle forme. Concrètement, on indique le rôle attendu (par exemple « responsable communication interne »), le contexte (l'entreprise, la situation, ce qui a déjà été décidé), la tâche précise, le public visé, les contraintes (longueur, ton, éléments interdits) et le format (tableau, e-mail, plan en points). Le point le plus souvent oublié est le contexte que Claude n'a pas par défaut : chiffres internes, noms de produits, règles maison. Sans lui, la réponse reste générique, même avec le meilleur modèle.",
        },
        {
          heading: "Découper et séquencer",
          body: "Un livrable qui mélange plusieurs sous-produits (un plan, un budget, un support de présentation) donne de meilleurs résultats en plusieurs étapes. On produit d'abord la base (le plan), on la valide, puis on s'en sert pour la suite. Chaque étape a son point de contrôle : une erreur repérée tôt ne se propage pas. La stratégie dépend du type de tâche : des exemples pour imposer un format, des critères explicites pour une évaluation, des sources fournies pour une synthèse. Dans un Project, les étapes successives partagent les mêmes instructions et sources, ce qui évite de tout répéter.",
        },
        {
          heading: "Diagnostiquer un prompt qui déçoit",
          body: "Avant de réécrire, on cherche la cause. Une réponse générique signale un manque de contexte. Une réponse qui part dans une mauvaise direction signale une consigne ambiguë. Une réponse trop longue ou au mauvais ton signale une contrainte absente. Une réponse inadaptée malgré une demande claire signale une mauvaise stratégie (par exemple demander un calcul exact en texte au lieu d'utiliser l'exécution de code). Si plusieurs itérations ont accumulé des consignes qui se contredisent, mieux vaut repartir d'une nouvelle conversation en reprenant seulement les décisions retenues.",
        },
      ],
    },
    {
      slug: "verifier-les-sorties",
      domainId: "evaluation-sorties",
      title: "Vérifier une sortie avant de l'utiliser",
      readMinutes: 10,
      summary:
        "Ce module couvre l'évaluation d'une sortie par rapport à ses exigences, la détection des hallucinations, la profondeur de relecture selon l'enjeu et le choix du format adapté au destinataire.",
      keyPoints: [
        "Chaque sortie se classe : prête à l'emploi, à réviser, ou à faire corriger par une personne.",
        "Une citation précise et affirmée peut être inventée : seule l'ouverture de la source la confirme.",
        "La profondeur de relecture dépend de la conséquence d'une erreur : un brouillon interne n'appelle pas la même vérification qu'un document envoyé à un régulateur.",
        "Un chiffre qui doit être exact se calcule avec l'analyse par exécution de code, pas dans le texte.",
        "Une sortie exacte peut rester inadaptée : format et niveau de détail se choisissent selon le lecteur.",
      ],
      sections: [
        {
          heading: "Juger l'adéquation",
          body: "On compare la sortie aux exigences de départ, aux sources fournies et aux standards du métier. La question n'est pas « est-ce bien écrit ? » mais « est-ce juste, complet, pertinent et utilisable pour cet usage ? ». On termine par un statut explicite : prête, à réviser (Claude peut corriger avec une consigne précise) ou à corriger par une personne (le défaut demande une expertise ou une information que Claude n'a pas). La responsabilité du travail assisté par IA reste à la personne qui l'utilise.",
        },
        {
          heading: "Repérer les hallucinations",
          body: "Les signaux d'alerte sont les détails très précis et non sourcés (un auteur, une revue et une année pour une étude), les chiffres affirmés sans origine, les incohérences internes et les biais. Les techniques de vérification sont simples : ouvrir la source citée et vérifier qu'elle dit bien cela, recouper avec une source indépendante, demander à Claude d'indiquer d'où vient chaque affirmation. Une affirmation non sourcée ne bénéficie pas de la fiabilité des autres affirmations du même document.",
        },
        {
          heading: "Relecture, escalade et format",
          body: "Plus l'erreur coûterait cher, plus la relecture est profonde : une note interne se relit vite, une communication externe, un document juridique ou financier passe par une vérification complète et une validation humaine identifiée. Ensuite, on adapte la sortie à son destinataire : une page de décisions pour une direction, des données structurées pour un tableur, un artifact pour un document réutilisable, un résultat de code pour un calcul exact, un document produit par une Skill pour respecter une charte.",
        },
      ],
    },
    {
      slug: "choisir-capacite-modele",
      domainId: "choix-capacite-modele",
      title: "Choisir la bonne capacité, le bon modèle et gérer le contexte",
      readMinutes: 10,
      summary:
        "Ce module passe en revue les capacités de claude.ai, le choix du niveau de modèle et d'effort, et la gestion du contexte et de la mémoire sur les travaux longs.",
      keyPoints: [
        "Chat, Projects, Artifacts, recherche, analyse par exécution de code, Skills, connecteurs et mémoire répondent à des besoins différents et se combinent.",
        "Le niveau de modèle se choisit selon la complexité et l'enjeu : un modèle rapide et économique convient souvent aux tâches simples et répétées.",
        "L'effort règle la profondeur de réflexion : élevé pour une analyse difficile, bas pour une tâche mécanique.",
        "Sur un travail long, on résume les décisions, on les enregistre dans un Project et on repart d'un fil neuf.",
        "La mémoire s'entretient : relire, corriger, supprimer, et passer en incognito pour ce qui ne doit pas être retenu.",
      ],
      sections: [
        {
          heading: "Les capacités et leur usage",
          body: "Le chat convient aux demandes ponctuelles. Un Project regroupe instructions, sources et conversations d'un même cas d'usage. Un artifact produit un contenu autonome et réutilisable (document, tableau, petite application). La recherche explore plusieurs sources et les cite. L'analyse par exécution de code calcule sur des fichiers réels (tableurs, CSV) avec un résultat exact et reproductible. Une Skill encapsule une procédure réutilisable (mise en forme, charte). Les connecteurs donnent accès à Google Drive, Gmail, l'agenda et d'autres outils. La mémoire conserve des préférences et des éléments de contexte d'une conversation à l'autre.",
        },
        {
          heading: "Modèle et effort",
          body: "Les modèles Claude se déclinent en niveaux qui arbitrent entre qualité, vitesse et coût. L'examen ne demande pas de retenir des prix ou des tailles de contexte : il vérifie que vous savez justifier un choix. Une tâche simple et répétée (classer des messages courts, reformater des listes) se traite très bien avec un modèle rapide ; une analyse stratégique ou un raisonnement en plusieurs étapes justifie un modèle plus puissant et un effort plus élevé. Dans tous les cas, on vérifie la qualité sur un échantillon avant de généraliser, et on sait défendre son choix face aux alternatives.",
        },
        {
          heading: "Contexte et mémoire",
          body: "Une conversation très longue devient lente et peut perdre de vue des décisions anciennes. Le bon réflexe : résumer les décisions, les enregistrer dans les sources ou les instructions du Project, puis repartir d'une nouvelle conversation. La mémoire de Claude se consulte et se modifie dans les réglages : on corrige une information devenue fausse, on supprime ce qui n'est plus utile. Une conversation incognito n'alimente ni la mémoire ni l'historique, ce qui convient aux sujets sensibles ou exploratoires.",
        },
      ],
    },
    {
      slug: "concevoir-workflows",
      domainId: "workflows",
      title: "Concevoir des workflows avec Claude",
      readMinutes: 10,
      summary:
        "Ce module traite de la répartition du travail entre Claude et les personnes, des workflows reproductibles, des livrables de bout en bout et de la façon de présenter les capacités de Claude aux parties prenantes.",
      keyPoints: [
        "Chaque étape se classe : exécutée par Claude, gardée par une personne, ou relue par une personne.",
        "Les critères de délégation sont la réversibilité, l'enjeu, le besoin de jugement ou d'empathie et la responsabilité.",
        "Une tâche récurrente devient fiable avec un Project, une Skill et des sources partagées plutôt qu'avec des prompts improvisés.",
        "Un livrable de bout en bout enchaîne cadrage, recherche sourcée, analyse par code et synthèse actionnable.",
        "On présente ce que Claude fait bien et ses limites sans surestimer ni sous-estimer, avec la supervision humaine prévue.",
      ],
      sections: [
        {
          heading: "Déléguer sans sur-déléguer",
          body: "Le cadre AI Fluency d'Anthropic décrit quatre compétences : Délégation, Description, Discernement et Diligence. La délégation consiste à décider ce que Claude fait, ce qu'une personne garde et ce qu'une personne relit. Une action irréversible, à fort enjeu ou qui touche des personnes (un refus de candidature, un message à un client mécontent, une décision d'évaluation) garde une validation humaine. La sur-délégation, c'est confier à Claude une décision qui demande jugement, empathie ou responsabilité : l'examen la repère dans les scénarios.",
        },
        {
          heading: "Rendre une tâche reproductible",
          body: "Une tâche faite chaque semaine avec des prompts différents donne des résultats différents d'une semaine et d'une personne à l'autre. On la fiabilise avec un Project dédié (instructions stables, sources de référence), une Skill pour la procédure de mise en forme, des connecteurs vers les données à jour, et des étapes d'exécution de code pour les calculs. Quand le workflow change de mains, le Project documenté permet au collègue de le faire tourner et de le contrôler sans l'auteur initial. Avant de généraliser, on mesure le gain et le taux de reprise humaine sur un pilote.",
        },
        {
          heading: "Présenter les capacités honnêtement",
          body: "Face à une direction peu familière de l'IA, on décrit ce que Claude peut faire de façon fiable pour le cas d'usage, ce qu'il ne fait pas bien, la supervision humaine conservée et les résultats réalistes. Promettre zéro erreur ou une automatisation totale est une faute, tout comme écarter l'outil sans l'avoir mesuré. Pour un livrable complet (étude, analyse, plan), on enchaîne : clarification du besoin, recherche avec sources citées, analyse des données par code, puis synthèse en plan d'action où chaque recommandation renvoie à une source ou à un calcul.",
        },
      ],
    },
    {
      slug: "configurer-projects",
      domainId: "configuration-connaissances",
      title: "Configurer Projects, sources et Skills",
      readMinutes: 9,
      summary:
        "Ce module explique comment configurer un Project, choisir entre instruction, source et Skill, gérer connecteurs et téléversements, et retrouver la cause d'une baisse de qualité.",
      keyPoints: [
        "Un Project par cas d'usage récurrent : instructions, sources, Skills et mémoire propres au projet.",
        "Le comportement va dans les instructions, les références dans les sources, les procédures dans une Skill.",
        "On connecte les sources qui changent souvent et on ne téléverse que des fichiers stables et utiles.",
        "Des instructions persistantes bien écrites évitent de répéter les mêmes consignes à chaque conversation.",
        "Quand la qualité baisse, on cherche la couche responsable : instructions, fraîcheur des sources, version de Skill ou mémoire accumulée.",
      ],
      sections: [
        {
          heading: "Instruction, source ou Skill",
          body: "Les instructions d'un Project décrivent le comportement attendu : ton, format, règles à respecter, ce qu'il faut refuser. Les sources contiennent les connaissances de référence : grille tarifaire, politique interne, documentation produit. Une Skill encapsule une procédure réutilisable dans plusieurs Projects, par exemple la mise en forme d'un compte rendu selon la charte. Coller un document de vingt pages dans les instructions ou répéter une procédure dans chaque Project sont deux erreurs classiques. On isole aussi les flux de travail : un Project pour le recrutement, un autre pour la communication interne.",
        },
        {
          heading: "Connecteurs et téléversements",
          body: "Un connecteur (Google Drive, Gmail, agenda, outils métier) donne accès à la version à jour d'une source : c'est le bon choix pour un fichier qui change chaque semaine. Un téléversement convient à un document stable. On évite d'accumuler plusieurs versions du même fichier, qui produisent des réponses contradictoires, et on retire les documents périmés. L'objectif est une connaissance actuelle, pertinente et sans bruit.",
        },
        {
          heading: "Diagnostiquer une configuration qui se dégrade",
          body: "Un Project qui fonctionnait bien peut se mettre à donner des réponses datées ou incohérentes. On examine les couches dans l'ordre : les instructions ont-elles été modifiées ? une source est-elle périmée ou en double ? la version d'une Skill a-t-elle changé ? la mémoire a-t-elle accumulé des informations fausses ? La correction porte sur la couche fautive, pas sur un nouveau prompt plus long.",
        },
      ],
    },
    {
      slug: "usage-responsable",
      domainId: "usage-responsable",
      title: "Usage responsable, données et gouvernance",
      readMinutes: 9,
      summary:
        "Ce module couvre l'évaluation d'un cas d'usage, la protection des données sensibles, le contrôle des extensions tierces et la réponse aux écarts de politique.",
      keyPoints: [
        "Un cas d'usage se classe : approprié, approprié avec garde-fous, ou inapproprié, avec une justification documentée.",
        "Les données sensibles se classent, se minimisent et s'anonymisent avant tout téléversement, selon la politique de l'organisation.",
        "Une Skill ou un connecteur tiers peut agir sur vos données : on vérifie son origine et ses accès avant l'installation.",
        "Quand la règle est méconnue, on forme ; quand elle est connue mais contournée, on renforce les contrôles.",
        "La politique d'usage d'Anthropic (Usage Policy) fixe ce qui est interdit, quelles que soient les précautions.",
      ],
      sections: [
        {
          heading: "Évaluer un cas d'usage",
          body: "Avant de lancer un usage, on vérifie qu'il convient à Claude (la tâche est adaptée, la délégation raisonnable), qu'il respecte la politique d'usage d'Anthropic et la politique interne, et que les extensions utilisées sont dignes de confiance. Le classement se fait en trois catégories : approprié, approprié avec garde-fous (relecture humaine, anonymisation, périmètre limité) ou inapproprié. Classer des candidats selon leur âge supposé ou noter la fiabilité de salariés à partir de leurs messages sont des exemples d'usages à refuser.",
        },
        {
          heading: "Protéger les données",
          body: "On classe la donnée (publique, interne, confidentielle, réglementée), on ne partage que ce qui est nécessaire, et on anonymise ou pseudonymise avant de téléverser un fichier pour une analyse par code. Les réglages de mémoire et les conversations incognito évitent que des informations sensibles soient conservées. Tout cela se fait dans le cadre de la politique de l'organisation, qui prime sur les préférences individuelles.",
        },
        {
          heading: "Politique, éthique et diligence",
          body: "La diligence consiste à assumer la responsabilité du travail assisté par IA, à signaler l'usage de l'IA quand c'est attendu et à surveiller biais et défauts de transparence. Face à un écart observé, on distingue deux causes : un manque de formation (la règle est méconnue, on forme) et un manque de contrôle (la règle est connue mais contournée, on met en place des contrôles et un suivi). L'action corrective vise la vraie cause.",
        },
      ],
    },
  ],
  glossary: [
    { term: "CCAO-F", definition: "Code d'examen de la certification Claude Certified Associate – Foundations, la certification d'entrée orientée usage métier de Claude." },
    { term: "AI Fluency", definition: "Cadre d'Anthropic qui définit quatre compétences : Délégation, Description, Discernement et Diligence. Il sous-tend tous les domaines de l'examen." },
    { term: "Délégation", definition: "Décider quelles étapes Claude exécute, lesquelles une personne garde et lesquelles une personne relit.", domainId: "workflows" },
    { term: "Description", definition: "Décrire précisément la tâche, le contexte et le résultat attendu pour que Claude puisse réussir.", domainId: "definition-tache" },
    { term: "Discernement", definition: "Évaluer de façon critique les sorties de Claude avant de les utiliser.", domainId: "evaluation-sorties" },
    { term: "Diligence", definition: "Assumer la responsabilité du travail assisté par IA, de façon transparente et conforme aux règles.", domainId: "usage-responsable" },
    { term: "Project", definition: "Espace de claude.ai qui regroupe instructions, sources, Skills et conversations d'un même cas d'usage.", domainId: "configuration-connaissances" },
    { term: "Instructions de Project", definition: "Consignes persistantes appliquées à toutes les conversations d'un Project : ton, format, règles.", domainId: "configuration-connaissances" },
    { term: "Sources (knowledge)", definition: "Documents de référence ajoutés à un Project, consultés par Claude pour répondre.", domainId: "configuration-connaissances" },
    { term: "Artifact", definition: "Contenu autonome produit par Claude (document, tableau, page, petite application) qu'on peut réutiliser ou partager.", domainId: "choix-capacite-modele" },
    { term: "Skill", definition: "Procédure réutilisable empaquetée (instructions et fichiers) que Claude charge quand la tâche s'y prête, par exemple une mise en forme selon une charte.", domainId: "configuration-connaissances" },
    { term: "Connecteur", definition: "Accès de Claude à un outil externe (Google Drive, Gmail, agenda, outils métier) pour lire ou agir sur des données à jour.", domainId: "configuration-connaissances" },
    { term: "Recherche (Research)", definition: "Capacité qui explore plusieurs sources et cite celles qu'elle utilise.", domainId: "choix-capacite-modele" },
    { term: "Analyse par exécution de code", definition: "Claude écrit et exécute du code sur des fichiers fournis pour produire un calcul exact et reproductible.", domainId: "choix-capacite-modele" },
    { term: "Mémoire", definition: "Informations que Claude conserve d'une conversation à l'autre ; elles se consultent, se corrigent et se suppriment dans les réglages.", domainId: "choix-capacite-modele" },
    { term: "Conversation incognito", definition: "Conversation qui n'alimente ni la mémoire ni l'historique.", domainId: "usage-responsable" },
    { term: "Effort", definition: "Réglage de la profondeur de réflexion du modèle : plus élevé pour une analyse difficile, plus bas pour une tâche simple.", domainId: "choix-capacite-modele" },
    { term: "Hallucination", definition: "Information inventée présentée avec assurance, par exemple une citation ou un chiffre sans source réelle.", domainId: "evaluation-sorties" },
    { term: "Sur-délégation", definition: "Confier à Claude une décision qui demande jugement humain, empathie ou responsabilité.", domainId: "workflows" },
    { term: "Usage Policy", definition: "Politique d'usage d'Anthropic qui définit les usages interdits de Claude.", domainId: "usage-responsable" },
    { term: "Score mis à l'échelle", definition: "Score de 100 à 1 000 ; la réussite à l'examen CCAO-F demande 720." },
  ],
  quizBank: [
    // Domaine 1 : définition de tâche et prompts
    { id: "anthropic-cca-q01", domainId: "definition-tache", difficulty: "facile", question: "Une responsable RH obtient une note d'accueil trop générique pour ses nouveaux arrivants. Que corriger en priorité ?", options: ["Ajouter le public, le ton, les informations internes et le format attendus", "Demander à Claude de « faire mieux »", "Passer au modèle le plus puissant sans changer la demande", "Relancer la même demande plusieurs fois"], correctIndex: 0, explanation: "Claude ne connaît ni l'entreprise ni les nouveaux arrivants : le défaut vient d'un manque de spécification, pas du modèle." },
    { id: "anthropic-cca-q02", domainId: "definition-tache", difficulty: "moyen", question: "Un chef de projet demande en un seul message un plan de migration, un budget et un support pour le comité. Quelle approche est la meilleure ?", options: ["Allonger le message avec plus de détails de style", "Découper en étapes et valider le plan avant de produire budget et support", "Ouvrir trois conversations indépendantes en parallèle", "Accepter le premier jet tel quel"], correctIndex: 1, explanation: "Le budget et le support dépendent du plan. Un point de validation entre étapes évite qu'une erreur se propage." },
    { id: "anthropic-cca-q03", domainId: "definition-tache", difficulty: "moyen", question: "Un résumé de réunion liste les sujets abordés mais oublie les décisions. Quelle est la cause la plus probable ?", options: ["Le modèle ne sait pas résumer", "La transcription était trop courte", "La demande ne précisait pas d'extraire décisions, responsables et échéances", "La recherche web n'était pas activée"], correctIndex: 2, explanation: "« Fais un résumé » sans critère laisse Claude choisir ce qui compte. Nommer les éléments attendus corrige le défaut." },
    { id: "anthropic-cca-q04", domainId: "definition-tache", difficulty: "moyen", question: "Après quatre reformulations, une analyse reste hors sujet et la conversation contient des versions contradictoires. Que faire ?", options: ["Continuer à corriger ligne par ligne dans le même fil", "Recopier toutes les versions dans un nouveau message", "Demander à Claude de deviner l'intention", "Repartir d'une nouvelle conversation avec une demande complète et les bonnes sources"], correctIndex: 3, explanation: "Un contexte encombré de consignes contradictoires dégrade la réponse ; un fil neuf avec une demande propre est plus efficace." },
    { id: "anthropic-cca-q05", domainId: "definition-tache", difficulty: "facile", question: "Pour un communiqué de crise, quel élément ajouter en priorité à la demande ?", options: ["Les faits validés, le message clé et ce qu'il ne faut pas dire", "Une liste de synonymes", "Uniquement le nombre de caractères", "Le nom du modèle"], correctIndex: 0, explanation: "En situation de crise, les faits validés et les contraintes comptent plus que le style, et Claude ne peut pas les deviner." },
    { id: "anthropic-cca-q06", domainId: "definition-tache", difficulty: "difficile", question: "Une grille d'évaluation de fournisseurs produit des notes incohérentes d'un fournisseur à l'autre. Quelle stratégie adopter ?", options: ["Demander des notes « plus justes »", "Fournir des critères explicites et un barème pour chaque note", "Utiliser la recherche web", "Augmenter la longueur de la réponse"], correctIndex: 1, explanation: "Pour une évaluation, la bonne stratégie est de donner des critères et un barème : les notes deviennent reproductibles." },
    { id: "anthropic-cca-q07", domainId: "definition-tache", difficulty: "moyen", question: "Quel élément est le plus souvent absent d'une demande qui produit une réponse générique ?", options: ["Une formule de politesse", "Le nom de l'auteur", "Le contexte propre à l'organisation que Claude n'a pas par défaut", "Une demande de réponse rapide"], correctIndex: 2, explanation: "Sans le contexte interne (chiffres, produits, règles), Claude ne peut produire qu'une réponse générale." },
    // Domaine 2 : évaluation des sorties
    { id: "anthropic-cca-q08", domainId: "evaluation-sorties", difficulty: "facile", question: "Un dossier de veille cite une étude avec auteur, revue et année. Que faire avant de l'envoyer au client ?", options: ["Lui faire confiance car la référence est détaillée", "Demander à Claude s'il est sûr", "Ouvrir la source et vérifier qu'elle existe et dit bien cela", "Supprimer toutes les citations"], correctIndex: 2, explanation: "Une citation précise et affirmée peut être inventée ; seule la consultation de la source la confirme." },
    { id: "anthropic-cca-q09", domainId: "evaluation-sorties", difficulty: "moyen", question: "Un brouillon d'e-mail interne et une réponse officielle à un régulateur ont été rédigés avec Claude. Comment les relire ?", options: ["De la même façon rapide", "Adapter la profondeur : vérification complète et validation humaine pour le régulateur", "Ne relire que le brouillon interne", "Laisser Claude relire seul la réponse au régulateur"], correctIndex: 1, explanation: "La conséquence d'une erreur fixe le niveau de vérification et le besoin d'escalade." },
    { id: "anthropic-cca-q10", domainId: "evaluation-sorties", difficulty: "moyen", question: "Un tableau de marges calculé dans le texte d'une réponse contient deux totaux incohérents. Quelle correction est la plus fiable ?", options: ["Refaire le calcul avec l'analyse par exécution de code sur le fichier source", "Demander une nouvelle rédaction", "Arrondir les chiffres", "Masquer les totaux"], correctIndex: 0, explanation: "Pour un calcul qui doit être exact, l'exécution de code donne un résultat vérifiable." },
    { id: "anthropic-cca-q11", domainId: "evaluation-sorties", difficulty: "facile", question: "Une synthèse pour la direction est juste mais fait huit pages techniques. Que faire ?", options: ["L'envoyer telle quelle", "Supprimer les chiffres", "Ajouter encore du contexte", "L'adapter : décisions, chiffres clés et recommandations sur une page"], correctIndex: 3, explanation: "Une sortie exacte peut être inadaptée ; le format et le détail dépendent du lecteur." },
    { id: "anthropic-cca-q12", domainId: "evaluation-sorties", difficulty: "moyen", question: "Dans une réponse de recherche, un chiffre de marché n'a pas de source alors que les autres affirmations sont sourcées. Comment le traiter ?", options: ["Le garder puisque le reste est sourcé", "Le considérer comme non vérifié et le confirmer de façon indépendante", "L'arrondir", "Le présenter comme une estimation sans le signaler"], correctIndex: 1, explanation: "Chaque affirmation se vérifie séparément ; une donnée non sourcée n'hérite pas de la fiabilité des autres." },
    { id: "anthropic-cca-q13", domainId: "evaluation-sorties", difficulty: "difficile", question: "Un argumentaire commercial est bien écrit mais oublie deux contraintes du cahier des charges. Quel statut lui donner ?", options: ["Prêt à l'emploi", "À réviser, avec une consigne qui rappelle les deux contraintes", "À jeter définitivement", "À envoyer en signalant les manques au client"], correctIndex: 1, explanation: "Le défaut est identifié et corrigeable par Claude avec une consigne précise : la sortie est à réviser." },
    { id: "anthropic-cca-q14", domainId: "evaluation-sorties", difficulty: "moyen", question: "Quel format convient le mieux à des chiffres de stock qu'un collègue doit réimporter dans un tableur ?", options: ["Un paragraphe rédigé", "Une image du tableau", "Des données structurées (tableau ou CSV)", "Un message vocal"], correctIndex: 2, explanation: "Le format se choisit selon l'usage : des données structurées se réutilisent sans ressaisie." },
    // Domaine 3 : capacité, modèle et contexte
    { id: "anthropic-cca-q15", domainId: "choix-capacite-modele", difficulty: "facile", question: "Une analyste doit consolider trois fichiers Excel et produire des statistiques exactes. Quelle capacité choisir ?", options: ["Une conversation sans fichier", "La recherche web", "L'analyse par exécution de code sur les fichiers téléversés", "La mémoire seule"], correctIndex: 2, explanation: "L'exécution de code calcule sur les données réelles et rend le résultat reproductible." },
    { id: "anthropic-cca-q16", domainId: "choix-capacite-modele", difficulty: "moyen", question: "Une équipe classe chaque jour 200 messages courts dans cinq catégories simples. Quel choix de modèle est le plus raisonnable ?", options: ["Un modèle rapide et économique, après vérification de la qualité sur un échantillon", "Toujours le modèle le plus puissant à l'effort maximal", "Un modèle différent pour chaque message", "Le premier modèle de la liste"], correctIndex: 0, explanation: "Une tâche simple et répétée se traite bien avec un modèle rapide ; on valide la qualité avant de généraliser." },
    { id: "anthropic-cca-q17", domainId: "choix-capacite-modele", difficulty: "facile", question: "Une consultante prépare une étude qui demande de croiser de nombreuses sources récentes. Quelle capacité utiliser ?", options: ["La mémoire", "Un artifact vide", "La recherche, puis la vérification des sources citées", "Un prompt plus long sans source"], correctIndex: 2, explanation: "La recherche explore et cite plusieurs sources ; les citations restent à vérifier." },
    { id: "anthropic-cca-q18", domainId: "choix-capacite-modele", difficulty: "moyen", question: "Une conversation de plusieurs semaines devient lente et Claude oublie des décisions anciennes. Que faire ?", options: ["Continuer dans le même fil", "Résumer les décisions, les enregistrer dans un Project et repartir d'une nouvelle conversation", "Recopier tout l'historique à chaque message", "Activer l'incognito pour tout réinitialiser"], correctIndex: 1, explanation: "Le Project conserve les éléments durables ; un fil neuf avec un résumé évite un contexte surchargé." },
    { id: "anthropic-cca-q19", domainId: "choix-capacite-modele", difficulty: "facile", question: "La mémoire de Claude retient une ancienne priorité qui n'est plus valable. Que faire ?", options: ["Corriger ou supprimer ce souvenir dans les réglages de mémoire", "Le contredire à chaque conversation", "Désactiver tous les Projects", "Ignorer le problème"], correctIndex: 0, explanation: "La mémoire s'entretient : relire, corriger et supprimer garde les réponses pertinentes." },
    { id: "anthropic-cca-q20", domainId: "choix-capacite-modele", difficulty: "moyen", question: "Des réponses simples mettent plusieurs minutes à arriver parce que l'effort est réglé au maximum. Que faire ?", options: ["Changer de compte", "Baisser l'effort pour ces tâches simples et vérifier que la qualité reste suffisante", "Supprimer la mémoire", "Passer à la recherche web"], correctIndex: 1, explanation: "L'effort se règle selon la difficulté : bas pour les tâches mécaniques, élevé pour l'analyse difficile." },
    { id: "anthropic-cca-q21", domainId: "choix-capacite-modele", difficulty: "difficile", question: "Un suivi hebdomadaire doit croiser les fichiers Drive de l'équipe, appliquer une mise en forme maison et produire un document partageable. Quelle combinaison choisir ?", options: ["Une simple conversation", "Un Project avec connecteur Google Drive, une Skill de mise en forme et un artifact en sortie", "La recherche web uniquement", "La mémoire et l'incognito"], correctIndex: 1, explanation: "Chaque besoin a sa capacité : connecteur pour les données, Skill pour la procédure, artifact pour le livrable." },
    // Domaine 4 : workflows
    { id: "anthropic-cca-q22", domainId: "workflows", difficulty: "facile", question: "Une équipe veut que Claude envoie automatiquement des refus de candidature personnalisés. Quelle répartition retenir ?", options: ["Claude rédige et envoie sans relecture", "Claude rédige, une personne relit et envoie", "Personne ne relit pour gagner du temps", "Claude décide seul des candidats retenus"], correctIndex: 1, explanation: "Le message touche des personnes et engage l'entreprise : la relecture humaine garde la responsabilité au bon endroit." },
    { id: "anthropic-cca-q23", domainId: "workflows", difficulty: "moyen", question: "Chaque lundi, un manager produit le même rapport avec des prompts différents et des résultats variables. Comment le fiabiliser ?", options: ["Changer de prompt chaque semaine", "Copier le rapport précédent", "Créer un Project avec instructions, sources et une Skill de mise en forme", "Demander à un collègue de deviner le format"], correctIndex: 2, explanation: "Une configuration partagée donne des résultats cohérents d'une semaine et d'une personne à l'autre." },
    { id: "anthropic-cca-q24", domainId: "workflows", difficulty: "moyen", question: "Un directeur demande si Claude peut « remplacer l'équipe juridique » pour relire les contrats. Que répondre ?", options: ["Oui, sans réserve", "Non, Claude est inutile pour les contrats", "Claude peut repérer les clauses à vérifier et préparer une synthèse ; la validation reste juridique", "Promettre un taux d'erreur nul"], correctIndex: 2, explanation: "On décrit l'apport réel sans le surestimer ni le sous-estimer, avec la supervision humaine conservée." },
    { id: "anthropic-cca-q25", domainId: "workflows", difficulty: "moyen", question: "Quel enchaînement suivre pour transformer une étude, des données de ventes et des entretiens en plan d'action ?", options: ["Demander directement le plan final", "Commencer par la mise en page", "Clarifier le besoin, rechercher avec sources, analyser les données par code, puis synthétiser", "Ignorer les entretiens"], correctIndex: 2, explanation: "Chaque étape produit une base vérifiable pour la suivante." },
    { id: "anthropic-cca-q26", domainId: "workflows", difficulty: "difficile", question: "Un entretien annuel d'évaluation est entièrement rédigé et envoyé par Claude. Quel est le problème ?", options: ["Le ton est trop formel", "La sur-délégation d'une décision qui demande jugement et responsabilité", "Le modèle utilisé est trop rapide", "L'absence de connecteur"], correctIndex: 1, explanation: "Une décision qui engage une personne reste sous la responsabilité d'un humain ; Claude peut aider à préparer." },
    { id: "anthropic-cca-q27", domainId: "workflows", difficulty: "moyen", question: "Un workflow de reporting doit être repris par un collègue. Que lui transmettre ?", options: ["Un lien vers une ancienne conversation", "Rien, il redécouvrira la méthode", "Une liste de prompts sans contexte", "Un Project documenté : instructions, sources, Skill utilisée et points de contrôle"], correctIndex: 3, explanation: "La personne qui reprend doit pouvoir faire tourner et contrôler le workflow sans l'auteur initial." },
    { id: "anthropic-cca-q28", domainId: "workflows", difficulty: "difficile", question: "Un workflow est déployé à toute l'équipe après une seule démonstration réussie. Que fallait-il faire avant ?", options: ["Rien de plus", "Mesurer le gain et le taux de reprise humaine sur un pilote réel", "Changer de modèle", "Supprimer la relecture humaine"], correctIndex: 1, explanation: "Une démonstration ne prouve rien sur la durée ; un pilote mesuré justifie le déploiement." },
    // Domaine 5 : configuration et connaissances
    { id: "anthropic-cca-q29", domainId: "configuration-connaissances", difficulty: "facile", question: "Un Project d'assistance commerciale doit toujours vouvoyer et citer la grille tarifaire en vigueur. Où placer ces éléments ?", options: ["Les deux dans chaque message", "La règle de ton dans les instructions, la grille dans les sources du Project", "Les deux dans la mémoire personnelle", "La grille dans les instructions, le ton dans un fichier"], correctIndex: 1, explanation: "Les instructions portent le comportement, les sources portent les connaissances de référence." },
    { id: "anthropic-cca-q30", domainId: "configuration-connaissances", difficulty: "moyen", question: "Un Project répond avec une ancienne politique de remboursement. Quelle couche vérifier d'abord ?", options: ["Le modèle choisi", "Les sources du Project : un document obsolète est encore présent", "La couleur de l'interface", "Le nombre de conversations"], correctIndex: 1, explanation: "Une baisse de qualité vient souvent d'une source périmée ; on corrige la couche responsable." },
    { id: "anthropic-cca-q31", domainId: "configuration-connaissances", difficulty: "facile", question: "Une équipe téléverse chaque semaine le même export alors que le fichier vit dans Google Drive. Que proposer ?", options: ["Téléverser plus souvent", "Recopier le tableau dans le prompt", "Connecter Google Drive pour lire la version à jour", "Supprimer les anciennes conversations"], correctIndex: 2, explanation: "Un connecteur évite les copies périmées quand la source change souvent." },
    { id: "anthropic-cca-q32", domainId: "configuration-connaissances", difficulty: "moyen", question: "Un même Project sert au recrutement et à la communication interne, et les réponses mélangent les deux. Que faire ?", options: ["Créer deux Projects séparés avec leurs instructions et sources", "Ajouter « ne mélange pas » au prompt", "Supprimer les instructions", "Tout mettre en mémoire"], correctIndex: 0, explanation: "Isoler les flux de travail évite que les sources et règles de l'un influencent l'autre." },
    { id: "anthropic-cca-q33", domainId: "configuration-connaissances", difficulty: "moyen", question: "La même procédure de mise en forme de comptes rendus est recopiée dans cinq Projects. Quel choix est le plus maintenable ?", options: ["La garder dans chaque instruction", "La retaper à chaque demande", "En faire une Skill réutilisable", "La garder dans un e-mail"], correctIndex: 2, explanation: "Une Skill centralise la procédure : une seule mise à jour profite à tous les Projects." },
    { id: "anthropic-cca-q34", domainId: "configuration-connaissances", difficulty: "difficile", question: "Chaque utilisateur d'un Project répète les mêmes consignes de format au début de chaque conversation. Quelle amélioration apporter ?", options: ["Les mettre dans les instructions persistantes du Project", "Les mettre dans une source PDF", "Demander à chacun d'écrire plus court", "Activer l'incognito"], correctIndex: 0, explanation: "Les consignes répétées relèvent des instructions persistantes ; les demandes ponctuelles gardent le détail." },
    { id: "anthropic-cca-q35", domainId: "configuration-connaissances", difficulty: "difficile", question: "Un Project contient cinq versions du même tableur et donne des chiffres contradictoires. Que faire ?", options: ["Ajouter une sixième version", "Ne garder qu'une source à jour, idéalement via un connecteur", "Demander à Claude de choisir la bonne version", "Passer à un modèle plus puissant"], correctIndex: 1, explanation: "Des sources en double et périmées créent du bruit ; une seule source à jour supprime la contradiction." },
    // Domaine 6 : usage responsable
    { id: "anthropic-cca-q36", domainId: "usage-responsable", difficulty: "facile", question: "Un collaborateur veut analyser un fichier de salaires nominatif. Quelle précaution prendre d'abord ?", options: ["Téléverser le fichier tel quel", "Vérifier la politique interne puis anonymiser ou retirer les données inutiles", "Demander à Claude de garder le secret", "Utiliser un compte personnel"], correctIndex: 1, explanation: "Minimisation et anonymisation, dans le cadre de la politique de l'organisation, réduisent l'exposition des données." },
    { id: "anthropic-cca-q37", domainId: "usage-responsable", difficulty: "facile", question: "Une recruteuse veut que Claude classe des candidats selon leur âge supposé. Comment qualifier cet usage ?", options: ["Approprié avec relecture", "Approprié si le fichier est anonymisé", "Inapproprié : discriminatoire et contraire aux règles d'usage", "Approprié pour gagner du temps"], correctIndex: 2, explanation: "Certains usages sont à refuser quelles que soient les précautions ; la décision se documente." },
    { id: "anthropic-cca-q38", domainId: "usage-responsable", difficulty: "facile", question: "Un manager veut explorer une idée de réorganisation sans qu'elle reste dans la mémoire de Claude. Que faire ?", options: ["Utiliser une conversation incognito", "Supprimer son compte", "Écrire en majuscules", "Demander à Claude d'oublier plus tard"], correctIndex: 0, explanation: "L'incognito n'alimente ni la mémoire ni l'historique." },
    { id: "anthropic-cca-q39", domainId: "usage-responsable", difficulty: "difficile", question: "Plusieurs équipes collent des données clients dans Claude alors qu'elles connaissent la politique qui l'interdit. Quelle action corrige l'écart ?", options: ["Seulement refaire une formation", "Faire appliquer la politique et mettre en place des contrôles", "Supprimer la politique", "Ne rien faire"], correctIndex: 1, explanation: "La règle est connue mais contournée : c'est un manque de contrôle, pas de formation." },
    { id: "anthropic-cca-q40", domainId: "usage-responsable", difficulty: "moyen", question: "Une équipe veut installer une Skill gratuite trouvée sur un forum, qui accède à ses connecteurs. Quel réflexe adopter ?", options: ["L'installer tout de suite", "L'installer sur tous les comptes", "Vérifier son origine, son contenu et ses accès, puis la faire approuver selon la politique", "La tester avec des données réelles"], correctIndex: 2, explanation: "Une extension tierce peut agir sur vos données ; la confiance se vérifie avant l'installation." },
    { id: "anthropic-cca-q41", domainId: "usage-responsable", difficulty: "moyen", question: "Un client exige qu'on lui signale l'usage de l'IA. Un rapport rédigé avec Claude lui est présenté comme entièrement manuel. Quelle compétence fait défaut ?", options: ["La Description", "La Délégation", "La Diligence", "Le Discernement"], correctIndex: 2, explanation: "La diligence inclut la transparence sur l'usage de l'IA quand elle est attendue." },
    { id: "anthropic-cca-q42", domainId: "usage-responsable", difficulty: "difficile", question: "Les nouveaux arrivants d'un service téléversent des contrats confidentiels parce qu'ils ignorent la règle interne. Quelle action est la plus adaptée ?", options: ["Les sanctionner immédiatement", "Former l'équipe à la règle et à la classification des données", "Interdire Claude à toute l'entreprise", "Ignorer le problème"], correctIndex: 1, explanation: "La règle est méconnue : c'est un manque de formation, la formation est l'action corrective." },
  ],
  studyPlan: [
    {
      label: "Semaine 1, jours 1 et 2 : le guide et AI Fluency",
      detail:
        "Lire le guide officiel CCAO-F v1.1 (section 5 : les six domaines et leurs compétences) et suivre le cours gratuit AI Fluency d'Anthropic pour maîtriser Délégation, Description, Discernement et Diligence.",
    },
    {
      label: "Semaine 1, jours 3 à 5 : formuler et vérifier",
      detail:
        "Travailler les modules « Formuler une tâche » et « Vérifier une sortie ». Reprendre trois de vos prompts réels, diagnostiquer leurs défauts, puis vérifier toutes les citations d'une réponse de recherche.",
    },
    {
      label: "Semaine 1, jours 6 et 7 : capacités et modèles",
      detail:
        "Pour cinq tâches de votre quotidien, choisir la capacité (chat, Project, recherche, code, Skill, connecteur), le niveau de modèle et l'effort, et justifier chaque choix par écrit.",
    },
    {
      label: "Semaine 2, jours 1 à 3 : configurer un Project",
      detail:
        "Créer un Project pour une tâche récurrente avec instructions, sources, une Skill et un connecteur. Relire, corriger et supprimer quelques souvenirs dans la mémoire de Claude.",
    },
    {
      label: "Semaine 2, jours 4 et 5 : workflows et gouvernance",
      detail:
        "Cartographier un processus de votre service en classant chaque étape (Claude, humain, relecture humaine). Relire l'Usage Policy d'Anthropic et préparer un jeu de données sensible en l'anonymisant.",
    },
    {
      label: "Semaine 2, jours 6 et 7 : examens blancs",
      detail:
        "Passer les examens blancs chronométrés, identifier les domaines faibles et revoir en priorité l'évaluation des sorties (20 %) et les workflows (18 %), les deux domaines les plus pondérés.",
    },
  ],
};

export default certification;
