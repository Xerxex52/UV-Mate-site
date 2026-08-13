const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 12);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
  });
});

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const english = {
  'Aller au contenu': 'Skip to content',
  'Ouvrir le menu': 'Open menu',
  'Fonctionnalités': 'Features',
  'Gratuit vs Pro': 'Free vs Pro',
  'Questions': 'FAQ',
  'Voir les offres': 'See plans',
  'Conçu pour les ateliers UV & UV DTF': 'Built for UV & UV DTF workshops',
  'Votre atelier UV.': 'Your UV workshop.',
  'Enfin sous contrôle.': 'Finally under control.',
  'Stock, travaux, recettes, maintenance et rentabilité réunis dans une seule app — sans tableurs éparpillés, sans information perdue.': 'Inventory, jobs, recipes, maintenance and profitability in one app — no scattered spreadsheets, no missing information.',
  'Commencer gratuitement': 'Start for free',
  'Comparer Gratuit et Pro': 'Compare Free and Pro',
  'Sans abonnement': 'No subscription',
  'Données privées': 'Private data',
  'iPhone · iPad · Mac': 'iPhone · iPad · Mac',
  'Résumé Gratuit et Pro': 'Free and Pro summary',
  '1 imprimante active': '1 active printer',
  '20 scans réussis par mois': '20 successful scans per month',
  'Stock, planning, coûts et sauvegarde': 'Inventory, schedule, costs and backup',
  'Sans limites': 'Unlimited',
  'Imprimantes, modèles et tâches illimités': 'Unlimited printers, templates and jobs',
  'Synchronisation privée iCloud': 'Private iCloud sync',
  'Rapports PDF & Excel': 'PDF & Excel reports',
  '+ 24 %': '+24%',
  'marge ce mois': 'margin this month',
  'Stock à jour': 'Inventory up to date',
  '12 consommables suivis': '12 items tracked',
  'Une seule app pour tout l’atelier': 'One app for your entire workshop',
  'iCloud avec Pro': 'iCloud with Pro',
  'Tout ce qui compte, au même endroit': 'Everything that matters, in one place',
  'Un parcours cohérent': 'One connected workflow',
  'Pilotez. Produisez. Mesurez.': 'Plan. Produce. Measure.',
  'Chaque écran prolonge l’étape précédente : repérez la priorité, maîtrisez les ressources, puis vérifiez le résultat.': 'Each screen continues the previous step: spot the priority, control resources, then verify the result.',
  'Tableau de bord et alertes du jour': 'Dashboard and today’s alerts',
  'Stock, scan et seuils d’alerte': 'Inventory, scanning and low-stock alerts',
  'Estimation et résultat réel': 'Estimate and actual result',
  'Moins de temps à chercher.': 'Less time searching.',
  'Plus de temps à produire.': 'More time producing.',
  'UV Mate transforme les informations dispersées de votre atelier en décisions simples et immédiates.': 'UV Mate turns scattered workshop information into clear, immediate decisions.',
  'Le bon stock': 'The right inventory',
  'Quantités, réservations, seuils d’alerte et liste à commander toujours visibles.': 'Quantities, reservations, low-stock alerts and reorder list always visible.',
  'Le vrai coût': 'The true cost',
  'Matériaux, temps machine, chiffre d’affaires et bénéfice calculés par travail.': 'Materials, machine time, revenue and profit calculated for every job.',
  'La prochaine action': 'The next action',
  'Travaux, retards et entretiens réunis dans un planning lisible.': 'Jobs, delays and maintenance brought together in one clear schedule.',
  'La bonne recette': 'The right recipe',
  'Réglages, couches d’encre et tests qualité conservés pour être reproduits.': 'Settings, ink layers and quality tests saved for repeatable results.',
  'Pilotage quotidien': 'Daily control',
  'Voyez l’atelier tel qu’il est. Agissez avant l’urgence.': 'See your workshop as it is. Act before it becomes urgent.',
  'UV Mate vous montre les points d’attention dès l’ouverture : consommables faibles, production à lancer, entretien en retard et activité récente.': 'UV Mate shows what needs attention the moment you open it: low stock, production to start, overdue maintenance and recent activity.',
  'Un tableau de bord utile': 'A dashboard that helps',
  'Les priorités du jour, sans bruit inutile.': 'Today’s priorities, without the noise.',
  'Un planning de production clair': 'A clear production schedule',
  'Les travaux et entretiens des 14 prochains jours.': 'Jobs and maintenance for the next 14 days.',
  'Des alertes actionnables': 'Actionable alerts',
  'Chaque signal mène directement à la bonne action.': 'Every alert leads directly to the right action.',
  '5': '5',
  'actions à traiter': 'actions to handle',
  'Atelier prêt': 'Workshop ready',
  'Stock & consommables': 'Inventory & supplies',
  'Chaque millilitre compte. Chaque rupture coûte.': 'Every milliliter matters. Every stockout costs.',
  'Scannez un article, ajustez le stock en quelques secondes et laissez UV Mate suivre les réservations, dates, prix et mouvements.': 'Scan an item, adjust inventory in seconds, and let UV Mate track reservations, dates, prices and movements.',
  'Scan code-barres & QR': 'Barcode & QR scanning',
  'Seuils d’alerte': 'Low-stock alerts',
  'Étiquettes internes': 'Internal labels',
  'Liste à commander': 'Reorder list',
  'Stock protégé': 'Inventory protected',
  'Alertes avant la rupture': 'Alerts before a stockout',
  'Rentabilité': 'Profitability',
  'Ne devinez plus votre marge. Mesurez-la.': 'Stop guessing your margin. Measure it.',
  'Comparez l’estimation au résultat réel. Comprenez ce que chaque production vous coûte et ce qu’elle vous rapporte.': 'Compare estimates with actual results. Understand what every production run costs and earns.',
  'Bénéfice estimé': 'Estimated profit',
  '286,40 €': '€286.40',
  'Chiffre d’affaires – matériaux – machine – main-d’œuvre': 'Revenue – materials – machine – labor',
  'Conseiller matériaux': 'Material Advisor',
  'Un meilleur point de départ pour chaque support.': 'A better starting point for every material.',
  'Identifiez le matériau, précisez votre contexte et obtenez une recette de départ adaptée à votre imprimante et à votre jeu d’encres.': 'Identify the material, describe your setup and get a starting recipe adapted to your printer and ink set.',
  'Acrylique': 'Acrylic',
  'Aluminium': 'Aluminum',
  'Bois': 'Wood',
  'Verre': 'Glass',
  'Deux versions, zéro ambiguïté': 'Two plans, zero ambiguity',
  'Commencez gratuitement.': 'Start for free.',
  'Passez à Pro quand l’atelier grandit.': 'Go Pro when your workshop grows.',
  'Vos données restent à vous. Aucune limite ne supprime ni ne masque ce que vous avez déjà créé.': 'Your data remains yours. No limit deletes or hides anything you have already created.',
  'Fonctionnalités': 'Features',
  'Gratuit': 'Free',
  'Pour démarrer': 'To get started',
  'Le plus complet': 'Most complete',
  '14,99 € · une fois': '€14.99 · one time',
  'Imprimantes actives': 'Active printers',
  'Profils et suivi par machine': 'Profiles and tracking per machine',
  'Illimitées': 'Unlimited',
  'Scans code-barres & QR': 'Barcode & QR scans',
  'Seuls les scans réussis sont comptés': 'Only successful scans are counted',
  '20 / mois': '20 / month',
  'Illimités': 'Unlimited',
  'Modèles de production': 'Production templates',
  'Réglages réutilisables': 'Reusable settings',
  'Tâches ouvertes ou planifiées': 'Open or scheduled jobs',
  'Les archives restent toujours accessibles': 'Archives always remain accessible',
  'Stock & cycle de production': 'Inventory & production cycle',
  'Coûts et bénéfice par tâche': 'Cost and profit per job',
  '+ analyses': '+ analytics',
  'Rapports professionnels': 'Professional reports',
  'PDF, Excel et CSV mis en forme': 'Formatted PDF, Excel and CSV',
  'Synchronisation iCloud': 'iCloud sync',
  'Entre vos appareils Apple': 'Across your Apple devices',
  'Étiquettes groupées A4': 'Batch A4 labels',
  'La version gratuite inclut aussi sauvegarde manuelle, export CSV brut, maintenance essentielle et conseiller matériaux.': 'The free version also includes manual backup, raw CSV export, essential maintenance and Material Advisor.',
  'UV Mate Gratuit': 'UV Mate Free',
  'Tout pour bien démarrer.': 'Everything you need to get started.',
  'Un petit atelier, une imprimante, et les outils essentiels sans limite de temps.': 'A small workshop, one printer and the essential tools with no time limit.',
  '0 €': '€0',
  'pour toujours': 'forever',
  '1 imprimante active': '1 active printer',
  '20 scans réussis par mois': '20 successful scans per month',
  '5 modèles et 10 tâches en cours': '5 templates and 10 open jobs',
  'Stock, planning, coûts et sauvegarde': 'Inventory, schedule, costs and backup',
  'Être informé du lancement': 'Get launch updates',
  'UV Mate Pro': 'UV Mate Pro',
  'Votre atelier, sans limites.': 'Your workshop, without limits.',
  'Pour gagner du temps, travailler sur tous vos appareils et accompagner votre croissance.': 'Save time, work across all your devices and support your growth.',
  '14,99 €': '€14.99',
  'achat unique': 'one-time purchase',
  'Imprimantes, modèles et tâches illimités': 'Unlimited printers, templates and jobs',
  'Scans illimités': 'Unlimited scans',
  'Synchronisation privée iCloud': 'Private iCloud sync',
  'Rapports PDF & Excel': 'PDF & Excel reports',
  'Prévisions et analyses avancées': 'Advanced forecasts and analytics',
  'Choisir UV Mate Pro': 'Choose UV Mate Pro',
  'Aucun abonnement · Accès Pro permanent': 'No subscription · Permanent Pro access',
  'Meilleur choix': 'Best value',
  'Questions fréquentes': 'Frequently asked questions',
  'Avant de vous lancer.': 'Before you get started.',
  'Le modèle est volontairement simple : une app utile gratuitement, un seul achat pour aller plus loin.': 'The model is intentionally simple: a useful free app, and one purchase to go further.',
  'UV Mate Pro est-il un abonnement ?': 'Is UV Mate Pro a subscription?',
  'Non. UV Mate Pro coûte 14,99 € une seule fois. Il n’y a aucun renouvellement mensuel ou annuel.': 'No. UV Mate Pro costs €14.99 once. There is no monthly or yearly renewal.',
  'Que se passe-t-il si j’atteins une limite gratuite ?': 'What happens when I reach a free limit?',
  'Vos éléments existants restent accessibles et modifiables. Seule la création au-delà de la limite est suspendue jusqu’à ce qu’une place se libère ou que vous passiez à Pro.': 'Your existing items remain accessible and editable. Only creating beyond the limit is paused until a slot becomes available or you upgrade to Pro.',
  'Où sont stockées mes données ?': 'Where is my data stored?',
  'Les données sont stockées localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Data is stored locally on your device. With Pro, you can enable private iCloud sync across your Apple devices.',
  'Sur quels appareils UV Mate fonctionne-t-il ?': 'Which devices does UV Mate support?',
  'UV Mate est conçu nativement pour iPhone, iPad et Mac, avec une interface adaptée à chaque écran.': 'UV Mate is built natively for iPhone, iPad and Mac, with an interface adapted to every screen.',
  'La version gratuite expire-t-elle ?': 'Does the free version expire?',
  'Non. Elle reste gratuite et utilisable aussi longtemps que vous le souhaitez.': 'No. It stays free and usable for as long as you want.',
  'Bientôt disponible': 'Coming soon',
  'Prêt à reprendre le contrôle': 'Ready to take control',
  'de votre atelier ?': 'of your workshop?',
  'UV Mate arrive sur iPhone, iPad et Mac.': 'UV Mate is coming to iPhone, iPad and Mac.',
  'Lien App Store à venir': 'App Store link coming soon',
  'Assistant d’atelier pour l’impression UV & UV DTF.': 'Workshop assistant for UV & UV DTF printing.',
  'Offres': 'Plans',
  'Assistance': 'Support',
  'Confidentialité': 'Privacy',
  'Conditions': 'Terms',
  'FAQ': 'FAQ'
};

