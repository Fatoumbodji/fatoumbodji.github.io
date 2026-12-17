/* Contenu de la liste (français). Modifiez les textes ici, sans toucher au code. */
window.MISSION_CHECKLIST={
 "ui": {
  "stage": "Étape : ",
  "point": "point",
  "sur": "sur",
  "when": "Fait quand : ",
  "lab": {
   "done": "Fait",
   "todo": "À faire",
   "unsure": "Je ne sais pas"
  },
  "more": "Détails",
  "act": "À faire : ",
  "hint": "Dans le doute, faites l’action : elle vous permettra de vérifier.",
  "tool1": "Outil lié (à venir) : ",
  "toolN": "Outils liés (à venir) : ",
  "start": "Commencez ici",
  "next": "Prochaine action",
  "goto": "Aller au point ",
  "doneT": "Tout est en place",
  "doneX": "Suivre les changements et préparer la recette. En projet agile, reprenez la liste pour le prochain lot.",
  "pt": "point",
  "pts": "points",
  "faits": "faits",
  "reset": "Tout remettre à zéro",
  "saved": "Votre avancement n’est pas enregistré : il disparaît quand vous fermez la page.",
  "printT": "Version imprimable",
  "cols": [
   "Étape",
   "Point à vérifier",
   "Fait quand",
   "Si ce n’est pas fait",
   "Fait"
  ],
  "printNote": "Pour l’enregistrer en PDF : utilisez la fonction Imprimer de votre navigateur, puis « Enregistrer au format PDF »."
 },
 "S": [
  {
   "e": "Cadrer",
   "t": "Mission cadrée : objectif, périmètre, faisabilité",
   "a": "Cadrer la mission",
   "d": "Écrivez le problème, l’objectif visé, ce que la mission traite ou non, et vérifiez que c’est faisable.",
   "l": [
    "Pourquoi : un problème (une idée générale de solution est acceptable, pas les écrans). Demandée par qui, pourquoi maintenant ?",
    "Objectif métier, porté par le client (la MOA) : résultat, indicateur chiffré, juge. L’analyste le fait confirmer, il ne le garantit pas.",
    "Ma réussite : exigences validées, faisables, testables, reliées à l’objectif. Qui jugera mon travail ?",
    "Dedans / dehors / à décider plus tard. Dedans = la mission, pas le système. Une ligne = un parcours, avec une phrase qui dit pourquoi.",
    "Faisable ? Objectifs, technologies, existant, délais et budget. Cadre : linéaire ou itératif ? contrat fixe ou exploration ?"
   ],
   "f": "Cadrer la mission"
  },
  {
   "e": "Cadrer",
   "t": "Personnes concernées connues",
   "a": "Lister les parties prenantes",
   "d": "Nom, rôle, attentes, intérêts (y compris les oppositions) ; types d’utilisateurs ; décideurs.",
   "l": [
    "Une partie prenante n’est pas toujours un acteur du système.",
    "Un référent par type d’utilisateur."
   ],
   "f": "Parties prenantes"
  },
  {
   "e": "Cadrer",
   "t": "Autres sources repérées",
   "a": "Lister les sources d’exigences",
   "d": "Ce que personne ne dit : lois, normes, documents, système existant, anciennes exigences, fonctionnement actuel du domaine. Notez si chacune est à jour.",
   "l": [],
   "f": "Les sources d’exigences"
  },
  {
   "e": "Cadrer",
   "t": "Système, acteurs et contexte définis",
   "a": "Définir le système et son contexte",
   "d": "Le système est une boîte noire : on trace sa frontière, pas son intérieur.",
   "l": [
    "Acteurs : personnes ou systèmes qui interagissent avec lui",
    "Trois zones sur un schéma de contexte : le système (ce qu’on construit ou modifie), son contexte (ce avec quoi il échange), le reste du monde hors contexte"
   ],
   "f": "Définir le contexte du système"
  },
  {
   "e": "Élucider",
   "t": "Besoins recueillis auprès de chacun et dans chaque source",
   "a": "Choisir une technique d’élucidation",
   "d": "Selon la situation : entretien, atelier, questionnaire, observation, analyse de documents, prototype, scénarios d’usage.",
   "l": [
    "Combinez plusieurs techniques ; ne choisissez pas par habitude",
    "Cherchez le non-dit : ce qui paraît évident n’est jamais dit",
    "Trois types d’exigences : fonctionnelles (données comprises), qualité (performance, sécurité, fiabilité…), contraintes. Les deux derniers sont souvent oubliés. Et les cas d’erreur."
   ],
   "f": "Quelle technique d’élucidation ? · Exigences de qualité et contraintes"
  },
  {
   "e": "Analyser",
   "t": "Exigences confrontées entre elles, écarts traités",
   "a": "Confronter les exigences et négocier si besoin",
   "d": "Comparez les exigences deux à deux et avec les documents. Contradiction ou lacune : négocier, puis documenter (voir l’encadré).",
   "l": [],
   "f": "Traiter un conflit"
  },
  {
   "e": "Analyser",
   "t": "Priorités fixées",
   "a": "Prioriser les exigences",
   "d": "Priorisez des exigences de même niveau de détail.",
   "l": [
    "1. Définir l’objectif et les contraintes de la priorisation",
    "2. Fixer les critères : valeur métier, urgence, effort ou coût, dépendances, risque. Importance et urgence sont distinctes",
    "3. Choisir les participants",
    "4. Choisir la technique (P1 à P4, MoSCoW, score d’impact et de coût). Les scores aident la discussion, ils ne mesurent pas exactement"
   ],
   "f": "Prioriser les exigences"
  },
  {
   "e": "Spécifier",
   "t": "Exigences rédigées, mots du métier définis",
   "a": "Rédiger les exigences et définir les mots du métier",
   "d": "Un modèle commun : identifiant, description, origine, objectif, importance, urgence, version. Un glossaire à définition unique.",
   "l": [
    "Claires, concises, vérifiables (méthode SMART) ; le quoi, pas le comment",
    "Qualités chiffrées (« facile à utiliser » devient une durée de formation et un nombre d’erreurs toléré)",
    "Glossaire : unités, formats et abréviations aussi"
   ],
   "f": "Une bonne exigence · Glossaire"
  },
  {
   "e": "Valider",
   "t": "Exigences bien écrites (vérification)",
   "a": "Relire avec la checklist de vérification",
   "d": "Contrôlez la forme avant de demander l’avis des autres.",
   "l": [
    "Complet, cohérent, sans doublon, cas d’erreur traités",
    "Aucune exigence orpheline : chaque exigence rattachée à un besoin, chaque besoin couvert",
    "Aucune solution imposée ; chaque exigence vérifiable et mesurable",
    "Données : qui crée, lit, modifie, supprime chaque information ? (attention aux durées de conservation légales)",
    "En récits : indépendants, négociables, utiles, estimables, petits, testables (INVEST)"
   ],
   "f": "Vérifier et valider"
  },
  {
   "e": "Valider",
   "t": "Exigences confirmées par les concernés (validation)",
   "a": "Valider par relecture ou prototype",
   "d": "Obtenez l’accord de chacun et notez-le : qui, quand, quelle version.",
   "l": [
    "Client (MOA) : elles répondent au besoin et apporteront l’effet attendu ; les hypothèses sur le contexte sont raisonnables",
    "Développeurs : faisables et estimables dans les délais et le budget",
    "Testeurs : vérifiables, accord sur l’activité de test",
    "Chaque exigence a un critère d’acceptation (étant donné, quand, alors)"
   ],
   "f": "Vérifier et valider"
  },
  {
   "e": "Gérer",
   "t": "Traçabilité et versions en place",
   "a": "Relier et versionner",
   "d": "Reliez chaque exigence à son origine et à ses tests ; conservez une version de référence (document ou backlog).",
   "l": [
    "Liens : besoin d’origine, exigences générales et détaillées, exigences dépendantes, conception et code, tests",
    "Un changement s’analyse avant d’être accepté ; ses liens sont « à revérifier » jusqu’à contrôle"
   ],
   "f": "Matrice de traçabilité · Demande de changement"
  }
 ],
 "W": [
  "le problème et l’objectif métier (indicateur, juge) sont écrits, les trois listes remplies, la faisabilité vérifiée, et le commanditaire a relu",
  "tableau des parties prenantes (rôle, attentes, intérêts), décideurs identifiés",
  "liste des sources non humaines, avec leur état de mise à jour",
  "liste des acteurs et schéma de contexte tracé",
  "chaque partie prenante et chaque source consultée, besoins notés (qualités et cas d’erreur compris)",
  "contradictions tranchées et documentées",
  "exigences classées selon des critères connus, avec les participants concernés",
  "chaque exigence suit le modèle ; qualités chiffrées ; mots, unités et formats définis",
  "checklist de forme passée : complet, cohérent, sans orpheline, sans solution imposée, vérifiable",
  "client, développeurs et testeurs ont donné leur accord (date et version notées) ; chaque exigence a son critère d’acceptation",
  "chaque exigence reliée à son origine et à ses tests, version de référence conservée, circuit de changement défini"
 ],
 "boxes": [
  [
   "Si deux exigences se contredisent (à toute étape) :",
   "identifier la nature du conflit (sujet, intérêt, valeur, structure), négocier, décider, puis documenter l’origine, les parties, les avis, les alternatives, la décision et sa raison."
  ],
  [
   "Si une exigence change :",
   "mesurer l’impact (documents, code, tests), faire décider, mettre à jour, tracer et informer. Vérifier aussi si un nouvel acteur apparaît, et expliquer la raison du changement à ceux qui sont concernés."
  ]
 ],
 "printBox": [
  [
   "Si deux exigences se contredisent :",
   "identifier la nature du conflit, négocier, décider, documenter la décision et sa raison."
  ],
  [
   "Si une exigence change :",
   "mesurer l’impact (documents, code, tests), faire décider, mettre à jour, tracer et informer. Vérifier aussi si un nouvel acteur apparaît, et expliquer la raison du changement à ceux qui sont concernés."
  ]
 ]
};
