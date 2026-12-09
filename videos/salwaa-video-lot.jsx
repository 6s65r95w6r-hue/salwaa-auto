const { useComposition, Easing, animate, CompositionStage, useTweaks, TweaksPanel, TweakSection, TweakToggle } = window;
const POP = "'Poppins', system-ui, sans-serif", MONO = "'Roboto Mono', monospace";
const W = 1080, H = 1920;
const THEMES = {
  dark: { bg: '#120C04', ink: '#FCF3E2', gold: '#E0A93A', muted: '#9C8B70', soft: '#2A2112', onGold: '#120C04', glow: 'rgba(224,169,58,0.2)' },
  light: { bg: '#FAF5EB', ink: '#1B1508', gold: '#B07A12', muted: '#7A6A4E', soft: '#E9DCC0', onGold: '#FAF5EB', glow: 'rgba(176,122,18,0.12)' },
};
const ease = (T, s, d, e = Easing.easeOutCubic) => animate({ from: 0, to: 1, start: s, end: s + d, ease: e })(T);
const fade = (T, s, e, d = 0.35) => ease(T, s, d) * (1 - ease(T, e - 0.3, 0.3));

const VIDEOS = {
  d2026_12_09_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton scroll', b: 'peut attendre.' },
    { type: 'phone', app: 'Instagram', prayer: 'Dhuhr', time: '12:40', caps: [
      [0, '1. L’heure de Dhuhr arrive.'], [1.6, '2. Instagram se bloque.'],
      [3.8, '3. Tu vas prier.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Quand des gens se réunissent dans une maison d’Allah pour réciter le Livre et l’étudier, la sérénité descend sur eux, la miséricorde les couvre et les anges les entourent. »', src: 'MUSLIM N° 2699' },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_08_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Plus précieux', b: 'que le monde entier ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Dire SubhânAllâh, al-hamdu lillâh, lâ ilâha illa-llâh et Allâhu akbar m’est plus cher que tout ce sur quoi le soleil se lève. »', src: 'MUSLIM N° 2695' },
    { type: 'list', mode: 'check', title: 'Quand le placer ?', items: [{ t: 'Au réveil' }, { t: 'Dans les transports' }, { t: 'Dans la file d’attente' }, { t: 'Avant d’ouvrir une app' }] },
    { type: 'big', a: 'Quatre paroles.', b: 'Quelques secondes.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_07_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Qui t’a appris', b: 'à prier ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Ordonnez à vos enfants de prier dès l’âge de sept ans. »', src: 'ABÛ DÂWÛD N° 495' },
    { type: 'list', mode: 'check', title: 'Transmettre la prière', items: [{ t: 'Prier devant eux' }, { t: 'Les emmener avec toi' }, { t: 'Féliciter chaque effort' }, { t: 'Poser les écrans à l’heure' }] },
    { type: 'big', a: 'Ils feront', b: 'ce qu’ils te voient faire.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_06_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Ton téléphone est à 100 %.', b: 'Et ton cœur ?' },
    { type: 'list', mode: 'check', title: 'Ce qu’on recharge chaque jour', items: [{ t: 'Le téléphone', s: '3 fois par jour (exemple)' }, { t: 'La batterie externe' }, { t: 'Le café du matin' }, { t: 'Le cœur', s: 'encore à 12 % ?', x: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui évoque son Seigneur et celui qui ne l’évoque pas sont comme le vivant et le mort. »', src: 'AL-BOUKHÂRÎ N° 6407' },
    { type: 'big', a: 'Recharge-le', b: 'cinq fois par jour.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_05_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Chaque pas', b: 'peut compter.' },
    { type: 'phone', app: 'TikTok', prayer: 'Dhuhr', time: '12:40', caps: [
      [0, '1. L’heure de Dhuhr arrive.'], [1.6, '2. TikTok se bloque.'],
      [3.8, '3. Tu vas prier.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Qui se purifie chez lui puis marche vers une mosquée pour une prière obligatoire : un pas efface une faute, l’autre l’élève d’un degré. »', src: 'MUSLIM N° 666' },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_04_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Vendredi :', b: 'les anges notent.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le vendredi, les anges se tiennent à la porte de la mosquée et inscrivent les arrivants dans l’ordre. Quand l’imam sort, ils replient leurs feuillets et écoutent le rappel. »', src: 'AL-BOUKHÂRÎ N° 929 · MUSLIM N° 850' },
    { type: 'list', mode: 'check', title: 'Pour arriver tôt', items: [{ t: 'Le ghusl dès le matin' }, { t: 'Une tenue propre déjà prête' }, { t: 'Partir avant l’imam' }, { t: 'Le téléphone en silencieux' }] },
    { type: 'big', a: 'Ton nom sera-t-il', b: 'sur la liste ?', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_03_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Ta prochaine prière', b: 'peut effacer des fautes.' },
    { type: 'list', mode: 'check', title: 'Trois soins à y mettre', items: [{ t: 'Des ablutions bien faites' }, { t: 'Un cœur présent, concentré' }, { t: 'Une inclinaison sans précipitation' }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Quand vient une prière obligatoire, le musulman qui soigne ses ablutions, son recueillement et son inclinaison y trouve l’expiation des péchés passés, hormis les grands péchés. »', src: 'MUSLIM N° 228' },
    { type: 'big', a: 'Pose le téléphone,', b: 'prends ton temps.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_02_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Qui est toujours', b: 'à l’heure ?' },
    { type: 'list', mode: 'rank', title: 'Le classement de la ponctualité', items: [
      { n: '01', t: 'Le bus', s: 'Toujours en retard quand on est pressé. (exemple)' },
      { n: '02', t: 'Nous, le matin', s: 'Encore cinq minutes… puis dix.' },
      { n: '03', t: 'Les anges', s: 'Présents à Fajr et à Asr, chaque jour.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Des anges se succèdent parmi vous, la nuit et le jour, et se retrouvent à la prière de l’aube et à celle de l’après-midi. »', src: 'AL-BOUKHÂRÎ N° 555 · MUSLIM N° 632' },
    { type: 'big', a: 'Sois au rendez-vous', b: 'avec eux.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_12_01_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Tout est bien', b: 'pour le croyant.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Étonnante est l’affaire du croyant : tout est bien pour lui. S’il reçoit un bienfait, il remercie ; s’il subit une épreuve, il patiente. Et tout est bien pour lui. »', src: 'MUSLIM N° 2999' },
    { type: 'list', mode: 'check', title: 'Deux réflexes à cultiver', items: [{ t: 'Remercier quand ça va bien' }, { t: 'Patienter quand c’est dur' }, { t: 'Prier avant de scroller' }] },
    { type: 'big', a: 'Un petit effort', b: 'devient une force.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_30_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Deux bienfaits', b: 'qu’on gaspille.' },
    { type: 'phone', app: 'Instagram', prayer: 'Dhuhr', time: '12:41', caps: [
      [0, '1. L’heure de Dhuhr arrive.'], [1.6, '2. Instagram se bloque.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »', src: 'AL-BOUKHÂRÎ N° 6412' },
    { type: 'big', a: 'Ton temps libre', b: 'vaut plus qu’un scroll.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_29_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Prier seul,', b: 'ou prier ensemble ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« La prière en groupe est supérieure à la prière de l’individu seul de vingt-sept degrés. »', src: 'AL-BOUKHÂRÎ N° 645 · MUSLIM N° 650' },
    { type: 'list', mode: 'check', title: 'Un dimanche bien commencé', items: [{ t: 'Rejoindre la prière à la mosquée' }, { t: 'Ou prier en famille à la maison' }, { t: 'Ne pas la repousser à plus tard' }] },
    { type: 'big', a: 'Vingt-sept degrés', b: 'pour quelques pas.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_28_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton pouce', b: 'ne se repose jamais.' },
    { type: 'list', mode: 'rank', title: 'Ce qui bouge le plus', items: [
      { n: '01', t: 'Le pouce qui scrolle', s: 'Des heures, sans jamais fatiguer. (exemple)' },
      { n: '02', t: 'Les yeux sur l’écran', s: 'Un reel, puis un autre, puis un autre.' },
      { n: '03', t: 'La langue qui rappelle Allah', s: 'Le seul qui compte vraiment.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Que ta langue ne cesse d’être humide du rappel d’Allah. »', src: 'AT-TIRMIDHÎ N° 3375 (HASAN)' },
    { type: 'big', a: 'Un peu de dhikr,', b: 'entre deux scrolls.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_27_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Vendredi,', b: 'un jour à ne pas rater.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Parmi les meilleurs de vos jours est le vendredi. Multipliez donc vos salutations sur moi ce jour-là, car elles me sont présentées. »', src: 'ABÛ DÂWÛD N° 1047' },
    { type: 'list', mode: 'check', title: 'Un vendredi réussi', items: [{ t: 'Des salutations sur le Prophète ﷺ' }, { t: 'Quelques versets d’Al-Kahf' }, { t: 'La prière de Jumu’a à l’heure' }] },
    { type: 'big', a: 'Un jour béni,', b: 'à vivre sans distraction.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_26_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton frère aussi', b: 'a un écran.' },
    { type: 'phone', app: 'Instagram', prayer: 'Dhuhr', time: '12:41', caps: [
      [0, '1. L’heure de Dhuhr arrive.'], [1.6, '2. Instagram se bloque.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Aucun de vous ne croit vraiment tant qu’il n’aime pas pour son frère ce qu’il aime pour lui-même. »', src: 'AL-BOUKHÂRÎ N° 13 · MUSLIM N° 45' },
    { type: 'big', a: 'Ce qui t’aide à prier', b: 'peut l’aider aussi.', gold: true },
    { type: 'payoff', a: 'Partage-lui le rappel.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_25_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le meilleur d’entre nous', b: 'a une habitude simple.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le meilleur d’entre vous est celui qui apprend le Coran et l’enseigne. »', src: 'AL-BOUKHÂRÎ N° 5027' },
    { type: 'list', mode: 'check', title: 'Un petit rituel Coran', items: [{ t: 'Une page après Fajr' }, { t: 'Un verset appris par semaine' }, { t: 'Le partager à quelqu’un' }] },
    { type: 'big', a: 'Une page par jour,', b: 'un cœur qui avance.', gold: true },
    { type: 'payoff', a: 'Prie, puis récite.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_24_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Deux rak’a,', b: 'sans distraction.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui fait ses ablutions comme je les ai faites, puis prie deux rak’a sans que son esprit ne s’égare, ses péchés passés lui seront pardonnés. »', src: 'AL-BOUKHÂRÎ N° 159 · MUSLIM N° 226' },
    { type: 'list', mode: 'check', title: 'Pour une prière présente', items: [{ t: 'Des ablutions bien faites' }, { t: 'Le téléphone loin de toi' }, { t: 'Le cœur dans la prière' }] },
    { type: 'big', a: 'Cinq minutes de présence,', b: 'un cœur plus léger.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_22_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le plus fort,', b: 'c’est celui qui se retient.' },
    { type: 'phone', app: 'TikTok', prayer: 'Asr', time: '15:42', caps: [
      [0, '1. L’heure d’Asr arrive.'], [1.6, '2. TikTok se bloque.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, bien qu’il y ait du bien en chacun. Cherche ce qui t’est utile, demande l’aide d’Allah et ne te décourage pas. »', src: 'MUSLIM N° 2664' },
    { type: 'big', a: 'Un blocage utile,', b: 'une volonté plus forte.', gold: true },
    { type: 'payoff', a: 'Prie d’abord. Scrolle ensuite.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_20_h1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Un jour, tu prieras', b: 'ta dernière prière.' },
    { type: 'big', a: 'Et tu ne sauras pas', b: 'que c’était elle.', gold: true },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Quand tu te lèves pour ta prière, prie comme quelqu’un qui fait ses adieux. »', src: 'IBN MÂJAH N° 4171 · HASAN' },
    { type: 'list', mode: 'check', title: 'Prier comme si c’était la dernière', items: [{ t: 'Poser le téléphone avant' }, { t: 'Prendre son temps en prosternation' }, { t: 'Oublier la suite, juste un instant' }] },
    { type: 'payoff', a: 'Prie comme si c’était la dernière.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_20_h2: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ta pause TikTok', b: 'ne te repose pas.' },
    { type: 'phone', app: 'TikTok', prayer: 'Dhuhr', time: '12:48', caps: [
      [0, '1. L’heure de Dhuhr arrive.'], [1.6, '2. TikTok se met en pause.'],
      [3.8, '3. Tu pries cinq minutes.'], [5.8, '4. Tu reviens plus léger.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ DISAIT', q: '« Ô Bilal, appelle à la prière : repose-nous par elle. »', src: 'ABÛ DÂWÛD N° 4985 · SAHIH' },
    { type: 'payoff', a: 'La vraie pause, c’est la prière.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_21_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Cinq prières,', b: 'un engagement d’Allah.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui fait bien ses ablutions, accomplit les cinq prières à leur heure, et parfait leur inclinaison et leur recueillement, a auprès d’Allah un engagement de lui pardonner. »', src: 'ABÛ DÂWÛD N° 425 · SAHÎH' },
    { type: 'list', mode: 'check', title: 'Une prière bien faite', items: [{ t: 'Des ablutions soignées' }, { t: 'À l’heure, sans repousser' }, { t: 'Avec calme et recueillement' }] },
    { type: 'big', a: 'À l’heure, avec calme,', b: 'une promesse t’attend.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_20_h3: { theme: 'light', scenes: [
    { type: 'big', a: 'Les excuses', b: 'pour rater Fajr.' },
    { type: 'list', mode: 'rank', title: 'Le top 3 du réveil', items: [
      { n: '01', t: 'Encore cinq minutes', s: 'Le snooze a gagné… encore. (exemple)' },
      { n: '02', t: 'Il fait trop froid', s: 'La couette, ce piège de novembre.' },
      { n: '03', t: 'Je prierai en me levant', s: 'Le soleil, lui, se lève avant toi.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« N’entrera pas en Enfer celui qui prie avant le lever du soleil et avant son coucher. »', src: 'MUSLIM N° 634' },
    { type: 'big', a: 'Un réveil difficile,', b: 'une récompense immense.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_20_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Vendredi,', b: 'ta protection de la semaine.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui mémorise dix versets du début de la sourate Al-Kahf sera protégé du Dajjâl. »', src: 'MUSLIM N° 809' },
    { type: 'list', mode: 'check', title: 'Un vendredi bien commencé', items: [{ t: 'Lire Al-Kahf, même quelques versets' }, { t: 'Prier à l’heure, sans repousser' }, { t: 'Multiplier les salutations sur le Prophète ﷺ' }] },
    { type: 'big', a: 'Quelques versets,', b: 'une lumière pour la semaine.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_23_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Les excuses', b: 'pour repousser Fajr.' },
    { type: 'list', mode: 'rank', title: 'Le top 3 du réveil', items: [
      { n: '01', t: 'Encore 5 minutes', s: 'Les 5 minutes qui deviennent 50. (exemple)' },
      { n: '02', t: 'Il fait trop froid', s: 'Le lit est chaud, le Paradis aussi.' },
      { n: '03', t: 'Je prie en me levant', s: 'Le Fajr a une heure, pas une option.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui accomplit les deux prières fraîches entrera au Paradis. »', src: 'AL-BOUKHÂRÎ N° 574 · MUSLIM N° 635' },
    { type: 'big', a: 'Fajr et Asr,', b: 'deux clés du Paradis.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_19_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Les excuses', b: 'pour repousser Asr.' },
    { type: 'list', mode: 'rank', title: 'Le top 3 de l’après-midi', items: [
      { n: '01', t: 'Je finis juste ce mail', s: 'Le mail qui en appelle dix autres. (exemple)' },
      { n: '02', t: 'Il reste plein de temps', s: 'Le soleil descend, lui, sans prévenir.' },
      { n: '03', t: 'Je prie en rentrant', s: 'La prière peut passer avant le trajet.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui manque la prière de l’Asr, c’est comme s’il avait perdu sa famille et ses biens. »', src: 'AL-BOUKHÂRÎ N° 552 · MUSLIM N° 626' },
    { type: 'big', a: 'Asr à l’heure,', b: 'rien de perdu.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_18_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton Fajr', b: 'te met sous protection.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui accomplit la prière du Fajr est sous la protection d’Allah. »', src: 'MUSLIM N° 657' },
    { type: 'list', mode: 'check', title: 'Un Fajr qui change la journée', items: [{ t: 'Se lever malgré le lit chaud' }, { t: 'Prier avant le téléphone' }, { t: 'Commencer la journée protégé' }] },
    { type: 'big', a: 'Quelques minutes,', b: 'toute une journée gardée.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_17_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton corps te doit', b: 'une aumône ce matin.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Chaque matin, une aumône est due pour chacune de vos articulations. Et les deux rak’a de la Duha suffisent à cela. »', src: 'MUSLIM N° 720' },
    { type: 'list', mode: 'check', title: 'Une matinée bien lancée', items: [{ t: 'Prier Fajr à l’heure' }, { t: 'Deux rak’a de Duha plus tard' }, { t: 'Un dhikr avant le scroll' }] },
    { type: 'big', a: 'Deux rak’a.', b: 'Toute une matinée remerciée.', gold: true },
    { type: 'payoff', a: 'Prie, puis avance.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_16_3: { theme: 'light', scenes: [
    { type: 'big', a: 'Les excuses', b: 'pour repousser Isha.' },
    { type: 'list', mode: 'rank', title: 'Le top 3 du soir', items: [
      { n: '01', t: 'Juste un épisode de plus', s: 'Le fameux « dernier » épisode. (exemple)' },
      { n: '02', t: 'Je prie dans cinq minutes', s: 'Les cinq minutes ont une drôle de durée.' },
      { n: '03', t: 'Je suis déjà bien installé', s: 'Le canapé gagne souvent. Il peut perdre.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui accomplit la prière de l’Isha en groupe, c’est comme s’il avait veillé la moitié de la nuit. »', src: 'MUSLIM N° 656' },
    { type: 'big', a: 'Une prière à l’heure,', b: 'une nuit plus lumineuse.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_14_3: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton écran,', b: 'ou ta prière ?' },
    { type: 'phone', app: 'Instagram', prayer: 'Maghrib', time: '17:03', caps: [
      [0, '1. L’heure de Maghrib arrive.'], [1.6, '2. Instagram se bloque.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'ALLAH DIT (HADITH QUDSI)', q: '« Mon serviteur ne se rapproche pas de Moi par quelque chose que J’aime davantage que ce que Je lui ai rendu obligatoire. »', src: 'AL-BOUKHÂRÎ N° 6502' },
    { type: 'big', a: 'L’obligatoire d’abord.', b: 'Le reste suit.', gold: true },
    { type: 'payoff', a: 'Prie d’abord. Scrolle ensuite.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_15_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le premier compte', b: 'du Jour J ?' },
    { type: 'list', mode: 'rank', title: 'Ce qu’on croit compter le plus', items: [
      { n: '01', t: 'Le nombre d’abonnés', s: 'Le compteur adore se croire important. (exemple)' },
      { n: '02', t: 'Les notifications en retard', s: 'Elles attendront, promis.' },
      { n: '03', t: 'La prière', s: 'Et c’est elle qu’on regardera en premier.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le premier acte dont le serviteur rendra compte le Jour de la Résurrection sera la prière. Si elle est en ordre, il aura réussi et gagné. »', src: 'AT-TIRMIDHÎ N° 413 · ABÛ DÂWÛD N° 864 · SAHIH' },
    { type: 'big', a: 'Commence par', b: 'ce qui compte en premier.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_14_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Tes péchés', b: 'sortent avec l’eau.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui fait ses ablutions et les fait parfaitement, ses péchés sortent de son corps, jusque de dessous ses ongles. »', src: 'MUSLIM N° 245' },
    { type: 'list', mode: 'check', title: 'Avant de prier', items: [{ t: 'Les mains, le visage' }, { t: 'Les bras, la tête' }, { t: 'Les pieds, sans se presser' }] },
    { type: 'big', a: 'Quelques gouttes,', b: 'un cœur plus léger.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_13_3: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton temps libre,', b: 'tu le passes où ?' },
    { type: 'list', mode: 'rank', title: 'Le top 3 du temps « perdu »', items: [
      { n: '01', t: 'Le « juste 5 minutes »', s: 'Ça fait 47 minutes. (exemple)' },
      { n: '02', t: 'Le scroll sans fin', s: 'On cherche quoi, déjà ?' },
      { n: '03', t: 'La vidéo « une dernière »', s: 'Celle d’avant aussi était la dernière.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Fait partie de la belle pratique de l’Islam d’un homme : délaisser ce qui ne le concerne pas. »', src: 'AT-TIRMIDHÎ N° 2317 · HASAN' },
    { type: 'big', a: 'Moins de bruit inutile,', b: 'plus de présence à la prière.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_13_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Vendredi :', b: 'une heure où Allah exauce.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le vendredi, il y a une heure où aucun serviteur musulman, debout en prière, ne demande un bien à Allah sans qu’Il le lui accorde. »', src: 'AL-BOUKHÂRÎ N° 935 · MUSLIM N° 852' },
    { type: 'list', mode: 'check', title: 'Ce vendredi', items: [{ t: 'Sourate Al-Kahf' }, { t: 'Beaucoup de salawat' }, { t: 'Une invocation sincère' }] },
    { type: 'big', a: 'Pose ton téléphone.', b: 'Lève les mains.', gold: true },
    { type: 'payoff', a: 'Prie, puis demande.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_16_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Avant de commenter,', b: 'souviens-toi de ça.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Que celui qui croit en Allah et au Jour dernier dise du bien, ou qu’il se taise. »', src: 'AL-BOUKHÂRÎ N° 6018 · MUSLIM N° 47' },
    { type: 'list', mode: 'check', title: 'Avant de poster ou répondre', items: [{ t: 'Est-ce utile ?' }, { t: 'Est-ce bienveillant ?' }, { t: 'Sinon, je me tais' }] },
    { type: 'big', a: 'Un mot doux,', b: 'une belle récompense.', gold: true },
    { type: 'payoff', a: 'Prie, puis parle bien.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_15_3: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le meilleur cadeau', b: 'qu’on puisse recevoir.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui s’efforce d’être patient, Allah le rendra patient. Nul n’a reçu un don meilleur et plus vaste que la patience. »', src: 'AL-BOUKHÂRÎ N° 1469 · MUSLIM N° 1053' },
    { type: 'list', mode: 'check', title: 'La patience, ça s’entraîne', items: [{ t: 'Attendre avant de répondre' }, { t: 'Lâcher le téléphone 5 minutes' }, { t: 'Prier à l’heure, même fatigué' }] },
    { type: 'big', a: 'Un petit effort', b: 'chaque jour.', gold: true },
    { type: 'payoff', a: 'Prie, puis respire.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_10_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Deux phrases légères,', b: 'très lourdes en récompense.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Deux paroles légères sur la langue, lourdes dans la balance, aimées du Miséricordieux : Subhan Allah wa bihamdihi, Subhan Allah al-Azim. »', src: 'AL-BOUKHÂRÎ N° 6406 · MUSLIM N° 2694' },
    { type: 'list', mode: 'check', title: 'Après chaque prière', items: [{ t: 'Subhan Allah' }, { t: 'Al-hamdulillah' }, { t: 'Allahu akbar' }] },
    { type: 'big', a: 'Quelques secondes.', b: 'Un poids énorme.', gold: true },
    { type: 'payoff', a: 'Prie, puis dis-le.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_31_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Deux prières', b: 'que ton lit déteste.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Les prières les plus lourdes sont Isha et Fajr. Si les gens savaient ce qu’elles renferment, ils y viendraient, même en rampant. »', src: 'AL-BOUKHÂRÎ N° 657 · MUSLIM N° 651' },
    { type: 'list', mode: 'check', title: 'Ce soir, essaie ça', items: [{ t: 'Isha à l’heure' }, { t: 'Téléphone loin du lit' }, { t: 'Fajr, premier réflexe' }] },
    { type: 'big', a: 'Le plus lourd', b: 'est le plus lumineux.', gold: true },
    { type: 'payoff', a: 'Lève-toi pour Fajr.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_30_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le meilleur jour', b: 'de la semaine, c’est aujourd’hui.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le meilleur jour sur lequel le soleil se lève est le vendredi : en lui Adam fut créé, en lui il fut introduit au Paradis. »', src: 'MUSLIM N° 854' },
    { type: 'list', mode: 'check', title: 'Fais-en un vrai vendredi', items: [{ t: 'Sourate Al-Kahf' }, { t: 'Du ghusl et du parfum' }, { t: 'La prière de Jumu’a à l’heure' }] },
    { type: 'big', a: 'Un jour béni.', b: 'Ne le laisse pas filer.', gold: true },
    { type: 'payoff', a: 'Vendredi mubarak.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_09_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Chaque matin,', b: '3 nœuds à défaire.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le Diable fait trois nœuds sur la nuque de chacun pendant son sommeil. Si l’un évoque Allah, un nœud se défait ; s’il fait ses ablutions, un autre ; s’il prie, un autre : il se lève alors plein d’entrain et l’âme pure. »', src: 'AL-BOUKHÂRÎ N° 1142 · MUSLIM N° 776' },
    { type: 'list', mode: 'check', title: 'Les 3 nœuds', items: [{ t: 'Évoquer Allah' }, { t: 'Faire ses ablutions' }, { t: 'Prier' }] },
    { type: 'big', a: 'Lève-toi léger,', b: 'l’âme pure.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_08_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Tes excuses', b: 'pour retarder la prière ?' },
    { type: 'list', mode: 'rank', title: 'Le top 3 des classiques', items: [
      { n: '01', t: 'Le « je finis juste ça »', s: 'Ça, c’est une série entière.' },
      { n: '02', t: 'Le « je prie après »', s: 'Après quoi ? Personne ne sait.' },
      { n: '03', t: 'Le « Allah est Pardonneur »', s: 'Vrai. Mais prie quand même à l’heure.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« L’invocation faite entre l’adhan et l’iqama n’est pas rejetée. »', src: 'ABÛ DÂWÛD N° 521 · AT-TIRMIDHÎ N° 212' },
    { type: 'big', a: 'Entre l’adhan et l’iqama,', b: 'une porte reste ouverte.', gold: true },
    { type: 'payoff', a: 'Prie d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_07_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton écran passe avant la prière ?' },
    { type: 'phone', app: 'TikTok', prayer: 'Dhouhr', time: '12:17', caps: [
      [0, '1. L’heure de Dhouhr arrive.'], [1.6, '2. TikTok se bloque.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Priez comme vous m’avez vu prier. »', src: 'AL-BOUKHÂRÎ N° 631' },
    { type: 'big', a: 'Une prière bien faite,', b: 'ça commence à l’heure.', gold: true },
    { type: 'payoff', a: 'Prie d’abord. Scrolle ensuite.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_06_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Vendredi.', b: 'Un jour à ne pas rater.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui fait le ghusl, puis vient à la Jumu’a, prie ce qui lui a été prescrit, puis garde le silence jusqu’à la fin du sermon, ses péchés entre cette Jumu’a et la suivante lui seront pardonnés. »', src: 'MUSLIM N° 857' },
    { type: 'list', mode: 'check', title: 'Ton vendredi en 3 gestes', items: [{ t: 'Le ghusl et du parfum' }, { t: 'Sourate Al-Kahf' }, { t: 'Écouter le sermon, téléphone rangé' }] },
    { type: 'big', a: 'Une semaine nouvelle', b: 'commence ici.', gold: true },
    { type: 'payoff', a: 'Vendredi mubarak.', g: 'Salwaa protège ta Jumu’a.' }] },
  d2026_11_05_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'L’adhan sonne.', b: 'Tu es lequel ?' },
    { type: 'list', mode: 'rank', title: 'Les 3 profils', items: [
      { n: '01', t: 'Le « j’ai pas entendu »', s: 'Mais il entend chaque notification.' },
      { n: '02', t: 'Le « juste un reel »', s: 'Dix minutes plus tard, l’heure est passée.' },
      { n: '03', t: 'Le téléphone posé', s: 'Wudu, tapis, et le cœur tranquille.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« La prière est une lumière. »', src: 'MUSLIM N° 223' },
    { type: 'big', a: 'Une lumière,', b: 'pas une notification.', gold: true },
    { type: 'payoff', a: 'Sois le n°3.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_04_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Mieux vaut un peu,', b: 'mais chaque jour.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Les actes les plus aimés d’Allah sont les plus réguliers, même s’ils sont peu nombreux. »', src: 'AL-BOUKHÂRÎ N° 6464 · MUSLIM N° 783' },
    { type: 'list', mode: 'check', title: 'Petit mais constant', items: [{ t: 'Cinq prières à l’heure' }, { t: 'Deux minutes de dhikr' }, { t: 'Une page de Coran' }] },
    { type: 'big', a: 'La régularité bat', b: 'l’intensité.', gold: true },
    { type: 'payoff', a: 'Un pas par jour.', g: 'Salwaa t’aide à tenir.' }] },
  d2026_11_03_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Le Fajr, c’est', b: 'un Hajj offert.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui prie le Fajr en groupe, puis reste à invoquer Allah jusqu’au lever du soleil, puis prie deux rak’a, aura la récompense d’un Hajj et d’une ‘Umra complets, complets, complets. »', src: 'AT-TIRMIDHÎ N° 586 (HASAN)' },
    { type: 'list', mode: 'check', title: 'Demain matin, essaie ça', items: [{ t: 'Fajr à l’heure' }, { t: 'Quelques minutes de dhikr' }, { t: 'Deux rak’a après le lever' }] },
    { type: 'big', a: 'Le matin le plus', b: 'rentable de ta journée.', gold: true },
    { type: 'payoff', a: 'Commence par Fajr.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_02_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Allah t’appelle. Tu scrolles ?' },
    { type: 'phone', app: 'Instagram', prayer: 'Fajr', time: '06:24', caps: [
      [0, '1. L’adhan du Fajr sonne.'], [1.6, '2. Tes apps se bloquent.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Notre Seigneur descend chaque nuit au ciel le plus proche, quand reste le dernier tiers de la nuit, et dit : Qui M’invoque, que Je lui réponde ? Qui Me demande, que Je lui donne ? Qui implore Mon pardon, que Je lui pardonne ? »', src: 'AL-BOUKHÂRÎ N° 1145 · MUSLIM N° 758' },
    { type: 'payoff', a: 'Réponds à l’appel d’abord.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_11_01_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Les 5 piliers de ton dimanche ?' },
    { type: 'list', mode: 'rank', title: 'Ton dimanche, version honnête', items: [
      { n: '01', t: 'La grasse mat’', s: 'pilier officiel du week-end.' },
      { n: '02', t: 'Le scroll du matin', s: '« juste 5 minutes » (il est 11 h).' },
      { n: '03', t: 'La prière', s: 'le pilier qu’on ne remet pas à plus tard.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« L’Islam est bâti sur cinq piliers : attester qu’il n’y a de divinité qu’Allah et que Muhammad est Son messager, accomplir la prière, donner la zakât, faire le pèlerinage et jeûner le Ramadan. »', src: 'AL-BOUKHÂRÎ N° 8 · MUSLIM N° 16' },
    { type: 'big', a: 'Un vrai pilier,', b: 'ça ne se décale pas.', gold: true },
    { type: 'payoff', a: 'Prie d’abord. Scrolle ensuite.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_28_2: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ta meilleure position de la journée ?' },
    { type: 'list', mode: 'rank', title: 'Les positions du quotidien', items: [
      { n: '01', t: 'Le dos courbé sur l’écran', s: 'la nuque en position scroll.' },
      { n: '02', t: 'Allongé, téléphone au-dessus du visage', s: 'jusqu’à la chute du téléphone.' },
      { n: '03', t: 'Le front au sol', s: 'là où tu es le plus proche.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Le serviteur est au plus proche de son Seigneur lorsqu’il est prosterné ; multipliez donc les invocations. »', src: 'MUSLIM N° 482' },
    { type: 'big', a: 'Le plus près d’Allah,', b: 'c’est le front au sol.', gold: true },
    { type: 'payoff', a: 'Pose ton téléphone. Prosterne-toi.', g: 'Salwaa s’occupe du reste.' }] },
  v02: { theme: 'dark', scenes: [
    { type: 'big', a: 'Les 4 types de personnes quand l’adhan retentit', b: 'Tu es lequel ?' },
    { type: 'list', mode: 'rank', items: [
      { n: '01', t: 'Le négociateur', s: '« Encore 5 minutes… » depuis 2 heures.' },
      { n: '02', t: 'Le DJ', s: 'Il baisse le son de sa vidéo. Par respect.' },
      { n: '03', t: 'Le fantôme', s: 'Il a entendu. Il fait comme si de rien n’était.' },
      { n: '04', t: 'Le vrai', s: 'Il pose tout et va prier.', hi: true }] },
    { type: 'hadith', kicker: 'L’ŒUVRE LA PLUS AIMÉE D’ALLAH ?', q: '« La prière à son heure. »', src: 'AL-BOUKHÂRÎ N° 527 · MUSLIM N° 85' },
    { type: 'big', a: 'Sois le n°4.', b: 'Même en plein milieu d’une vidéo.', gold: true },
    { type: 'payoff', a: 'Salwaa t’aide à être', g: 'le n°4.' }] },
  v03: { theme: 'light', scenes: [
    { type: 'big', a: 'Imagine une rivière devant ta porte.', b: 'Tu t’y laves 5 fois par jour.' },
    { type: 'big', a: 'Resterait-il la moindre saleté sur toi ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« C’est l’exemple des cinq prières : par elles, Allah efface les péchés. »', src: 'AL-BOUKHÂRÎ N° 528 · MUSLIM N° 667' },
    { type: 'list', mode: 'check', title: 'Ta rivière aujourd’hui', items: [{ t: 'Fajr' }, { t: 'Dhuhr' }, { t: 'Asr' }, { t: 'Maghrib' }, { t: 'Isha' }] },
    { type: 'payoff', a: '5 fois par jour.', g: 'Ne la laisse pas passer.' }] },
  v04: { theme: 'dark', scenes: [
    { type: 'big', a: 'Le réveil de Fajr que personne n’attendait.' },
    { type: 'phone', app: 'Instagram', prayer: 'Fajr', time: '06:12', caps: [
      [0, '06 h 11. Tu scrolles au lit.', 'Les yeux à moitié fermés.'], [1.4, '06 h 12. L’adhan.', 'Salwaa bloque Instagram.'],
      [3.4, 'Tu essaies de rouvrir.', 'Bloqué. Bloqué. Bloqué.'], [5.6, 'Wudu. Tapis. Deux rak‘a.', 'Débloqué.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui prie Fajr est sous la protection d’Allah. »', src: 'MUSLIM N° 657' },
    { type: 'payoff', a: 'Commence ta journée', g: 'sous Sa protection.' }] },
  v05: { theme: 'dark', scenes: [
    { type: 'big', kicker: 'VENDREDI', a: 'Une lumière pour toute ta semaine.' },
    { type: 'big', a: 'Sourate Al-Kahf.', b: 'À lire chaque vendredi.', gold: true },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui lit la sourate Al-Kahf le vendredi, une lumière l’éclairera entre les deux vendredis. »', src: 'AL-HÂKIM · SAHÎH AL-JÂMI‘ N° 6470' },
    { type: 'list', mode: 'check', title: 'Ce vendredi', items: [{ t: 'Al-Kahf' }, { t: 'Salawat sur le Prophète ﷺ' }, { t: 'Jumu‘a en avance' }, { t: 'Douaa avant Maghrib' }] },
    { type: 'payoff', a: 'Jumu‘a Moubaraka.', g: 'Pose le téléphone, ouvre le Coran.' }] },
  v06: { theme: 'dark', scenes: [
    { type: 'big', a: 'Top 3 des excuses pour repousser la prière', b: 'Le n°1 va te piquer.' },
    { type: 'list', mode: 'rank', items: [
      { n: '03', t: '« La flemme du wudu. »', s: 'Mais pas la flemme d’aller au frigo 6 fois.' },
      { n: '02', t: '« Je la rattrape avec la suivante. »', s: 'Et la suivante avec la suivante…' },
      { n: '01', t: '« Encore une vidéo. »', s: 'Il y aura toujours une autre vidéo.', hi: true }] },
    { type: 'hadith', kicker: 'ALLAH DIT', q: '« La prière demeure, pour les croyants, une prescription à des temps déterminés. »', src: 'SOURATE AN-NISÂ’ · 4:103' },
    { type: 'payoff', a: 'Plus d’excuse.', g: 'Salwaa bloque tes apps le temps de prier.' }] },
  v07: { theme: 'light', scenes: [
    { type: 'big', a: 'Une maison au Paradis.', b: 'Pour 12 rak‘a par jour.' },
    { type: 'list', mode: 'check', title: 'Les sunna régulières', items: [{ t: '2 avant Fajr' }, { t: '4 avant Dhuhr' }, { t: '2 après Dhuhr' }, { t: '2 après Maghrib' }, { t: '2 après Isha' }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui prie douze rak‘a par jour, une maison lui sera bâtie au Paradis. »', src: 'MUSLIM N° 728 · AT-TIRMIDHÎ N° 415' },
    { type: 'big', a: 'Quelques minutes par jour.', b: 'Pour l’éternité.', gold: true },
    { type: 'payoff', a: 'Commence aujourd’hui.', g: 'Rak‘a par rak‘a.' }] },
  v08: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ce que fait Salwaa, en 10 secondes.' },
    { type: 'phone', app: 'TikTok', prayer: 'Maghrib', time: '19:02', caps: [
      [0, '1. Elle connaît l’heure de chaque prière.'], [1.4, '2. À l’adhan, tes apps se bloquent.'],
      [3.4, '3. Impossible de tricher.'], [5.6, '4. Tu pries, tu débloques.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« La prière est une lumière. »', src: 'MUSLIM N° 223' },
    { type: 'payoff', a: 'Ton téléphone travaille enfin', g: 'pour ton akhira.' }] },
  v09: { theme: 'dark', scenes: [
    { type: 'big', kicker: 'CE SOIR', a: 'Prier la moitié de la nuit… sans te réveiller ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui prie Isha en groupe, c’est comme s’il avait prié la moitié de la nuit. »', src: 'MUSLIM N° 656' },
    { type: 'big', a: 'Et s’il prie aussi Fajr en groupe…', b: 'c’est comme s’il avait prié la nuit entière.' },
    { type: 'payoff', a: 'Ce soir, Isha.', g: 'Demain, Fajr.' }] },
  v10: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton téléphone vibre.', b: 'Tu réponds en 2 secondes.' },
    { type: 'list', mode: 'check', title: 'Aujourd’hui', items: [
      { t: 'Snap de ton pote', s: 'répondu' }, { t: 'Like sur ta story', s: 'vu' }, { t: 'Message du groupe', s: 'lu' },
      { t: 'L’adhan', s: '« encore 5 min »', x: true }] },
    { type: 'big', a: 'Allah t’appelle 5 fois par jour.', b: 'Le seul appel qui compte vraiment.', gold: true },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Ô Bilal, appelle à la prière, qu’elle nous apporte le repos. »', src: 'ABÛ DÂWÛD N° 4985' },
    { type: 'payoff', a: 'Réponds au bon appel.', g: 'Salwaa s’occupe des autres.' }] },
  d2026_10_28_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Tu as oublié une prière ?', b: 'Ce n’est pas la fin.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui oublie une prière ou s’endort sans l’avoir faite, qu’il la prie dès qu’il s’en souvient. »', src: 'AL-BOUKHÂRÎ N° 597 · MUSLIM N° 684' },
    { type: 'list', mode: 'check', title: 'Le bon réflexe', items: [{ t: 'Tu t’en souviens ?', s: 'Maintenant.' }, { t: 'Wudu', s: 'sans attendre' }, { t: 'Prie-la', s: 'puis reprends ta journée' }] },
    { type: 'big', a: 'Pas de culpabilité.', b: 'Juste un retour.', gold: true },
    { type: 'payoff', a: 'Reviens dès que tu t’en souviens.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_27_3: { theme: 'light', scenes: [
    { type: 'big', a: 'Ton téléphone ou l’adhan ?' },
    { type: 'phone', app: 'TikTok', prayer: 'Maghrib', time: '17:48', caps: [
      [0, '1. L’adhan sonne.'], [1.6, '2. Tes apps se bloquent.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton écran.']] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Si les gens savaient ce qu’il y a dans l’appel à la prière et dans la première rangée, et qu’ils ne puissent l’obtenir qu’en tirant au sort, ils tireraient au sort. »', src: 'AL-BOUKHÂRÎ N° 615 · MUSLIM N° 437' },
    { type: 'payoff', a: 'L’adhan d’abord.', g: 'Salwaa fait le reste.' }] },
  d2026_10_27_2: { theme: 'dark', scenes: [
    { type: 'big', a: 'Entre deux prières,', b: 'tes péchés s’effacent.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Les cinq prières, d’un vendredi à l’autre, d’un Ramadan à l’autre, effacent ce qu’il y a entre elles, tant que l’on évite les grands péchés. »', src: 'MUSLIM N° 233' },
    { type: 'list', mode: 'check', title: 'Ta journée en 5 rendez-vous', items: [{ t: 'Fajr' }, { t: 'Dhuhr · Asr' }, { t: 'Maghrib · Isha' }] },
    { type: 'big', a: 'Cinq rendez-vous.', b: 'Une page qui se nettoie.', gold: true },
    { type: 'payoff', a: 'Ne manque aucun rendez-vous.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_27_1: { theme: 'light', scenes: [
    { type: 'big', a: 'Tout est bien pour le croyant.', b: 'Vraiment tout.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Étonnante est l’affaire du croyant : tout est bien pour lui. S’il reçoit un bienfait, il remercie, et c’est un bien pour lui ; s’il subit un malheur, il patiente, et c’est un bien pour lui. »', src: 'MUSLIM N° 2999' },
    { type: 'list', mode: 'check', title: 'Deux réflexes gagnants', items: [{ t: 'Un bienfait ?', s: 'Alhamdulillah.' }, { t: 'Une épreuve ?', s: 'Patience, puis la prière.' }] },
    { type: 'big', a: 'Dans les deux cas,', b: 'tu gagnes.', gold: true },
    { type: 'payoff', a: 'Remercie. Patiente. Prie.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_26_3: { theme: 'dark', scenes: [
    { type: 'big', a: 'Ton cœur est-il vivant', b: 'ou en veille ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui évoque son Seigneur et celui qui ne l’évoque pas sont comme le vivant et le mort. »', src: 'AL-BOUKHÂRÎ N° 6407' },
    { type: 'list', mode: 'check', title: 'Réveille-le en 1 minute', items: [{ t: 'Subhan Allah' }, { t: 'Alhamdulillah' }, { t: 'Allahou akbar' }] },
    { type: 'big', a: 'Une minute de dhikr.', b: 'Un cœur qui respire.', gold: true },
    { type: 'payoff', a: 'Garde ton cœur vivant.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_26_2: { theme: 'light', scenes: [
    { type: 'big', a: 'Ton excuse pour prier plus tard ?' },
    { type: 'list', mode: 'rank', title: 'Les classiques', items: [
      { n: '01', t: 'Juste une dernière vidéo', s: '…et c’est déjà la fin de l’heure.' },
      { n: '02', t: 'Je suis en plein milieu', s: 'de ma série, de mon scroll, de ma vie.' },
      { n: '03', t: 'J’y vais maintenant', s: 'Wudu, tapis, téléphone posé.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« La prière en groupe est supérieure à la prière faite seul de vingt-sept degrés. »', src: 'AL-BOUKHÂRÎ N° 645 · MUSLIM N° 650' },
    { type: 'big', a: 'Vingt-sept fois plus.', b: 'Ça vaut plus qu’une vidéo.', gold: true },
    { type: 'payoff', a: 'Sois le n°3.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_26_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Chaque fois que tu vas prier,', b: 'une table se prépare.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui se rend à la mosquée le matin ou le soir, Allah lui prépare une place d’hôte au Paradis chaque fois qu’il y va. »', src: 'AL-BOUKHÂRÎ N° 662 · MUSLIM N° 669' },
    { type: 'big', a: 'Matin ou soir.', b: 'Chaque pas compte.', gold: true },
    { type: 'list', mode: 'check', title: 'Avant de partir', items: [{ t: 'Wudu', s: 'depuis chez toi' }, { t: 'Téléphone posé' }, { t: 'Un pas après l’autre' }] },
    { type: 'payoff', a: 'Ta table t’attend.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_25_3: { theme: 'light', scenes: [
    { type: 'big', a: 'Le temps libre, tu l’as perdu où ?' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »', src: 'AL-BOUKHÂRÎ N° 6412' },
    { type: 'phone', app: 'Instagram', prayer: 'Maghrib', time: '17:52', caps: [
      [0, '1. L’adhan sonne.'], [1.6, '2. Tes apps se bloquent.'],
      [3.8, '3. Tu pries.'], [5.8, '4. Tu reprends ton temps.']] },
    { type: 'payoff', a: 'Ton temps libre,', g: 'Salwaa le protège.' }] },
  d2026_10_25_2: { theme: 'dark', scenes: [
    { type: 'big', a: 'Tu pars juste après le salam ?' },
    { type: 'big', a: '33 · 33 · 34', b: 'Trois minutes qui effacent beaucoup.', gold: true },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui dit après chaque prière 33 fois Subhan Allah, 33 fois Alhamdulillah, 33 fois Allahou akbar, ses péchés sont pardonnés, fussent-ils comme l’écume de la mer. »', src: 'MUSLIM N° 597' },
    { type: 'list', mode: 'check', title: 'Après le salam', items: [{ t: 'Subhan Allah', s: '33 fois' }, { t: 'Alhamdulillah', s: '33 fois' }, { t: 'Allahou akbar', s: '34 fois' }] },
    { type: 'payoff', a: 'Reste encore un instant.', g: 'Salwaa garde ton écran fermé.' }] },
  d2026_10_25_1: { theme: 'dark', scenes: [
    { type: 'big', a: 'Tu es quel réveil à Fajr ?' },
    { type: 'list', mode: 'rank', items: [
      { n: '01', t: 'Le snooze', s: '7 alarmes, 7 « encore 5 min ».' },
      { n: '02', t: 'Le négociateur', s: '« Je prie à 7 h, ça compte presque. »' },
      { n: '03', t: 'Le lève-tôt', s: 'Debout, wudu, deux rak‘a. Le sourire en plus.', hi: true }] },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Les deux rak‘a du Fajr valent mieux que le bas monde et tout ce qu’il contient. »', src: 'MUSLIM N° 725' },
    { type: 'big', a: 'Deux rak‘a.', b: 'Plus précieuses que tout ce qui brille.', gold: true },
    { type: 'payoff', a: 'Demain, sois le n°3.', g: 'Salwaa s’occupe du réveil.' }] },
  d2026_10_24_3: { theme: 'dark', scenes: [
    { type: 'big', a: 'Deux prières.', b: 'Une promesse du Paradis.' },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Celui qui accomplit les deux prières fraîches entrera au Paradis. »', src: 'AL-BOUKHÂRÎ N° 574 · MUSLIM N° 635' },
    { type: 'list', mode: 'check', title: 'Les deux fraîches', items: [{ t: 'Fajr', s: 'avant le lever du soleil' }, { t: 'Asr', s: 'avant que la journée file' }] },
    { type: 'big', a: 'Asr, c’est maintenant.', b: 'Pose le téléphone.', gold: true },
    { type: 'payoff', a: 'Ne rate pas Asr.', g: 'Salwaa s’occupe du reste.' }] },
  d2026_10_24_t: { theme: 'dark', scenes: [
    { type: 'big', a: 'Prier par habitude ou par intention ?' },
    { type: 'big', a: 'Même prière.', b: 'Pas la même valeur.', gold: true },
    { type: 'hadith', kicker: 'LE PROPHÈTE ﷺ A DIT', q: '« Les actes ne valent que par les intentions. »', src: 'AL-BOUKHÂRÎ N° 1 · MUSLIM N° 1907' },
    { type: 'list', mode: 'check', title: 'Avant ta prochaine prière', items: [{ t: 'Pose le téléphone' }, { t: 'Respire' }, { t: 'Renouvelle ton intention' }] },
    { type: 'payoff', a: 'Prie pour Allah.', g: 'Salwaa s’occupe du reste.' }] },
};

function Big({ T, s, e, c, k }) {
  const op = fade(T, s, e), a = ease(T, s, 0.5), b = ease(T, s + 0.8, 0.45);
  if (op <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 100px', opacity: op }}>
      {c.kicker ? <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 32, letterSpacing: '0.26em', color: k.gold, marginBottom: 30 }}>{c.kicker}</div> : null}
      <div style={{ fontFamily: POP, fontWeight: 800, fontSize: c.a.length > 40 ? 96 : 112, lineHeight: 1.04, letterSpacing: '-0.035em', color: c.gold ? k.gold : k.ink, opacity: a, transform: `translateY(${(1 - a) * 30}px)`, textWrap: 'balance' }}>{c.a}</div>
      {c.b ? <div style={{ marginTop: 36, fontFamily: POP, fontWeight: 600, fontSize: 56, lineHeight: 1.2, color: c.gold ? k.ink : k.gold, opacity: b, textWrap: 'balance' }}>{c.b}</div> : null}
    </div>
  );
}

function List({ T, s, e, c, k }) {
  const op = fade(T, s, e);
  if (op <= 0.001) return null;
  const n = c.items.length, step = Math.min(1.6, (e - s - 1.2) / n);
  const rank = c.mode === 'rank';
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 100px', gap: rank ? 56 : 36, opacity: op }}>
      {c.title ? <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.03em', color: k.ink, marginBottom: 20 }}>{c.title}</div> : null}
      {c.items.map((it, i) => {
        const at = s + 0.3 + i * step, a = ease(T, at, 0.4), sub = ease(T, at + 0.45, 0.4);
        const past = rank ? ease(T, at + step - 0.1, 0.3) * (i < n - 1 ? 1 : 0) : 0;
        return (
          <div key={i} style={{ display: 'flex', gap: 30, alignItems: rank ? 'flex-start' : 'center', opacity: a * (1 - past * 0.55), transform: `translateX(${(1 - a) * -40}px)` }}>
            {rank
              ? <div style={{ flex: 'none', width: 110, fontFamily: POP, fontWeight: 900, fontSize: 80, lineHeight: 1, color: it.hi ? k.gold : 'transparent', WebkitTextStroke: it.hi ? '0' : `3px ${k.gold}` }}>{it.n}</div>
              : <div style={{ flex: 'none', width: 66, height: 66, borderRadius: 33, background: it.x ? '#C8473D' : k.gold, color: k.onGold, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 34, transform: `scale(${a})` }}>{it.x ? '✕' : '✓'}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontFamily: POP, fontWeight: 700, fontSize: rank ? 70 : 60, lineHeight: 1.1, letterSpacing: '-0.02em', color: it.hi || it.x ? k.gold : k.ink }}>{it.t}</div>
              {it.s ? <div style={{ fontFamily: POP, fontWeight: 500, fontSize: rank ? 44 : 40, lineHeight: 1.25, color: k.muted, opacity: sub }}>{it.s}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Hadith({ T, s, e, c, k }) {
  const op = fade(T, s, e), a = ease(T, s + 0.1, 0.6), b = ease(T, s + 1.5, 0.5);
  if (op <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 100px', opacity: op }}>
      <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: '0.24em', color: k.gold, opacity: a }}>{c.kicker}</div>
      <div style={{ marginTop: 40, fontFamily: POP, fontWeight: 700, fontSize: c.q.length > 70 ? 70 : 92, lineHeight: 1.18, letterSpacing: '-0.02em', color: k.ink, opacity: a, transform: `translateY(${(1 - a) * 30}px)`, textWrap: 'pretty' }}>{c.q}</div>
      <div style={{ marginTop: 50, fontFamily: MONO, fontSize: 30, letterSpacing: '0.12em', color: k.muted, opacity: b }}>{c.src}</div>
    </div>
  );
}

const FEED = ['#3A2A55', '#5A2E2E', '#24414A', '#4A3A1E', '#2E4A2E'];
function Phone({ T, s, e, c, k }) {
  const op = fade(T, s, e, 0.5);
  if (op <= 0.001) return null;
  const t = T - s, gold = '#E0A93A', ink = '#120C04', cream = '#FCF3E2';
  const sc = Math.max(0, Math.min(t, 1.4)) * 2.2, fi = Math.floor(sc) % FEED.length, snap = Easing.easeInOutCubic(Math.min(1, (sc % 1) * 2.5));
  const notif = fade(T, s + 1.2, s + 2.6), blk = ease(T, s + 2.4, 0.35), l = ease(T, s + 2.5, 0.6, Easing.easeOutBack);
  const shake = [3.6, 4.2, 4.8].some((x) => t > x && t < x + 0.3) ? Math.sin(T * 90) * 18 : 0;
  const pr = e - s - 2.2, press = ease(T, s + pr, 0.25), done = ease(T, s + pr + 0.35, 0.4) > 0.5;
  const cap = [...c.caps].reverse().find(([at]) => t >= at);
  const capIdx = c.caps.indexOf(cap), capA = cap ? ease(T, s + cap[0], 0.35) : 0;
  const capOut = capIdx < c.caps.length - 1 ? 1 - ease(T, s + c.caps[capIdx + 1][0] - 0.25, 0.25) : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: op }}>
      {cap ? <div style={{ position: 'absolute', left: 60, right: 60, top: 110, textAlign: 'center', opacity: capA * capOut, transform: `translateY(${(1 - capA) * 20}px)` }}>
        <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 64, lineHeight: 1.08, letterSpacing: '-0.03em', color: k.ink, textWrap: 'balance' }}>{cap[1]}</div>
        {cap[2] ? <div style={{ marginTop: 12, fontFamily: POP, fontWeight: 700, fontSize: 44, color: k.gold }}>{cap[2]}</div> : null}
      </div> : null}
      <div style={{ position: 'absolute', left: 180, top: 470, width: 720, height: 1340, borderRadius: 92, background: '#0A0703', padding: 18, boxSizing: 'border-box', boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 3px #3A2E18' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 76, overflow: 'hidden', background: '#000' }}>
          {[0, 1].map((j) => <div key={j} style={{ position: 'absolute', inset: 0, transform: `translateY(${(j - snap) * 100}%)`, background: `linear-gradient(160deg, ${FEED[(fi + j) % FEED.length]}, #0A0703)` }}>
            <div style={{ position: 'absolute', left: 32, right: 130, bottom: 90, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ width: 220, height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.55)' }}></div>
              <div style={{ width: '90%', height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.3)' }}></div>
            </div>
          </div>)}
          <div style={{ position: 'absolute', left: 22, right: 22, top: 80, zIndex: 5, opacity: notif, transform: `translateY(${(1 - ease(T, s + 1.2, 0.45, Easing.easeOutBack)) * -160}px)` }}>
            <div style={{ background: 'rgba(252,243,226,0.96)', borderRadius: 34, padding: '24px 26px', display: 'flex', gap: 20, alignItems: 'center' }}>
              <img src="assets/logo.png" style={{ width: 76, height: 76, borderRadius: 18, flex: 'none' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontFamily: POP, fontWeight: 700, fontSize: 30, color: ink }}>Salwaa · maintenant</div>
                <div style={{ fontFamily: POP, fontWeight: 500, fontSize: 28, color: '#4A3D26' }}>C’est l’heure de {c.prayer}. Tes apps se bloquent.</div>
              </div>
            </div>
          </div>
          <div style={{ position: 'absolute', inset: 0, zIndex: 6, background: ink, opacity: blk, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px', textAlign: 'center', gap: 30 }}>
            <div style={{ width: 180, height: 180, borderRadius: 90, background: done ? gold : 'rgba(224,169,58,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${l}) translateX(${shake}px)` }}>
              {done ? <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 90, color: ink }}>✓</span>
                : <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={gold} strokeWidth="2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>}
            </div>
            <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 60, lineHeight: 1.05, color: cream }}>{done ? 'Qu’Allah accepte.' : `${c.app} est bloqué`}</div>
            <div style={{ fontFamily: POP, fontWeight: 500, fontSize: 34, color: '#9C8B70' }}>{done ? 'Tes apps sont débloquées.' : `${c.prayer} · ${c.time}`}</div>
            <div style={{ marginTop: 30, background: gold, color: ink, fontFamily: POP, fontWeight: 700, fontSize: 38, padding: '24px 64px', borderRadius: 999, opacity: done ? 0 : 1, transform: `scale(${1 - press * 0.08})` }}>J’ai prié</div>
          </div>
          <div style={{ position: 'absolute', top: 22, left: '50%', marginLeft: -80, width: 160, height: 44, borderRadius: 22, background: '#000', zIndex: 9 }}></div>
        </div>
      </div>
    </div>
  );
}

function Payoff({ T, s, c, k }) {
  const a = ease(T, s, 0.5), l = ease(T, s + 0.6, 0.6, Easing.easeOutBack), d = ease(T, s + 1.2, 0.5);
  if (a <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 45% at 50% 50%, ${k.glow}, rgba(0,0,0,0) 70%), ${k.bg}`, opacity: a, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', textAlign: 'center' }}>
      <div style={{ fontFamily: POP, fontWeight: 800, fontSize: 84, lineHeight: 1.06, letterSpacing: '-0.03em', color: k.ink, textWrap: 'balance' }}>{c.a} <span style={{ color: k.gold }}>{c.g}</span></div>
      <div style={{ marginTop: 90, display: 'flex', alignItems: 'center', gap: 28, transform: `scale(${l})` }}>
        <img src="assets/logo.png" style={{ width: 140, height: 140, borderRadius: 34, boxShadow: `0 0 90px ${k.glow}` }} />
        <span style={{ fontFamily: POP, fontWeight: 800, fontSize: 84, color: k.ink }}>Salwaa</span>
      </div>
      <div style={{ marginTop: 50, fontFamily: MONO, fontWeight: 500, fontSize: 34, letterSpacing: '0.2em', color: k.gold, opacity: d }}>LIEN DANS LA BIO</div>
    </div>
  );
}

const PARTS = { big: Big, list: List, hadith: Hadith, phone: Phone, payoff: Payoff };

function Piece({ id }) {
  const { T, CUES: C } = useComposition();
  const v = VIDEOS[id], k = THEMES[v.theme];
  const names = JSON.parse(window.OM_SCENES).map((x) => x.name);
  return (
    <div data-screen-label={`t=${Math.floor(T)}s`} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: k.bg }}>
      {v.scenes.map((c, i) => {
        const P = PARTS[c.type], s = C[names[i]], e = i < names.length - 1 ? C[names[i + 1]] : 9999;
        return <P key={i} T={T} s={s} e={e} c={c} k={k} />;
      })}
    </div>
  );
}

function SalwaaLot() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS || { motionEditor: true });
  const k = THEMES[VIDEOS[window.VIDEO_ID].theme];
  return (
    <>
      <CompositionStage width={W} height={H} scenes={window.OM_SCENES} playback={window.OM_PLAYBACK} bg={k.bg}>
        <Piece id={window.VIDEO_ID} />
      </CompositionStage>
      <TweaksPanel>
        <TweakSection label="Vidéo" />
        <TweakToggle label="Motion editor" value={t.motionEditor} onChange={(v) => setTweak('motionEditor', v)} />
      </TweaksPanel>
    </>
  );
}
window.SalwaaLot = SalwaaLot;