const german = {
  'Aller au contenu': 'Zum Inhalt springen',
  'Ouvrir le menu': 'Menü öffnen',
  'Fonctionnalités': 'Funktionen',
  'Gratuit vs Pro': 'Kostenlos vs. Pro',
  'Questions': 'FAQ',
  'Voir les offres': 'Tarife ansehen',
  'Conçu pour les ateliers UV & UV DTF': 'Für UV- & UV-DTF-Werkstätten entwickelt',
  'Votre atelier UV.': 'Ihre UV-Werkstatt.',
  'Enfin sous contrôle.': 'Endlich unter Kontrolle.',
  'Stock, travaux, recettes, maintenance et rentabilité réunis dans une seule app — sans tableurs éparpillés, sans information perdue.': 'Lager, Aufträge, Rezepte, Wartung und Rentabilität in einer App – ohne verstreute Tabellen und verlorene Informationen.',
  'Commencer gratuitement': 'Kostenlos starten',
  'Comparer Gratuit et Pro': 'Kostenlos und Pro vergleichen',
  'Sans abonnement': 'Kein Abonnement',
  'Données privées': 'Private Daten',
  'iPhone · iPad · Mac': 'iPhone · iPad · Mac',
  'Résumé Gratuit et Pro': 'Zusammenfassung Kostenlos und Pro',
  '1 imprimante active': '1 aktiver Drucker',
  '20 scans réussis par mois': '20 erfolgreiche Scans pro Monat',
  'Stock, planning, coûts et sauvegarde': 'Lager, Planung, Kosten und Sicherung',
  'Sans limites': 'Ohne Limits',
  'Imprimantes, modèles et tâches illimités': 'Unbegrenzt Drucker, Vorlagen und Aufträge',
  'Synchronisation privée iCloud': 'Private iCloud-Synchronisierung',
  'Rapports PDF & Excel': 'PDF- & Excel-Berichte',
  '+ 24 %': '+24 %',
  'marge ce mois': 'Marge diesen Monat',
  'Stock à jour': 'Lagerbestand aktuell',
  '12 consommables suivis': '12 Artikel überwacht',
  'Une seule app pour tout l’atelier': 'Eine App für die gesamte Werkstatt',
  'iCloud avec Pro': 'iCloud mit Pro',
  'Tout ce qui compte, au même endroit': 'Alles Wichtige an einem Ort',
  'Un parcours cohérent': 'Ein durchgängiger Ablauf',
  'Pilotez. Produisez. Mesurez.': 'Planen. Produzieren. Messen.',
  'Chaque écran prolonge l’étape précédente : repérez la priorité, maîtrisez les ressources, puis vérifiez le résultat.': 'Jeder Bildschirm führt den vorherigen Schritt weiter: Priorität erkennen, Ressourcen steuern und Ergebnis prüfen.',
  'Tableau de bord et alertes du jour': 'Übersicht und heutige Hinweise',
  'Stock, scan et seuils d’alerte': 'Lager, Scan und Mindestbestände',
  'Estimation et résultat réel': 'Schätzung und tatsächliches Ergebnis',
  'Moins de temps à chercher.': 'Weniger Zeit mit Suchen.',
  'Plus de temps à produire.': 'Mehr Zeit zum Produzieren.',
  'UV Mate transforme les informations dispersées de votre atelier en décisions simples et immédiates.': 'UV Mate macht aus verstreuten Werkstattdaten klare, sofort umsetzbare Entscheidungen.',
  'Le bon stock': 'Der richtige Bestand',
  'Quantités, réservations, seuils d’alerte et liste à commander toujours visibles.': 'Mengen, Reservierungen, Mindestbestände und Bestellliste jederzeit im Blick.',
  'Le vrai coût': 'Die tatsächlichen Kosten',
  'Matériaux, temps machine, chiffre d’affaires et bénéfice calculés par travail.': 'Material, Maschinenzeit, Umsatz und Gewinn für jeden Auftrag berechnet.',
  'La prochaine action': 'Der nächste Schritt',
  'Travaux, retards et entretiens réunis dans un planning lisible.': 'Aufträge, Verzögerungen und Wartungen in einem übersichtlichen Zeitplan.',
  'La bonne recette': 'Das richtige Rezept',
  'Réglages, couches d’encre et tests qualité conservés pour être reproduits.': 'Einstellungen, Tintenschichten und Qualitätstests für reproduzierbare Ergebnisse gespeichert.',
  'Pilotage quotidien': 'Tägliche Steuerung',
  'Voyez l’atelier tel qu’il est. Agissez avant l’urgence.': 'Sehen Sie Ihre Werkstatt, wie sie ist. Handeln Sie, bevor es dringend wird.',
  'UV Mate vous montre les points d’attention dès l’ouverture : consommables faibles, production à lancer, entretien en retard et activité récente.': 'UV Mate zeigt sofort, was Aufmerksamkeit braucht: niedrige Bestände, anstehende Produktion, überfällige Wartung und letzte Aktivitäten.',
  'Un tableau de bord utile': 'Ein nützliches Dashboard',
  'Les priorités du jour, sans bruit inutile.': 'Die Prioritäten des Tages, ohne unnötige Ablenkung.',
  'Un planning de production clair': 'Ein klarer Produktionsplan',
  'Les travaux et entretiens des 14 prochains jours.': 'Aufträge und Wartungen der nächsten 14 Tage.',
  'Des alertes actionnables': 'Handlungsorientierte Hinweise',
  'Chaque signal mène directement à la bonne action.': 'Jeder Hinweis führt direkt zur richtigen Aktion.',
  'actions à traiter': 'offene Aktionen',
  'Atelier prêt': 'Werkstatt bereit',
  'Stock & consommables': 'Lager & Verbrauchsmaterial',
  'Chaque millilitre compte. Chaque rupture coûte.': 'Jeder Milliliter zählt. Jeder Engpass kostet.',
  'Scannez un article, ajustez le stock en quelques secondes et laissez UV Mate suivre les réservations, dates, prix et mouvements.': 'Artikel scannen, Bestände in Sekunden anpassen und UV Mate Reservierungen, Daten, Preise und Bewegungen verfolgen lassen.',
  'Scan code-barres & QR': 'Barcode- & QR-Scan',
  'Seuils d’alerte': 'Mindestbestände',
  'Étiquettes internes': 'Interne Etiketten',
  'Liste à commander': 'Bestellliste',
  'Stock protégé': 'Bestand geschützt',
  'Alertes avant la rupture': 'Warnungen vor Engpässen',
  'Rentabilité': 'Rentabilität',
  'Ne devinez plus votre marge. Mesurez-la.': 'Schätzen Sie Ihre Marge nicht. Messen Sie sie.',
  'Comparez l’estimation au résultat réel. Comprenez ce que chaque production vous coûte et ce qu’elle vous rapporte.': 'Vergleichen Sie Schätzung und Ergebnis. Verstehen Sie Kosten und Ertrag jedes Produktionslaufs.',
  'Bénéfice estimé': 'Geschätzter Gewinn',
  '286,40 €': '286,40 €',
  'Chiffre d’affaires – matériaux – machine – main-d’œuvre': 'Umsatz – Material – Maschine – Arbeitszeit',
  'Conseiller matériaux': 'Materialberater',
  'Un meilleur point de départ pour chaque support.': 'Ein besserer Ausgangspunkt für jedes Material.',
  'Identifiez le matériau, précisez votre contexte et obtenez une recette de départ adaptée à votre imprimante et à votre jeu d’encres.': 'Material bestimmen, Anwendung beschreiben und ein auf Drucker und Tintensatz abgestimmtes Startrezept erhalten.',
  'Acrylique': 'Acryl',
  'Aluminium': 'Aluminium',
  'Bois': 'Holz',
  'Verre': 'Glas',
  'Deux versions, zéro ambiguïté': 'Zwei Versionen, volle Klarheit',
  'Commencez gratuitement.': 'Kostenlos starten.',
  'Passez à Pro quand l’atelier grandit.': 'Zu Pro wechseln, wenn die Werkstatt wächst.',
  'Vos données restent à vous. Aucune limite ne supprime ni ne masque ce que vous avez déjà créé.': 'Ihre Daten bleiben Ihre Daten. Keine Grenze löscht oder verbirgt bereits erstellte Inhalte.',
  'Gratuit': 'Kostenlos',
  'Pour démarrer': 'Für den Einstieg',
  'Le plus complet': 'Am umfangreichsten',
  '14,99 € · une fois': '14,99 € · einmalig',
  'Imprimantes actives': 'Aktive Drucker',
  'Profils et suivi par machine': 'Profile und Verlauf pro Maschine',
  'Illimitées': 'Unbegrenzt',
  'Scans code-barres & QR': 'Barcode- & QR-Scans',
  'Seuls les scans réussis sont comptés': 'Nur erfolgreiche Scans zählen',
  '20 / mois': '20 / Monat',
  'Illimités': 'Unbegrenzt',
  'Modèles de production': 'Produktionsvorlagen',
  'Réglages réutilisables': 'Wiederverwendbare Einstellungen',
  'Tâches ouvertes ou planifiées': 'Offene oder geplante Aufträge',
  'Les archives restent toujours accessibles': 'Archive bleiben immer zugänglich',
  'Stock & cycle de production': 'Lager & Produktionszyklus',
  'Coûts et bénéfice par tâche': 'Kosten und Gewinn pro Auftrag',
  '+ analyses': '+ Analysen',
  'Rapports professionnels': 'Professionelle Berichte',
  'PDF, Excel et CSV mis en forme': 'Formatierte PDF-, Excel- und CSV-Dateien',
  'Synchronisation iCloud': 'iCloud-Synchronisierung',
  'Entre vos appareils Apple': 'Zwischen Ihren Apple-Geräten',
  'Étiquettes groupées A4': 'A4-Sammeletiketten',
  'La version gratuite inclut aussi sauvegarde manuelle, export CSV brut, maintenance essentielle et conseiller matériaux.': 'Die kostenlose Version enthält außerdem manuelle Sicherung, CSV-Rohdatenexport, grundlegende Wartung und den Materialberater.',
  'UV Mate Gratuit': 'UV Mate Kostenlos',
  'Tout pour bien démarrer.': 'Alles für einen guten Start.',
  'Un petit atelier, une imprimante, et les outils essentiels sans limite de temps.': 'Eine kleine Werkstatt, ein Drucker und die wichtigsten Werkzeuge ohne Zeitlimit.',
  '0 €': '0 €',
  'pour toujours': 'für immer',
  '1 imprimante active': '1 aktiver Drucker',
  '20 scans réussis par mois': '20 erfolgreiche Scans pro Monat',
  '5 modèles et 10 tâches en cours': '5 Vorlagen und 10 offene Aufträge',
  'Stock, planning, coûts et sauvegarde': 'Lager, Planung, Kosten und Sicherung',
  'Être informé du lancement': 'Über den Start informieren',
  'Votre atelier, sans limites.': 'Ihre Werkstatt, ohne Grenzen.',
  'Pour gagner du temps, travailler sur tous vos appareils et accompagner votre croissance.': 'Zeit sparen, auf allen Geräten arbeiten und mit der Werkstatt wachsen.',
  '14,99 €': '14,99 €',
  'achat unique': 'einmaliger Kauf',
  'Imprimantes, modèles et tâches illimités': 'Unbegrenzte Drucker, Vorlagen und Aufträge',
  'Scans illimités': 'Unbegrenzte Scans',
  'Synchronisation privée iCloud': 'Private iCloud-Synchronisierung',
  'Rapports PDF & Excel': 'PDF- & Excel-Berichte',
  'Prévisions et analyses avancées': 'Erweiterte Prognosen und Analysen',
  'Choisir UV Mate Pro': 'UV Mate Pro wählen',
  'Aucun abonnement · Accès Pro permanent': 'Kein Abonnement · Dauerhafter Pro-Zugang',
  'Meilleur choix': 'Beste Wahl',
  'Questions fréquentes': 'Häufige Fragen',
  'Avant de vous lancer.': 'Bevor Sie starten.',
  'Le modèle est volontairement simple : une app utile gratuitement, un seul achat pour aller plus loin.': 'Das Modell ist bewusst einfach: eine nützliche kostenlose App und ein einmaliger Kauf für mehr Möglichkeiten.',
  'UV Mate Pro est-il un abonnement ?': 'Ist UV Mate Pro ein Abonnement?',
  'Non. UV Mate Pro coûte 14,99 € une seule fois. Il n’y a aucun renouvellement mensuel ou annuel.': 'Nein. UV Mate Pro kostet einmalig 14,99 €. Es gibt keine monatliche oder jährliche Verlängerung.',
  'Que se passe-t-il si j’atteins une limite gratuite ?': 'Was passiert, wenn ich eine kostenlose Grenze erreiche?',
  'Vos éléments existants restent accessibles et modifiables. Seule la création au-delà de la limite est suspendue jusqu’à ce qu’une place se libère ou que vous passiez à Pro.': 'Vorhandene Inhalte bleiben zugänglich und bearbeitbar. Nur das Erstellen über die Grenze hinaus pausiert, bis ein Platz frei wird oder Sie zu Pro wechseln.',
  'Où sont stockées mes données ?': 'Wo werden meine Daten gespeichert?',
  'Les données sont stockées localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Die Daten werden lokal auf Ihrem Gerät gespeichert. Mit Pro können Sie die private iCloud-Synchronisierung zwischen Ihren Apple-Geräten aktivieren.',
  'Sur quels appareils UV Mate fonctionne-t-il ?': 'Auf welchen Geräten läuft UV Mate?',
  'UV Mate est conçu nativement pour iPhone, iPad et Mac, avec une interface adaptée à chaque écran.': 'UV Mate wurde nativ für iPhone, iPad und Mac entwickelt und passt sich jedem Bildschirm an.',
  'La version gratuite expire-t-elle ?': 'Läuft die kostenlose Version ab?',
  'Non. Elle reste gratuite et utilisable aussi longtemps que vous le souhaitez.': 'Nein. Sie bleibt kostenlos und kann zeitlich unbegrenzt genutzt werden.',
  'Bientôt disponible': 'Demnächst verfügbar',
  'Prêt à reprendre le contrôle': 'Bereit, wieder die Kontrolle',
  'de votre atelier ?': 'über Ihre Werkstatt zu übernehmen?',
  'UV Mate arrive sur iPhone, iPad et Mac.': 'UV Mate kommt auf iPhone, iPad und Mac.',
  'Lien App Store à venir': 'App-Store-Link folgt',
  'Assistant d’atelier pour l’impression UV & UV DTF.': 'Werkstattassistent für UV- & UV-DTF-Druck.',
  'Offres': 'Tarife',
  'Assistance': 'Support',
  'Confidentialité': 'Datenschutz',
  'Conditions': 'Bedingungen',
  'FAQ': 'FAQ'
};

