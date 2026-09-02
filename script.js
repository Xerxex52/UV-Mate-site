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
  'Pilotage S3/P4': 'S3/P4 control',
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
  'Pilotage distant S3 & P4': 'Remote control with S3 & P4',
  'L’iPhone prépare.': 'The iPhone prepares.',
  'L’atelier continue.': 'The workshop keeps moving.',
  'Envoyez vos tâches depuis UV Mate vers un contrôleur S3 ou P4. La production peut avancer hors ligne, puis les tâches terminées reviennent automatiquement dans l’iPhone dès la reconnexion.': 'Send jobs from UV Mate to an S3 or P4 controller. Production can keep moving offline, and completed jobs return automatically to the iPhone when it reconnects.',
  'Préparez sur l’iPhone': 'Prepare on iPhone',
  'Produisez hors ligne': 'Produce offline',
  'Récupérez les résultats': 'Retrieve the results',
  'Application principale': 'Main app',
  'UV Mate': 'UV Mate',
  'sur iPhone': 'on iPhone',
  'Écrans d’atelier': 'Workshop displays',
  'Fonctionnement hors ligne': 'Offline operation',
  'Au retour': 'On return',
  'Tâches et compteurs synchronisés': 'Jobs and counters synchronized',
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
  'Pilotage S3/P4': 'S3/P4-Steuerung',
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
  'Pilotage distant S3 & P4': 'Fernsteuerung mit S3 & P4',
  'L’iPhone prépare.': 'Das iPhone bereitet vor.',
  'L’atelier continue.': 'Die Werkstatt arbeitet weiter.',
  'Envoyez vos tâches depuis UV Mate vers un contrôleur S3 ou P4. La production peut avancer hors ligne, puis les tâches terminées reviennent automatiquement dans l’iPhone dès la reconnexion.': 'Senden Sie Aufträge aus UV Mate an einen S3- oder P4-Controller. Die Produktion läuft offline weiter und erledigte Aufträge werden beim erneuten Verbinden automatisch auf das iPhone übertragen.',
  'Préparez sur l’iPhone': 'Auf dem iPhone vorbereiten',
  'Produisez hors ligne': 'Offline produzieren',
  'Récupérez les résultats': 'Ergebnisse übernehmen',
  'Application principale': 'Haupt-App',
  'UV Mate': 'UV Mate',
  'sur iPhone': 'auf dem iPhone',
  'Écrans d’atelier': 'Werkstatt-Displays',
  'Fonctionnement hors ligne': 'Offline-Betrieb',
  'Au retour': 'Bei der Rückkehr',
  'Tâches et compteurs synchronisés': 'Aufträge und Zähler synchronisiert',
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
  'Pilotage S3/P4': 'Control S3/P4',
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
  'Pilotage distant S3 & P4': 'Control remoto con S3 y P4',
  'L’iPhone prépare.': 'El iPhone prepara.',
  'L’atelier continue.': 'El taller continúa.',
  'Envoyez vos tâches depuis UV Mate vers un contrôleur S3 ou P4. La production peut avancer hors ligne, puis les tâches terminées reviennent automatiquement dans l’iPhone dès la reconnexion.': 'Envía los trabajos desde UV Mate a un controlador S3 o P4. La producción puede continuar sin conexión y los trabajos terminados vuelven automáticamente al iPhone cuando se reconecta.',
  'Préparez sur l’iPhone': 'Prepara en el iPhone',
  'Produisez hors ligne': 'Produce sin conexión',
  'Récupérez les résultats': 'Recupera los resultados',
  'Application principale': 'Aplicación principal',
  'UV Mate': 'UV Mate',
  'sur iPhone': 'en iPhone',
  'Écrans d’atelier': 'Pantallas del taller',
  'Fonctionnement hors ligne': 'Funcionamiento sin conexión',
  'Au retour': 'Al volver',
  'Tâches et compteurs synchronisés': 'Trabajos y contadores sincronizados',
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