const spanish = {
  'Aller au contenu': 'Ir al contenido',
  'Ouvrir le menu': 'Abrir el menú',
  'Fonctionnalités': 'Funciones',
  'Gratuit vs Pro': 'Gratis vs. Pro',
  'Questions': 'Preguntas',
  'Voir les offres': 'Ver planes',
  'Conçu pour les ateliers UV & UV DTF': 'Diseñado para talleres UV y UV DTF',
  'Votre atelier UV.': 'Tu taller UV.',
  'Enfin sous contrôle.': 'Por fin bajo control.',
  'Stock, travaux, recettes, maintenance et rentabilité réunis dans une seule app — sans tableurs éparpillés, sans information perdue.': 'Stock, trabajos, recetas, mantenimiento y rentabilidad en una sola app, sin hojas de cálculo dispersas ni información perdida.',
  'Commencer gratuitement': 'Empezar gratis',
  'Comparer Gratuit et Pro': 'Comparar Gratis y Pro',
  'Sans abonnement': 'Sin suscripción',
  'Données privées': 'Datos privados',
  'iPhone · iPad · Mac': 'iPhone · iPad · Mac',
  'Résumé Gratuit et Pro': 'Resumen Gratis y Pro',
  '1 imprimante active': '1 impresora activa',
  '20 scans réussis par mois': '20 escaneos correctos al mes',
  'Stock, planning, coûts et sauvegarde': 'Stock, planificación, costes y copia',
  'Sans limites': 'Sin límites',
  'Imprimantes, modèles et tâches illimités': 'Impresoras, modelos y trabajos ilimitados',
  'Synchronisation privée iCloud': 'Sincronización privada de iCloud',
  'Rapports PDF & Excel': 'Informes PDF y Excel',
  '+ 24 %': '+24 %',
  'marge ce mois': 'margen este mes',
  'Stock à jour': 'Stock actualizado',
  '12 consommables suivis': '12 artículos controlados',
  'Une seule app pour tout l’atelier': 'Una sola app para todo el taller',
  'iCloud avec Pro': 'iCloud con Pro',
  'Tout ce qui compte, au même endroit': 'Todo lo importante, en un solo lugar',
  'Un parcours cohérent': 'Un flujo coherente',
  'Pilotez. Produisez. Mesurez.': 'Planifica. Produce. Mide.',
  'Chaque écran prolonge l’étape précédente : repérez la priorité, maîtrisez les ressources, puis vérifiez le résultat.': 'Cada pantalla continúa el paso anterior: detecta la prioridad, controla los recursos y comprueba el resultado.',
  'Tableau de bord et alertes du jour': 'Panel y alertas del día',
  'Stock, scan et seuils d’alerte': 'Stock, escaneo y niveles de alerta',
  'Estimation et résultat réel': 'Estimación y resultado real',
  'Moins de temps à chercher.': 'Menos tiempo buscando.',
  'Plus de temps à produire.': 'Más tiempo produciendo.',
  'UV Mate transforme les informations dispersées de votre atelier en décisions simples et immédiates.': 'UV Mate convierte la información dispersa del taller en decisiones claras e inmediatas.',
  'Le bon stock': 'El stock adecuado',
  'Quantités, réservations, seuils d’alerte et liste à commander toujours visibles.': 'Cantidades, reservas, alertas de stock y lista de compra siempre visibles.',
  'Le vrai coût': 'El coste real',
  'Matériaux, temps machine, chiffre d’affaires et bénéfice calculés par travail.': 'Materiales, tiempo de máquina, ingresos y beneficio calculados para cada trabajo.',
  'La prochaine action': 'La siguiente acción',
  'Travaux, retards et entretiens réunis dans un planning lisible.': 'Trabajos, retrasos y mantenimiento reunidos en una planificación clara.',
  'La bonne recette': 'La receta adecuada',
  'Réglages, couches d’encre et tests qualité conservés pour être reproduits.': 'Ajustes, capas de tinta y pruebas de calidad guardados para repetir resultados.',
  'Pilotage quotidien': 'Control diario',
  'Voyez l’atelier tel qu’il est. Agissez avant l’urgence.': 'Ve el taller tal como está. Actúa antes de que sea urgente.',
  'UV Mate vous montre les points d’attention dès l’ouverture : consommables faibles, production à lancer, entretien en retard et activité récente.': 'UV Mate muestra lo que requiere atención al abrirlo: stock bajo, producción pendiente, mantenimiento atrasado y actividad reciente.',
  'Un tableau de bord utile': 'Un panel realmente útil',
  'Les priorités du jour, sans bruit inutile.': 'Las prioridades del día, sin ruido innecesario.',
  'Un planning de production clair': 'Una planificación de producción clara',
  'Les travaux et entretiens des 14 prochains jours.': 'Trabajos y mantenimiento de los próximos 14 días.',
  'Des alertes actionnables': 'Alertas que llevan a la acción',
  'Chaque signal mène directement à la bonne action.': 'Cada aviso lleva directamente a la acción adecuada.',
  'actions à traiter': 'acciones pendientes',
  'Atelier prêt': 'Taller listo',
  'Stock & consommables': 'Stock y consumibles',
  'Chaque millilitre compte. Chaque rupture coûte.': 'Cada mililitro cuenta. Cada rotura de stock cuesta.',
  'Scannez un article, ajustez le stock en quelques secondes et laissez UV Mate suivre les réservations, dates, prix et mouvements.': 'Escanea un artículo, ajusta el stock en segundos y deja que UV Mate controle reservas, fechas, precios y movimientos.',
  'Scan code-barres & QR': 'Escaneo de códigos y QR',
  'Seuils d’alerte': 'Alertas de stock',
  'Étiquettes internes': 'Etiquetas internas',
  'Liste à commander': 'Lista de compra',
  'Stock protégé': 'Stock protegido',
  'Alertes avant la rupture': 'Avisos antes de agotarse',
  'Rentabilité': 'Rentabilidad',
  'Ne devinez plus votre marge. Mesurez-la.': 'Deja de adivinar tu margen. Mídelo.',
  'Comparez l’estimation au résultat réel. Comprenez ce que chaque production vous coûte et ce qu’elle vous rapporte.': 'Compara la estimación con el resultado real. Entiende cuánto cuesta y cuánto aporta cada producción.',
  'Bénéfice estimé': 'Beneficio estimado',
  '286,40 €': '286,40 €',
  'Chiffre d’affaires – matériaux – machine – main-d’œuvre': 'Ingresos – materiales – máquina – mano de obra',
  'Conseiller matériaux': 'Asesor de materiales',
  'Un meilleur point de départ pour chaque support.': 'Un mejor punto de partida para cada material.',
  'Identifiez le matériau, précisez votre contexte et obtenez une recette de départ adaptée à votre imprimante et à votre jeu d’encres.': 'Identifica el material, describe tu contexto y obtén una receta inicial adaptada a tu impresora y juego de tintas.',
  'Acrylique': 'Acrílico',
  'Aluminium': 'Aluminio',
  'Bois': 'Madera',
  'Verre': 'Vidrio',
  'Deux versions, zéro ambiguïté': 'Dos versiones, sin ambigüedades',
  'Commencez gratuitement.': 'Empieza gratis.',
  'Passez à Pro quand l’atelier grandit.': 'Pásate a Pro cuando crezca el taller.',
  'Vos données restent à vous. Aucune limite ne supprime ni ne masque ce que vous avez déjà créé.': 'Tus datos siguen siendo tuyos. Ningún límite borra ni oculta lo que ya has creado.',
  'Gratuit': 'Gratis',
  'Pour démarrer': 'Para empezar',
  'Le plus complet': 'El más completo',
  '14,99 € · une fois': '14,99 € · un solo pago',
  'Imprimantes actives': 'Impresoras activas',
  'Profils et suivi par machine': 'Perfiles y seguimiento por máquina',
  'Illimitées': 'Ilimitadas',
  'Scans code-barres & QR': 'Escaneos de códigos y QR',
  'Seuls les scans réussis sont comptés': 'Solo cuentan los escaneos correctos',
  '20 / mois': '20 / mes',
  'Illimités': 'Ilimitados',
  'Modèles de production': 'Plantillas de producción',
  'Réglages réutilisables': 'Ajustes reutilizables',
  'Tâches ouvertes ou planifiées': 'Trabajos abiertos o planificados',
  'Les archives restent toujours accessibles': 'El archivo siempre sigue disponible',
  'Stock & cycle de production': 'Stock y ciclo de producción',
  'Coûts et bénéfice par tâche': 'Coste y beneficio por trabajo',
  '+ analyses': '+ análisis',
  'Rapports professionnels': 'Informes profesionales',
  'PDF, Excel et CSV mis en forme': 'PDF, Excel y CSV con formato',
  'Synchronisation iCloud': 'Sincronización con iCloud',
  'Entre vos appareils Apple': 'Entre tus dispositivos Apple',
  'Étiquettes groupées A4': 'Etiquetas agrupadas en A4',
  'La version gratuite inclut aussi sauvegarde manuelle, export CSV brut, maintenance essentielle et conseiller matériaux.': 'La versión gratuita también incluye copia manual, exportación CSV, mantenimiento esencial y Asesor de materiales.',
  'UV Mate Gratuit': 'UV Mate Gratis',
  'Tout pour bien démarrer.': 'Todo para empezar bien.',
  'Un petit atelier, une imprimante, et les outils essentiels sans limite de temps.': 'Un pequeño taller, una impresora y las herramientas esenciales sin límite de tiempo.',
  '0 €': '0 €',
  'pour toujours': 'para siempre',
  '1 imprimante active': '1 impresora activa',
  '20 scans réussis par mois': '20 escaneos correctos al mes',
  '5 modèles et 10 tâches en cours': '5 plantillas y 10 trabajos abiertos',
  'Stock, planning, coûts et sauvegarde': 'Stock, planificación, costes y copia de seguridad',
  'Être informé du lancement': 'Recibir noticias del lanzamiento',
  'Votre atelier, sans limites.': 'Tu taller, sin límites.',
  'Pour gagner du temps, travailler sur tous vos appareils et accompagner votre croissance.': 'Ahorra tiempo, trabaja en todos tus dispositivos y acompaña el crecimiento del taller.',
  '14,99 €': '14,99 €',
  'achat unique': 'pago único',
  'Imprimantes, modèles et tâches illimités': 'Impresoras, plantillas y trabajos ilimitados',
  'Scans illimités': 'Escaneos ilimitados',
  'Synchronisation privée iCloud': 'Sincronización privada con iCloud',
  'Rapports PDF & Excel': 'Informes PDF y Excel',
  'Prévisions et analyses avancées': 'Previsiones y análisis avanzados',
  'Choisir UV Mate Pro': 'Elegir UV Mate Pro',
  'Aucun abonnement · Accès Pro permanent': 'Sin suscripción · Acceso Pro permanente',
  'Meilleur choix': 'Mejor opción',
  'Questions fréquentes': 'Preguntas frecuentes',
  'Avant de vous lancer.': 'Antes de empezar.',
  'Le modèle est volontairement simple : une app utile gratuitement, un seul achat pour aller plus loin.': 'El modelo es sencillo a propósito: una app útil gratis y un solo pago para llegar más lejos.',
  'UV Mate Pro est-il un abonnement ?': '¿UV Mate Pro es una suscripción?',
  'Non. UV Mate Pro coûte 14,99 € une seule fois. Il n’y a aucun renouvellement mensuel ou annuel.': 'No. UV Mate Pro cuesta 14,99 € una sola vez. No hay renovación mensual ni anual.',
  'Que se passe-t-il si j’atteins une limite gratuite ?': '¿Qué ocurre si alcanzo un límite gratuito?',
  'Vos éléments existants restent accessibles et modifiables. Seule la création au-delà de la limite est suspendue jusqu’à ce qu’une place se libère ou que vous passiez à Pro.': 'Tus elementos existentes siguen accesibles y editables. Solo se pausa la creación por encima del límite hasta liberar espacio o pasar a Pro.',
  'Où sont stockées mes données ?': '¿Dónde se guardan mis datos?',
  'Les données sont stockées localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Los datos se guardan localmente en tu dispositivo. Con Pro puedes activar la sincronización privada de iCloud entre tus dispositivos Apple.',
  'Sur quels appareils UV Mate fonctionne-t-il ?': '¿En qué dispositivos funciona UV Mate?',
  'UV Mate est conçu nativement pour iPhone, iPad et Mac, avec une interface adaptée à chaque écran.': 'UV Mate está diseñado de forma nativa para iPhone, iPad y Mac, con una interfaz adaptada a cada pantalla.',
  'La version gratuite expire-t-elle ?': '¿Caduca la versión gratuita?',
  'Non. Elle reste gratuite et utilisable aussi longtemps que vous le souhaitez.': 'No. Sigue siendo gratuita y puedes usarla todo el tiempo que quieras.',
  'Bientôt disponible': 'Próximamente',
  'Prêt à reprendre le contrôle': '¿Listo para recuperar el control',
  'de votre atelier ?': 'de tu taller?',
  'UV Mate arrive sur iPhone, iPad et Mac.': 'UV Mate llegará a iPhone, iPad y Mac.',
  'Lien App Store à venir': 'Enlace de App Store próximamente',
  'Assistant d’atelier pour l’impression UV & UV DTF.': 'Asistente de taller para impresión UV y UV DTF.',
  'Offres': 'Planes',
  'Assistance': 'Soporte',
  'Confidentialité': 'Privacidad',
  'Conditions': 'Condiciones',
  'FAQ': 'Preguntas'
};