Object.assign(english, {
  'Comment ça marche': 'How it works',
  'L’application': 'The app',
  'Les offres': 'Plans',
  'L’atelier avance.': 'The workshop keeps moving.',
  'Même sans votre iPhone.': 'Even without your iPhone.',
  'Préparez vos tâches sur l’iPhone. Exécutez-les près de la machine sur un écran S3 ou P4. UV Mate réunit le suivi, le stock et les résultats sans double saisie.': 'Prepare jobs on your iPhone. Run them beside the machine on an S3 or P4 display. UV Mate keeps tracking, inventory and results together without duplicate entry.',
  'Voir le fonctionnement': 'See how it works',
  'Découvrir l’application': 'Discover the app',
  'Travail hors ligne': 'Offline work',
  'Près de la machine': 'Beside the machine',
  'Deux formats': 'Two formats',
  'S3 · 7 pouces': 'S3 · 7-inch',
  'P4 · 7 pouces': 'P4 · 7-inch',
  'La tâche continue hors ligne.': 'The job continues offline.',
  'Le résultat remonte dès la reconnexion.': 'The result returns when reconnected.',
  'Une tâche, un seul parcours': 'One job, one workflow',
  'Du bureau à la dernière pièce.': 'From the desk to the final piece.',
  'Sans ressaisie.': 'No duplicate entry.',
  'UV Mate garde le fil entre la préparation, la production et le suivi. Chacun voit ce qu’il doit faire, là où il travaille.': 'UV Mate keeps preparation, production and tracking connected. Everyone sees what to do, where they work.',
  'Sur votre iPhone': 'On your iPhone',
  'Préparez le travail au calme.': 'Prepare the job away from the machine.',
  'Support, quantité, recette et date : la tâche est prête avant d’arriver devant l’imprimante.': 'Material, quantity, recipe and date: the job is ready before you reach the printer.',
  'Sur l’écran S3 ou P4': 'On the S3 or P4 display',
  'Produisez sans garder le téléphone à côté.': 'Produce without keeping the phone nearby.',
  'L’opérateur suit les étapes, compte les pièces et termine la tâche directement près de la machine, même hors ligne.': 'The operator follows the steps, counts pieces and completes the job beside the machine, even offline.',
  'De retour sur l’iPhone': 'Back on the iPhone',
  'Retrouvez le résultat, déjà enregistré.': 'Find the result already recorded.',
  'Pièces terminées, consommation et historique reviennent dans l’app dès que l’iPhone retrouve le contrôleur.': 'Completed pieces, usage and history return to the app as soon as the iPhone reconnects to the controller.',
  'Votre atelier dans la poche': 'Your workshop in your pocket',
  'Les réponses utiles.': 'The answers that matter.',
  'Avant que le problème arrive.': 'Before a problem happens.',
  'Aujourd’hui': 'Today',
  'Qu’est-ce que je dois faire maintenant ?': 'What should I do now?',
  'Tâches, retards et maintenance apparaissent dès l’ouverture.': 'Jobs, delays and maintenance appear as soon as you open the app.',
  'Avant la rupture': 'Before you run out',
  'Est-ce qu’il me reste assez de matière ?': 'Do I have enough material left?',
  'Quantités, réservations et seuils d’alerte restent visibles.': 'Quantities, reservations and low-stock thresholds stay visible.',
  'Après production': 'After production',
  'Est-ce que ce travail m’a vraiment rapporté ?': 'Did this job really make money?',
  'Coûts, chiffre d’affaires et bénéfice sont réunis par tâche.': 'Costs, revenue and profit are grouped by job.',
  'Aussi sur iPad': 'Also on iPad',
  'Quand vous voulez voir tout l’atelier d’un coup.': 'When you want to see the whole workshop at once.',
  'La même information, avec plus d’espace pour le planning, le stock et les tâches. La barre latérale garde chaque partie de l’atelier à portée de main.': 'The same information, with more room for schedules, inventory and jobs. The sidebar keeps every part of the workshop within reach.',
  'avec synchronisation iCloud Pro': 'with Pro iCloud sync',
  'Simple dès le départ': 'Simple from the start',
  'Essayez gratuitement.': 'Try it free.',
  'Passez à Pro une seule fois.': 'Upgrade to Pro once.',
  'Pas d’abonnement et aucune donnée supprimée si vous restez sur la version gratuite.': 'No subscription, and no data is deleted if you stay on the free version.',
  'Pour organiser un premier atelier et vérifier que UV Mate vous convient.': 'Organize your first workshop and see whether UV Mate fits your needs.',
  'Stock, tâches, coûts et maintenance': 'Inventory, jobs, costs and maintenance',
  'Pour synchroniser vos appareils et supprimer les limites de l’atelier.': 'Sync your devices and remove workshop limits.',
  'Rapports PDF, Excel et CSV': 'PDF, Excel and CSV reports',
  'Analyses et prévisions avancées': 'Advanced analytics and forecasts',
  'Achat unique': 'One-time purchase',
  'Bientôt sur l’App Store': 'Coming soon to the App Store',
  'Ce qu’il faut savoir.': 'What you need to know.',
  'Faut-il garder l’iPhone près de la machine ?': 'Must the iPhone stay near the machine?',
  'Non. Une fois la tâche transmise, l’écran S3 ou P4 peut guider la production et enregistrer sa fin hors ligne. Les données reviennent dans UV Mate à la reconnexion.': 'No. Once sent, the S3 or P4 display can guide production and record completion offline. The data returns to UV Mate when reconnected.',
  'Dois-je posséder un écran S3 ou P4 ?': 'Do I need an S3 or P4 display?',
  'Non. L’app fonctionne seule sur iPhone, iPad et Mac. Les écrans S3 et P4 ajoutent le suivi autonome directement dans l’atelier.': 'No. The app works on its own on iPhone, iPad and Mac. S3 and P4 displays add standalone tracking directly in the workshop.',
  'Non. UV Mate Pro coûte 14,99 € une seule fois, sans renouvellement mensuel ou annuel.': 'No. UV Mate Pro costs €14.99 once, with no monthly or yearly renewal.',
  'Les données restent localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Data stays locally on your device. With Pro, you can enable private iCloud sync across your Apple devices.',
  'Votre prochain travail commence ici.': 'Your next job starts here.'
});
Object.assign(english, {
  'Préparez vos tâches sur l’iPhone. Près de l’imprimante, un écran tactile basé sur ESP32-S3 ou ESP32-P4 affiche les instructions, compte les pièces et continue de fonctionner hors ligne.': 'Prepare jobs on your iPhone. Beside the printer, an ESP32-S3 or ESP32-P4 touchscreen shows instructions, counts pieces and keeps working offline.',
  'Écran tactile d’atelier': 'Workshop touchscreen', 'À côté de l’imprimante': 'Beside the printer',
  'Écran ESP32-S3': 'ESP32-S3 display', 'Écran ESP32-P4': 'ESP32-P4 display',
  'La fiche de travail reste devant l’opérateur.': 'The job sheet stays in front of the operator.',
  'Instructions, compteur de pièces et validation finale, même sans l’iPhone.': 'Instructions, piece counter and final confirmation, even without the iPhone.',
  'Sur l’écran tactile près de l’imprimante': 'On the touchscreen beside the printer',
  'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail directement devant la machine, même hors ligne.': 'The operator sees the recipe, follows each step, counts pieces and completes the job at the machine, even offline.',
  'Pièces terminées, consommation et historique reviennent automatiquement dans l’app dès que l’iPhone se reconnecte à l’écran.': 'Completed pieces, usage and history return automatically when the iPhone reconnects to the display.',
  'À quoi sert l’écran placé près de l’imprimante ?': 'What is the display beside the printer for?',
  'Il affiche la fiche du travail, les instructions, la recette et le compteur de pièces. L’opérateur peut avancer et terminer la tâche sans garder l’iPhone à côté.': 'It shows the job sheet, instructions, recipe and piece counter. The operator can complete the job without keeping the iPhone nearby.',
  'Dois-je acheter cet écran pour utiliser UV Mate ?': 'Do I need to buy this display to use UV Mate?',
  'Non. L’application fonctionne seule sur iPhone, iPad et Mac. L’écran d’atelier est une extension facultative pour travailler directement devant l’imprimante, y compris hors ligne. Deux plateformes sont compatibles : ESP32-S3 et ESP32-P4.': 'No. The app works by itself on iPhone, iPad and Mac. The workshop display is optional and supports offline work beside the printer. Two platforms are compatible: ESP32-S3 and ESP32-P4.'
});

Object.assign(german, {
  'Comment ça marche': 'So funktioniert es', 'L’application': 'Die App', 'Les offres': 'Tarife',
  'L’atelier avance.': 'Die Werkstatt arbeitet weiter.', 'Même sans votre iPhone.': 'Auch ohne Ihr iPhone.',
  'Préparez vos tâches sur l’iPhone. Exécutez-les près de la machine sur un écran S3 ou P4. UV Mate réunit le suivi, le stock et les résultats sans double saisie.': 'Bereiten Sie Aufträge auf dem iPhone vor und führen Sie sie an der Maschine auf einem S3- oder P4-Display aus. UV Mate verbindet Fortschritt, Lager und Ergebnisse ohne doppelte Eingabe.',
  'Voir le fonctionnement': 'Funktionsweise ansehen', 'Découvrir l’application': 'App entdecken', 'Travail hors ligne': 'Offline arbeiten',
  'Près de la machine': 'An der Maschine', 'Deux formats': 'Zwei Formate', 'S3 · 7 pouces': 'S3 · 7 Zoll', 'P4 · 7 pouces': 'P4 · 7 Zoll', 'La tâche continue hors ligne.': 'Der Auftrag läuft offline weiter.', 'Le résultat remonte dès la reconnexion.': 'Das Ergebnis kommt bei der Verbindung zurück.',
  'Une tâche, un seul parcours': 'Ein Auftrag, ein Ablauf', 'Du bureau à la dernière pièce.': 'Vom Schreibtisch bis zum letzten Teil.', 'Sans ressaisie.': 'Ohne doppelte Eingabe.',
  'UV Mate garde le fil entre la préparation, la production et le suivi. Chacun voit ce qu’il doit faire, là où il travaille.': 'UV Mate verbindet Vorbereitung, Produktion und Auswertung. Jeder sieht dort, wo er arbeitet, was zu tun ist.',
  'Sur votre iPhone': 'Auf Ihrem iPhone', 'Préparez le travail au calme.': 'Bereiten Sie den Auftrag in Ruhe vor.',
  'Support, quantité, recette et date : la tâche est prête avant d’arriver devant l’imprimante.': 'Material, Menge, Rezept und Termin: Der Auftrag ist bereit, bevor Sie am Drucker stehen.',
  'Sur l’écran S3 ou P4': 'Auf dem S3- oder P4-Display', 'Produisez sans garder le téléphone à côté.': 'Produzieren Sie ohne Telefon neben der Maschine.',
  'L’opérateur suit les étapes, compte les pièces et termine la tâche directement près de la machine, même hors ligne.': 'Der Bediener folgt den Schritten, zählt Teile und beendet den Auftrag direkt an der Maschine – auch offline.',
  'De retour sur l’iPhone': 'Zurück auf dem iPhone', 'Retrouvez le résultat, déjà enregistré.': 'Das Ergebnis ist bereits erfasst.',
  'Pièces terminées, consommation et historique reviennent dans l’app dès que l’iPhone retrouve le contrôleur.': 'Fertige Teile, Verbrauch und Verlauf kehren in die App zurück, sobald sich das iPhone wieder verbindet.',
  'Votre atelier dans la poche': 'Ihre Werkstatt in der Tasche', 'Les réponses utiles.': 'Die Antworten, die zählen.', 'Avant que le problème arrive.': 'Bevor ein Problem entsteht.',
  'Aujourd’hui': 'Heute', 'Qu’est-ce que je dois faire maintenant ?': 'Was muss ich jetzt tun?', 'Tâches, retards et maintenance apparaissent dès l’ouverture.': 'Aufträge, Verzögerungen und Wartung erscheinen direkt beim Öffnen.',
  'Avant la rupture': 'Vor dem Engpass', 'Est-ce qu’il me reste assez de matière ?': 'Habe ich noch genug Material?', 'Quantités, réservations et seuils d’alerte restent visibles.': 'Mengen, Reservierungen und Mindestbestände bleiben sichtbar.',
  'Après production': 'Nach der Produktion', 'Est-ce que ce travail m’a vraiment rapporté ?': 'Hat sich dieser Auftrag wirklich gelohnt?', 'Coûts, chiffre d’affaires et bénéfice sont réunis par tâche.': 'Kosten, Umsatz und Gewinn werden pro Auftrag zusammengeführt.',
  'Aussi sur iPad': 'Auch auf dem iPad', 'Quand vous voulez voir tout l’atelier d’un coup.': 'Wenn Sie die ganze Werkstatt auf einmal sehen möchten.',
  'La même information, avec plus d’espace pour le planning, le stock et les tâches. La barre latérale garde chaque partie de l’atelier à portée de main.': 'Dieselben Informationen mit mehr Platz für Planung, Lager und Aufträge. Die Seitenleiste hält jeden Bereich griffbereit.',
  'avec synchronisation iCloud Pro': 'mit Pro iCloud-Synchronisierung', 'Simple dès le départ': 'Von Anfang an einfach', 'Essayez gratuitement.': 'Kostenlos testen.', 'Passez à Pro une seule fois.': 'Einmalig auf Pro wechseln.',
  'Pas d’abonnement et aucune donnée supprimée si vous restez sur la version gratuite.': 'Kein Abonnement und keine gelöschten Daten, wenn Sie kostenlos bleiben.',
  'Pour organiser un premier atelier et vérifier que UV Mate vous convient.': 'Organisieren Sie Ihre erste Werkstatt und testen Sie, ob UV Mate passt.', 'Stock, tâches, coûts et maintenance': 'Lager, Aufträge, Kosten und Wartung',
  'Pour synchroniser vos appareils et supprimer les limites de l’atelier.': 'Synchronisieren Sie Ihre Geräte und heben Sie Werkstattlimits auf.', 'Rapports PDF, Excel et CSV': 'PDF-, Excel- und CSV-Berichte', 'Analyses et prévisions avancées': 'Erweiterte Analysen und Prognosen',
  'Achat unique': 'Einmalkauf', 'Bientôt sur l’App Store': 'Bald im App Store', 'Ce qu’il faut savoir.': 'Was Sie wissen sollten.',
  'Faut-il garder l’iPhone près de la machine ?': 'Muss das iPhone an der Maschine bleiben?', 'Non. Une fois la tâche transmise, l’écran S3 ou P4 peut guider la production et enregistrer sa fin hors ligne. Les données reviennent dans UV Mate à la reconnexion.': 'Nein. Nach der Übertragung führt das S3- oder P4-Display offline durch die Produktion und speichert den Abschluss. Bei der Verbindung kommen die Daten zurück.',
  'Dois-je posséder un écran S3 ou P4 ?': 'Benötige ich ein S3- oder P4-Display?', 'Non. L’app fonctionne seule sur iPhone, iPad et Mac. Les écrans S3 et P4 ajoutent le suivi autonome directement dans l’atelier.': 'Nein. Die App funktioniert allein auf iPhone, iPad und Mac. S3- und P4-Displays ergänzen die autonome Verfolgung in der Werkstatt.',
  'Non. UV Mate Pro coûte 14,99 € une seule fois, sans renouvellement mensuel ou annuel.': 'Nein. UV Mate Pro kostet einmalig 14,99 €, ohne monatliche oder jährliche Verlängerung.', 'Les données restent localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Die Daten bleiben lokal auf Ihrem Gerät. Mit Pro können Sie die private iCloud-Synchronisierung aktivieren.',
  'Votre prochain travail commence ici.': 'Ihr nächster Auftrag beginnt hier.'
});
Object.assign(german, {
  'Préparez vos tâches sur l’iPhone. Près de l’imprimante, un écran tactile basé sur ESP32-S3 ou ESP32-P4 affiche les instructions, compte les pièces et continue de fonctionner hors ligne.': 'Bereiten Sie Aufträge auf dem iPhone vor. Neben dem Drucker zeigt ein ESP32-S3- oder ESP32-P4-Touchscreen Anweisungen und Stückzahlen und arbeitet offline weiter.',
  'Écran tactile d’atelier': 'Werkstatt-Touchscreen', 'À côté de l’imprimante': 'Neben dem Drucker', 'Écran ESP32-S3': 'ESP32-S3-Display', 'Écran ESP32-P4': 'ESP32-P4-Display',
  'La fiche de travail reste devant l’opérateur.': 'Das Auftragsblatt bleibt beim Bediener.', 'Instructions, compteur de pièces et validation finale, même sans l’iPhone.': 'Anweisungen, Stückzähler und Abschluss auch ohne iPhone.',
  'Sur l’écran tactile près de l’imprimante': 'Auf dem Touchscreen neben dem Drucker', 'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail directement devant la machine, même hors ligne.': 'Der Bediener sieht das Rezept, folgt den Schritten, zählt Teile und beendet den Auftrag direkt an der Maschine – auch offline.',
  'Pièces terminées, consommation et historique reviennent automatiquement dans l’app dès que l’iPhone se reconnecte à l’écran.': 'Fertige Teile, Verbrauch und Verlauf kehren automatisch zurück, sobald sich das iPhone wieder mit dem Display verbindet.',
  'À quoi sert l’écran placé près de l’imprimante ?': 'Wozu dient das Display neben dem Drucker?', 'Il affiche la fiche du travail, les instructions, la recette et le compteur de pièces. L’opérateur peut avancer et terminer la tâche sans garder l’iPhone à côté.': 'Es zeigt Auftragsblatt, Anweisungen, Rezept und Stückzähler. Der Bediener kann den Auftrag ohne iPhone daneben abschließen.',
  'Dois-je acheter cet écran pour utiliser UV Mate ?': 'Muss ich dieses Display kaufen?', 'Non. L’application fonctionne seule sur iPhone, iPad et Mac. L’écran d’atelier est une extension facultative pour travailler directement devant l’imprimante, y compris hors ligne. Deux plateformes sont compatibles : ESP32-S3 et ESP32-P4.': 'Nein. Die App funktioniert allein auf iPhone, iPad und Mac. Das Werkstatt-Display ist optional und arbeitet auch offline. Kompatibel sind ESP32-S3 und ESP32-P4.'
});