const originalText = new WeakMap();
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
    const parent = node.parentElement;
    if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName) || !node.nodeValue.trim()) {
      return NodeFilter.FILTER_REJECT;
    }
    return NodeFilter.FILTER_ACCEPT;
  }
});

const textNodes = [];
while (walker.nextNode()) {
  const node = walker.currentNode;
  originalText.set(node, node.nodeValue);
  textNodes.push(node);
}

const localizedAttributes = new Map();
document.querySelectorAll('[alt], [aria-label]').forEach((element) => {
  const values = {};
  if (element.hasAttribute('alt')) values.alt = element.getAttribute('alt');
  if (element.hasAttribute('aria-label')) values['aria-label'] = element.getAttribute('aria-label');
  localizedAttributes.set(element, values);
});

const englishAttributes = {
  'UV Mate, accueil': 'UV Mate, home',
  'Navigation principale': 'Main navigation',
  'Ouvrir le menu': 'Open menu',
  'Choisir la langue': 'Choose language',
  'Points clés': 'Key benefits',
  'Aperçu de UV Mate sur iPhone et iPad': 'UV Mate preview on iPhone and iPad',
  'Tableau de bord de l’atelier UV Mate sur iPad': 'UV Mate workshop dashboard on iPad',
  'Tableau de bord UV Mate sur iPhone': 'UV Mate dashboard on iPhone',
  'Écran d’accueil de l’atelier UV Mate': 'UV Mate workshop home screen',
  'Gestion du stock et des consommables dans UV Mate': 'Inventory and supplies management in UV Mate',
  'Rapports de production, coûts et bénéfices dans UV Mate': 'Production, cost and profit reports in UV Mate',
  'Conseiller matériaux UV Mate': 'UV Mate Material Advisor',
  'Lien App Store à ajouter avant la publication': 'App Store link to add before publishing'
};