Object.assign(spanish, {
  'Comment ça marche': 'Cómo funciona', 'L’application': 'La aplicación', 'Les offres': 'Planes',
  'L’atelier avance.': 'El taller sigue avanzando.', 'Même sans votre iPhone.': 'Incluso sin tu iPhone.',
  'Préparez vos tâches sur l’iPhone. Exécutez-les près de la machine sur un écran S3 ou P4. UV Mate réunit le suivi, le stock et les résultats sans double saisie.': 'Prepara los trabajos en el iPhone y ejecútalos junto a la máquina en una pantalla S3 o P4. UV Mate reúne seguimiento, stock y resultados sin duplicar datos.',
  'Voir le fonctionnement': 'Ver cómo funciona', 'Découvrir l’application': 'Descubrir la app', 'Travail hors ligne': 'Trabajo sin conexión',
  'Près de la machine': 'Junto a la máquina', 'Deux formats': 'Dos formatos', 'S3 · 7 pouces': 'S3 · 7 pulgadas', 'P4 · 7 pouces': 'P4 · 7 pulgadas', 'La tâche continue hors ligne.': 'El trabajo continúa sin conexión.', 'Le résultat remonte dès la reconnexion.': 'El resultado vuelve al reconectar.',
  'Une tâche, un seul parcours': 'Un trabajo, un solo proceso', 'Du bureau à la dernière pièce.': 'Del escritorio a la última pieza.', 'Sans ressaisie.': 'Sin volver a introducir datos.',
  'UV Mate garde le fil entre la préparation, la production et le suivi. Chacun voit ce qu’il doit faire, là où il travaille.': 'UV Mate conecta preparación, producción y seguimiento. Cada persona ve lo que debe hacer donde trabaja.',
  'Sur votre iPhone': 'En tu iPhone', 'Préparez le travail au calme.': 'Prepara el trabajo con calma.', 'Support, quantité, recette et date : la tâche est prête avant d’arriver devant l’imprimante.': 'Material, cantidad, receta y fecha: el trabajo está listo antes de llegar a la impresora.',
  'Sur l’écran S3 ou P4': 'En la pantalla S3 o P4', 'Produisez sans garder le téléphone à côté.': 'Produce sin tener el teléfono al lado.', 'L’opérateur suit les étapes, compte les pièces et termine la tâche directement près de la machine, même hors ligne.': 'El operario sigue los pasos, cuenta las piezas y termina el trabajo junto a la máquina, incluso sin conexión.',
  'De retour sur l’iPhone': 'De vuelta en el iPhone', 'Retrouvez le résultat, déjà enregistré.': 'Encuentra el resultado ya registrado.', 'Pièces terminées, consommation et historique reviennent dans l’app dès que l’iPhone retrouve le contrôleur.': 'Las piezas terminadas, el consumo y el historial vuelven a la app al reconectar el iPhone con el controlador.',
  'Votre atelier dans la poche': 'Tu taller en el bolsillo', 'Les réponses utiles.': 'Las respuestas que importan.', 'Avant que le problème arrive.': 'Antes de que aparezca el problema.',
  'Aujourd’hui': 'Hoy', 'Qu’est-ce que je dois faire maintenant ?': '¿Qué debo hacer ahora?', 'Tâches, retards et maintenance apparaissent dès l’ouverture.': 'Trabajos, retrasos y mantenimiento aparecen al abrir la app.',
  'Avant la rupture': 'Antes de quedarse sin stock', 'Est-ce qu’il me reste assez de matière ?': '¿Me queda suficiente material?', 'Quantités, réservations et seuils d’alerte restent visibles.': 'Cantidades, reservas y alertas de stock permanecen visibles.',
  'Après production': 'Después de producir', 'Est-ce que ce travail m’a vraiment rapporté ?': '¿Este trabajo ha sido realmente rentable?', 'Coûts, chiffre d’affaires et bénéfice sont réunis par tâche.': 'Costes, ingresos y beneficio se agrupan por trabajo.',
  'Aussi sur iPad': 'También en iPad', 'Quand vous voulez voir tout l’atelier d’un coup.': 'Cuando quieres ver todo el taller de un vistazo.', 'La même information, avec plus d’espace pour le planning, le stock et les tâches. La barre latérale garde chaque partie de l’atelier à portée de main.': 'La misma información, con más espacio para planificación, stock y trabajos. La barra lateral mantiene todo el taller al alcance.',
  'avec synchronisation iCloud Pro': 'con sincronización iCloud Pro', 'Simple dès le départ': 'Sencillo desde el principio', 'Essayez gratuitement.': 'Pruébalo gratis.', 'Passez à Pro une seule fois.': 'Pásate a Pro una sola vez.', 'Pas d’abonnement et aucune donnée supprimée si vous restez sur la version gratuite.': 'Sin suscripción y sin borrar datos si sigues con la versión gratuita.',
  'Pour organiser un premier atelier et vérifier que UV Mate vous convient.': 'Organiza tu primer taller y comprueba si UV Mate encaja contigo.', 'Stock, tâches, coûts et maintenance': 'Stock, trabajos, costes y mantenimiento', 'Pour synchroniser vos appareils et supprimer les limites de l’atelier.': 'Sincroniza tus dispositivos y elimina los límites del taller.', 'Rapports PDF, Excel et CSV': 'Informes PDF, Excel y CSV', 'Analyses et prévisions avancées': 'Análisis y previsiones avanzadas',
  'Achat unique': 'Compra única', 'Bientôt sur l’App Store': 'Próximamente en App Store', 'Ce qu’il faut savoir.': 'Lo que debes saber.',
  'Faut-il garder l’iPhone près de la machine ?': '¿Hay que dejar el iPhone junto a la máquina?', 'Non. Une fois la tâche transmise, l’écran S3 ou P4 peut guider la production et enregistrer sa fin hors ligne. Les données reviennent dans UV Mate à la reconnexion.': 'No. Una vez enviado, la pantalla S3 o P4 guía la producción y registra el final sin conexión. Los datos vuelven a UV Mate al reconectar.',
  'Dois-je posséder un écran S3 ou P4 ?': '¿Necesito una pantalla S3 o P4?', 'Non. L’app fonctionne seule sur iPhone, iPad et Mac. Les écrans S3 et P4 ajoutent le suivi autonome directement dans l’atelier.': 'No. La app funciona sola en iPhone, iPad y Mac. Las pantallas S3 y P4 añaden seguimiento autónomo en el taller.',
  'Non. UV Mate Pro coûte 14,99 € une seule fois, sans renouvellement mensuel ou annuel.': 'No. UV Mate Pro cuesta 14,99 € una sola vez, sin renovación mensual ni anual.', 'Les données restent localement sur votre appareil. Avec Pro, vous pouvez activer la synchronisation privée iCloud entre vos appareils Apple.': 'Los datos permanecen en tu dispositivo. Con Pro puedes activar la sincronización privada de iCloud.',
  'Votre prochain travail commence ici.': 'Tu próximo trabajo empieza aquí.'
});
Object.assign(spanish, {
  'Préparez vos tâches sur l’iPhone. Près de l’imprimante, un écran tactile basé sur ESP32-S3 ou ESP32-P4 affiche les instructions, compte les pièces et continue de fonctionner hors ligne.': 'Prepara los trabajos en el iPhone. Junto a la impresora, una pantalla táctil ESP32-S3 o ESP32-P4 muestra instrucciones, cuenta piezas y sigue funcionando sin conexión.',
  'Écran tactile d’atelier': 'Pantalla táctil de taller', 'À côté de l’imprimante': 'Junto a la impresora', 'Écran ESP32-S3': 'Pantalla ESP32-S3', 'Écran ESP32-P4': 'Pantalla ESP32-P4',
  'La fiche de travail reste devant l’opérateur.': 'La ficha de trabajo permanece ante el operario.', 'Instructions, compteur de pièces et validation finale, même sans l’iPhone.': 'Instrucciones, contador y validación final, incluso sin el iPhone.',
  'Sur l’écran tactile près de l’imprimante': 'En la pantalla táctil junto a la impresora', 'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail directement devant la machine, même hors ligne.': 'El operario ve la receta, sigue los pasos, cuenta las piezas y termina el trabajo ante la máquina, incluso sin conexión.',
  'Pièces terminées, consommation et historique reviennent automatiquement dans l’app dès que l’iPhone se reconnecte à l’écran.': 'Las piezas terminadas, el consumo y el historial vuelven automáticamente cuando el iPhone se conecta de nuevo a la pantalla.',
  'À quoi sert l’écran placé près de l’imprimante ?': '¿Para qué sirve la pantalla junto a la impresora?', 'Il affiche la fiche du travail, les instructions, la recette et le compteur de pièces. L’opérateur peut avancer et terminer la tâche sans garder l’iPhone à côté.': 'Muestra la ficha, las instrucciones, la receta y el contador. El operario puede terminar el trabajo sin dejar el iPhone al lado.',
  'Dois-je acheter cet écran pour utiliser UV Mate ?': '¿Necesito comprar esta pantalla?', 'Non. L’application fonctionne seule sur iPhone, iPad et Mac. L’écran d’atelier est une extension facultative pour travailler directement devant l’imprimante, y compris hors ligne. Deux plateformes sont compatibles : ESP32-S3 et ESP32-P4.': 'No. La app funciona sola en iPhone, iPad y Mac. La pantalla de taller es opcional y también funciona sin conexión. Es compatible con ESP32-S3 y ESP32-P4.'
});