const germanAttributes = {
  'UV Mate, accueil': 'UV Mate, Startseite',
  'Navigation principale': 'Hauptnavigation',
  'Ouvrir le menu': 'Menü öffnen',
  'Choisir la langue': 'Sprache auswählen',
  'Points clés': 'Wichtigste Vorteile',
  'Aperçu de UV Mate sur iPhone et iPad': 'Vorschau von UV Mate auf iPhone und iPad',
  'Tableau de bord de l’atelier UV Mate sur iPad': 'UV-Mate-Werkstattübersicht auf dem iPad',
  'Tableau de bord UV Mate sur iPhone': 'UV-Mate-Übersicht auf dem iPhone',
  'Écran d’accueil de l’atelier UV Mate': 'Startbildschirm der UV-Mate-Werkstatt',
  'Gestion du stock et des consommables dans UV Mate': 'Lager- und Verbrauchsmaterialverwaltung in UV Mate',
  'Rapports de production, coûts et bénéfices dans UV Mate': 'Produktions-, Kosten- und Gewinnberichte in UV Mate',
  'Conseiller matériaux UV Mate': 'UV Mate Materialberater',
  'Lien App Store à ajouter avant la publication': 'App-Store-Link vor der Veröffentlichung ergänzen'
};

const spanishAttributes = {
  'UV Mate, accueil': 'UV Mate, inicio',
  'Navigation principale': 'Navegación principal',
  'Ouvrir le menu': 'Abrir el menú',
  'Choisir la langue': 'Elegir idioma',
  'Points clés': 'Ventajas principales',
  'Aperçu de UV Mate sur iPhone et iPad': 'Vista previa de UV Mate en iPhone y iPad',
  'Tableau de bord de l’atelier UV Mate sur iPad': 'Panel del taller UV Mate en iPad',
  'Tableau de bord UV Mate sur iPhone': 'Panel de UV Mate en iPhone',
  'Écran d’accueil de l’atelier UV Mate': 'Pantalla de inicio del taller UV Mate',
  'Gestion du stock et des consommables dans UV Mate': 'Gestión de stock y consumibles en UV Mate',
  'Rapports de production, coûts et bénéfices dans UV Mate': 'Informes de producción, costes y beneficios en UV Mate',
  'Conseiller matériaux UV Mate': 'Asesor de materiales de UV Mate',
  'Lien App Store à ajouter avant la publication': 'Añadir el enlace de App Store antes de publicar'
};