Object.assign(english, {
  'Inclus avec UV Mate Pro': 'Included with UV Mate Pro',
  'Avec UV Mate Pro': 'With UV Mate Pro',
  'Un écran tactile directement près de l’imprimante.': 'A touchscreen right beside the printer.',
  'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail devant la machine, même hors ligne.': 'The operator sees the recipe, follows each step, counts pieces and completes the job at the machine, even offline.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4 incluse dans la version Pro.': 'Connection to ESP32-S3 and ESP32-P4 displays is included with Pro.',
  'Pour synchroniser vos appareils et piloter la production depuis un écran placé près de l’imprimante.': 'Sync your devices and control production from a display beside the printer.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4': 'Connection to ESP32-S3 and ESP32-P4 displays',
  'Travail et validation hors ligne sur ces écrans': 'Offline work and completion on these displays',
  'Non. L’application fonctionne seule sur iPhone, iPad et Mac. Avec UV Mate Pro, vous pouvez en plus connecter un écran d’atelier ESP32-S3 ou ESP32-P4 pour travailler directement devant l’imprimante, y compris hors ligne.': 'No. The app works by itself on iPhone, iPad and Mac. With UV Mate Pro, you can also connect an ESP32-S3 or ESP32-P4 workshop display and work beside the printer, even offline.'
});
Object.assign(german, {
  'Inclus avec UV Mate Pro': 'In UV Mate Pro enthalten', 'Avec UV Mate Pro': 'Mit UV Mate Pro',
  'Un écran tactile directement près de l’imprimante.': 'Ein Touchscreen direkt neben dem Drucker.',
  'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail devant la machine, même hors ligne.': 'Der Bediener sieht das Rezept, folgt den Schritten, zählt Teile und beendet den Auftrag an der Maschine – auch offline.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4 incluse dans la version Pro.': 'Die Verbindung zu ESP32-S3- und ESP32-P4-Displays ist in Pro enthalten.',
  'Pour synchroniser vos appareils et piloter la production depuis un écran placé près de l’imprimante.': 'Synchronisieren Sie Ihre Geräte und steuern Sie die Produktion über ein Display am Drucker.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4': 'Verbindung zu ESP32-S3- und ESP32-P4-Displays', 'Travail et validation hors ligne sur ces écrans': 'Offline arbeiten und abschließen auf diesen Displays',
  'Non. L’application fonctionne seule sur iPhone, iPad et Mac. Avec UV Mate Pro, vous pouvez en plus connecter un écran d’atelier ESP32-S3 ou ESP32-P4 pour travailler directement devant l’imprimante, y compris hors ligne.': 'Nein. Die App funktioniert allein auf iPhone, iPad und Mac. Mit UV Mate Pro können Sie zusätzlich ein ESP32-S3- oder ESP32-P4-Werkstatt-Display verbinden und auch offline am Drucker arbeiten.'
});
Object.assign(spanish, {
  'Inclus avec UV Mate Pro': 'Incluido con UV Mate Pro', 'Avec UV Mate Pro': 'Con UV Mate Pro',
  'Un écran tactile directement près de l’imprimante.': 'Una pantalla táctil junto a la impresora.',
  'L’opérateur voit la recette, suit les étapes, compte les pièces et termine le travail devant la machine, même hors ligne.': 'El operario ve la receta, sigue los pasos, cuenta las piezas y termina el trabajo ante la máquina, incluso sin conexión.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4 incluse dans la version Pro.': 'La conexión con pantallas ESP32-S3 y ESP32-P4 está incluida en Pro.',
  'Pour synchroniser vos appareils et piloter la production depuis un écran placé près de l’imprimante.': 'Sincroniza tus dispositivos y controla la producción desde una pantalla junto a la impresora.',
  'Connexion aux écrans ESP32-S3 et ESP32-P4': 'Conexión con pantallas ESP32-S3 y ESP32-P4', 'Travail et validation hors ligne sur ces écrans': 'Trabajo y validación sin conexión en estas pantallas',
  'Non. L’application fonctionne seule sur iPhone, iPad et Mac. Avec UV Mate Pro, vous pouvez en plus connecter un écran d’atelier ESP32-S3 ou ESP32-P4 pour travailler directement devant l’imprimante, y compris hors ligne.': 'No. La app funciona sola en iPhone, iPad y Mac. Con UV Mate Pro también puedes conectar una pantalla de taller ESP32-S3 o ESP32-P4 y trabajar junto a la impresora, incluso sin conexión.'
});