const metadata = {
  fr: {
    title: 'UV Mate — L’atelier UV, enfin sous contrôle',
    description: 'UV Mate réunit stock, travaux, recettes, maintenance et rentabilité de votre atelier d’impression UV sur iPhone, iPad et Mac.'
  },
  en: {
    title: 'UV Mate — Your UV workshop, finally under control',
    description: 'UV Mate brings inventory, jobs, recipes, maintenance and profitability together for your UV printing workshop on iPhone, iPad and Mac.'
  },
  de: {
    title: 'UV Mate — Ihre UV-Werkstatt, endlich unter Kontrolle',
    description: 'UV Mate vereint Lager, Aufträge, Rezepte, Wartung und Rentabilität Ihrer UV-Druckwerkstatt auf iPhone, iPad und Mac.'
  },
  es: {
    title: 'UV Mate — Tu taller UV, por fin bajo control',
    description: 'UV Mate reúne stock, trabajos, recetas, mantenimiento y rentabilidad de tu taller de impresión UV en iPhone, iPad y Mac.'
  }
};

const translations = { en: english, de: german, es: spanish };
const attributeTranslations = {
  en: englishAttributes,
  de: germanAttributes,
  es: spanishAttributes
};

function translateTextNode(node, language) {
  const source = originalText.get(node);
  const trimmed = source.trim();
  const replacement = language === 'fr'
    ? trimmed
    : (translations[language]?.[trimmed] ?? trimmed);
  node.nodeValue = source.replace(trimmed, replacement);
}