const englishAttributes = {
  'UV Mate, accueil': 'UV Mate, home',
  'Navigation principale': 'Main navigation',
  'Ouvrir le menu': 'Open menu',
  'Choisir la langue': 'Choose language',
  'Points clés': 'Key benefits',
  'Aperçu de UV Mate sur iPhone et iPad': 'UV Mate preview on iPhone and iPad',
  'Pilotage de l’atelier depuis l’iPhone avec les contrôleurs S3 et P4': 'Workshop control from iPhone with S3 and P4 controllers',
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
  'Pilotage de l’atelier depuis l’iPhone avec les contrôleurs S3 et P4': 'Werkstattsteuerung vom iPhone mit S3- und P4-Controllern',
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
  'Pilotage de l’atelier depuis l’iPhone avec les contrôleurs S3 et P4': 'Control del taller desde el iPhone con controladores S3 y P4',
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
    title: 'UV Mate — De l’iPhone à la machine',
    description: 'UV Mate relie votre iPhone à un écran tactile placé près de l’imprimante : préparez les tâches, produisez hors ligne et récupérez automatiquement le suivi.'
  },
  en: {
    title: 'UV Mate — From iPhone to machine',
    description: 'UV Mate connects your iPhone to an ESP32-S3 or ESP32-P4 workshop touchscreen for offline production beside the printer.'
  },
  de: {
    title: 'UV Mate — Vom iPhone zur Maschine',
    description: 'UV Mate verbindet Ihr iPhone mit einem ESP32-S3- oder ESP32-P4-Werkstatt-Touchscreen für die Offline-Produktion am Drucker.'
  },
  es: {
    title: 'UV Mate — Del iPhone a la máquina',
    description: 'UV Mate conecta tu iPhone con una pantalla táctil de taller ESP32-S3 o ESP32-P4 para producir sin conexión junto a la impresora.'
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