function setLanguage(language) {
  const nextLanguage = ['fr', 'en', 'de', 'es'].includes(language) ? language : 'fr';
  document.documentElement.lang = nextLanguage;
  document.title = metadata[nextLanguage].title;
  document.querySelector('meta[name="description"]').setAttribute('content', metadata[nextLanguage].description);

  textNodes.forEach((node) => translateTextNode(node, nextLanguage));
  localizedAttributes.forEach((attributes, element) => {
    Object.entries(attributes).forEach(([name, source]) => {
      const translated = nextLanguage === 'fr'
        ? source
        : (attributeTranslations[nextLanguage]?.[source] ?? source);
      element.setAttribute(name, translated);
    });
  });

  document.querySelectorAll('[data-shot]').forEach((image) => {
    image.src = `assets/${image.dataset.shot}-${nextLanguage}.png`;
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === nextLanguage));
  });
  try {
    localStorage.setItem('uv-mate-site-language', nextLanguage);
  } catch (_) {
    // Some browsers restrict storage for local file previews; the switch still works.
  }
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

let savedLanguage = 'fr';
try {
  savedLanguage = localStorage.getItem('uv-mate-site-language') || 'fr';
} catch (_) {
  savedLanguage = 'fr';
}
setLanguage(savedLanguage);

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}
