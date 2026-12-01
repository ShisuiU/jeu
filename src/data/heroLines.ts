// RÉPLIQUES DES HÉROS — ce qu'ils disent quand on touche leur portrait (fiche du héros),
// et après une victoire pour le héros qui a le plus compté. Courtes, dans leur caractère.

import { WAVE_D_LINES } from './heroesWaveD';

export const HERO_LINES: Record<string, string[]> = {
  aldric: [
    'Trois cents noms sur ce bouclier. Je ne compte pas en ajouter un.',
    'Tenez la ligne. Je m’occupe du reste.',
    'Le Mur Blanc est tombé. Pas moi.',
  ],
  seraphine: [
    'Relève-toi. Tu prieras plus tard.',
    'J’ai assez chanté pour les morts. Ce soir, je chante pour vous.',
    'La lumière ne demande pas la permission.',
  ],
  corvin: [
    'Ce rapport n’existe pas. Moi non plus.',
    'La Chancellerie vous remercie. Officieusement.',
    'Les crocs, c’est nouveau. Le travail, non.',
  ],
  hesper: [
    'Unité quarante-deux, reviens ici. Tout de suite.',
    'Deux cents drones, deux cents noms. Oui, je les connais tous.',
    'Si ça bouge, je le gèle. Si ça ne bouge pas, je le répare.',
  ],
  idris: [
    'Six cents batailles. J’en ai perdu une. C’est assez.',
    'Avancez. En arrière, il n’y a que des machines.',
    'Votre époque est bruyante. Je l’aime bien.',
  ],
  varkhaal: [
    'Ces chaînes ? Un souvenir. Et un argument.',
    'Trois siècles à genoux. Je me rattrape.',
    'Qu’ils viennent. Je sais encore brûler.',
  ],
  sulfura: [
    'Tu trembles, mon enfant. Viens près du feu.',
    'Je les ai tous vus naître. Je les verrai tous finir.',
    'Pourquoi je suis là ? Tu poses trop de questions.',
  ],
  elowen: [
    'Écoute. Les arbres crient moins fort aujourd’hui.',
    'Chaque racine est une promesse. Je les tiens toutes.',
    'Respire. La forêt respire avec toi.',
  ],
  torvald: [
    'Quarante ans devant ces pierres. Elles brillent pour toi, maintenant.',
    'Pas de précipitation. Les montagnes ne courent pas.',
    'On m’a dit de garder. Je garde.',
  ],
  maelis: [
    '(Elle hoche la tête, une seule fois.)',
    '(Elle désigne l’horizon du bout de sa flèche.)',
    '(Un sourire, très bref. Puis la brume.)',
  ],
  vaelshira: [
    'Sept mondes, sept fins. Celui-ci aura un après.',
    'Je connais ce moment. C’est maintenant qu’on choisit.',
    'Les étoiles se taisent quand tu passes. Bon signe.',
  ],
  isel: [
    'D’en haut, la guerre ressemble à une carte. D’ici, ça sent la fumée.',
    'Je ne devais pas descendre. Je ne remonte pas.',
    'Regarde ! Une vraie pluie. Pas une simulation.',
  ],
  brann: [
    'Un roi, un dieu, une prophétie ? Je préfère ma hache.',
    'On partage le butin. Moi d’abord.',
    'Tu parles trop. On y va ?',
  ],
  kaedra: [
    'Quatre mille ans et il n’écoute toujours personne.',
    'Le sable efface les traces. Pas les miennes.',
    'Ma lame est rapide. Ma patience, moins.',
  ],
  azhar: [
    'J’ai voulu enfermer le soleil. Le monde a payé.',
    'Un roi répare ce qu’il a brisé. Même quatre mille ans après.',
    'Inclinez-vous devant personne. Pas même devant moi.',
  ],
  ysolde: [
    'L’écharde me rappelle l’Arbre. Chaque jour.',
    'Pourrie ou saine, une forêt reste une forêt.',
    'J’ai choisi les deux. Je choisis encore.',
  ],
  orin: [
    'Personne n’est « non rentable ». Bouge pas, je soigne.',
    'J’ai coupé le réseau. Je n’ai pas coupé le cœur.',
    'Respire lentement. L’essaim fait le reste.',
  ],
  tamsin: [
    'Écoute le rythme. Ton cœur suit déjà.',
    'Réveiller les morts, c’est facile. Les vivants, c’est autre chose.',
    'Un battement de plus, et on gagne.',
  ],
  nerissa: [
    'Un siècle à attendre. Je sais être patiente.',
    'Mon nom, je le reprendrai. Avec les intérêts.',
    'Morvath tient parole. Moi aussi.',
  ],
  caelum: [
    'J’avais raison. Je ne vous le reprocherai pas.',
    'Le ciel parle. Presque personne n’écoute.',
    'Les étoiles mortes brillent encore un moment. Nous aussi.',
  ],
  solenne: [
    'Je me souviens de chacun de vos noms. Même des oubliés.',
    'Le Cœur bat encore. Je l’entends.',
    'Douze ans de sommeil. Je ne perdrai pas une minute de plus.',
  ],
  liran: [
    'Liran ! Je m’appelle Liran ! Ça fait du bien de le crier.',
    'Le bourg n’existe plus. Je dirai son nom quand même.',
    'Oyez, oyez ! Les Héritiers sont en marche !',
  ],
  garrek: [
    'Une chaîne de plus ou de moins, je la forge en une nuit.',
    'Derrière moi, petit. La suie, ça protège.',
    'J’ai forgé une clé, une fois. Meilleure idée de ma vie.',
  ],
  nyra: [
    'Calibrage terminé. On peut y aller.',
    'Ce fusil a cent réparations. Il ne m’a jamais lâchée.',
    'Moins de bruit, plus de précision.',
  ],
  osric: [
    'Le capitaine m’a appris à tenir. Je tiens.',
    'Je n’ai pas d’éperons. J’ai un bouclier, c’est mieux.',
    'Restez derrière moi. Enfin, si vous voulez bien.',
  ],
  tavi: [
    'J’entends l’eau sous nos pieds. On ne mourra pas de soif.',
    'Bois. Tu iras mieux.',
    'Une source partagée ne tarit jamais.',
  ],
  mirelle: [
    'Ma voix éteignait les âmes. Maintenant, elle les rallume.',
    'Écoute bien. Cette chanson-là est pour toi.',
    'Ce soir, personne ne part. C’est promis.',
  ],
  thalor: [
    'Je ne bouge que pour une bonne raison. Vous en êtes une.',
    'Mes fissures brillent. Ça veut dire que je suis vivant.',
    'Une porte se garde. Des amis se protègent.',
  ],
  elyra: [
    'Chaque matin, tu étais là. Je m’en souviens.',
    'Une aube de plus, et le monde guérit un peu.',
    'Je devais repartir. J’ai choisi de rester.',
  ],
  ondine: [
    'Un point de travers, et tout se défait. Alors je couds droit.',
    'Il voulait un monde parfait. Je préfère le nôtre.',
    'Les étoiles se cousent avec patience. Et du fil solide.',
  ],
  pia: [
    'Tu saignes ? Viens par là, j’ai ce qu’il faut.',
    'Celle-ci soigne. Celle-là… non, celle-là, on ne la touche pas.',
    'La lune fait pousser les meilleures herbes.',
  ],
  dorn: [
    'Paie-moi en soupe chaude, ça ira.',
    'Six seigneurs. Vous êtes les premiers à ne pas fuir.',
    'L’épée est ébréchée. Moi aussi. On fait encore le travail.',
  ],
  lio: [
    'Attends, je resserre un boulon et on y va.',
    'Mes drones t’ont à l’œil. Gentiment.',
    'Ce bras ? Version trois. Bien meilleure que l’originale.',
  ],
  vesk: [
    'Ta bourse est bien lourde. Je pourrais t’aider à la porter.',
    'Les toits, c’est mon royaume.',
    'Je n’ai rien pris. Enfin… presque rien.',
  ],
  fenn: [
    'Frêne a senti quelque chose. On y va.',
    'Une piste, une proie. C’est simple.',
    'La forêt se souvient. Moi aussi.',
  ],
  nakht: [
    'Vingt ans devant une porte. Je sais attendre.',
    'Derrière le bouclier. Tous.',
    'Le soleil se lève sur le sable. Il se lèvera encore.',
  ],
  kiro: [
    'Chut. Ils ne m’entendront pas venir.',
    'Je suis déjà derrière eux.',
    'Effacé. Pas disparu.',
  ],
  odalie: [
    'La sentence est rendue. Avançons.',
    'Le froid garde l’esprit clair.',
    'J’ai jugé l’Église. Je peux juger n’importe qui.',
  ],
  maren: [
    'La flamme tient. Tant qu’elle tient, on avance.',
    'Douze ans seule devant cette lanterne. Je ne suis plus seule.',
    'La mer reprend ce qu’on oublie. Alors souvenez-vous de tout.',
  ],
  corentin: [
    'Première Garde, à vos ordres. Cent ans de retard, mais présent.',
    'Derrière mon bouclier. La marée ne passera pas.',
    'J’ai retrouvé mon nom. Je n’en demandais pas tant.',
  ],
  merrin: [
    'Respire. Je suis là. La lanterne aussi.',
    'J’ai recousu pire que toi, et il danse encore.',
    'On ne laisse personne dans le noir.',
  ],
  jory: [
    'Touché ! Bon, presque. La prochaine, c’est la bonne.',
    'Mes moutons étaient plus disciplinés que vous.',
    'J’ai encore des cailloux. J’ai toujours des cailloux.',
  ],
  sefa: [
    'Je prends l’eau d’abord. On parle après.',
    'Le sable efface les traces. Les miennes surtout.',
    'Deux lames. Une pour toi, une pour ton ombre.',
  ],
  ansel: [
    'Porte nord, rien à signaler. Enfin, presque rien.',
    'Vingt ans de garde. Je sais attendre.',
    'Derrière moi. Toujours derrière moi.',
  ],
  rhoswen: [
    'Encore une étoile tombée. Je l’ai notée.',
    'Le ciel ment rarement. Ce soir, il nous aide.',
    'Regarde en haut. Il y a toujours une direction.',
  ],
  brakka: [
    'C’est servi ! Chaud, comme toujours.',
    'Dix mille bouches, et pas une plainte. Enfin, pas deux.',
    'Je coupe, je tranche, je découpe. Même métier.',
  ],
  ilse: [
    'Chut. Écoute la cloche.',
    'Une note grave, et tout se fige.',
    'Le beffroi sonne pour les tempêtes. Je suis la tempête.',
  ],
  naerys: [
    'Le vent tourne. Ma flèche aussi.',
    'Compte jusqu’à trois. Non, trop tard.',
    'L’orage m’a appris la patience. Puis la vitesse.',
  ],
  gorm: [
    'Vas-y. Frappe. J’ai le temps.',
    'Cent ans d’enclume. Ça forge le caractère.',
    'Mes poings ne refroidissent jamais.',
  ],
  zahra: [
    'Bois. Le désert attendra.',
    'L’eau monte quand je chante. Alors je chante.',
    'Chaque goutte est une promesse. Je les tiens toutes.',
  ],
  bastien: [
    'Le soleil est haut. On a encore le temps de faucher.',
    'Ma mère disait : finis ton sillon. Je finis toujours.',
    'Une faux, ça ne s’émousse pas si on sait la tenir.',
  ],
  tilde: [
    'Boulon, arrête de bipper. Oui, je t’ai vu.',
    'Si ça grince, je répare. Si ça mord, je répare plus vite.',
    'Passe-moi la clé de douze. Non, l’autre.',
  ],
  roc: [
    'Le fer se plie. Moi, non.',
    'Encore un coup ? Vas-y, j’ai l’habitude.',
    'Une bonne armure, c’est cent coups de marteau. Et toi, combien ?',
  ],
  wenna: [
    'Assieds-toi. La mousse soigne, si on la laisse faire.',
    'La lune sèche mieux les herbes que le soleil.',
    'Ce qui pique guérit. Ce qui sent bon, je m’en méfie.',
  ],
  kesh: [
    'Le sable me raconte où tu iras.',
    'Ta peur a une odeur. Elle sent le métal.',
    'Une pièce pour ton avenir. Deux pour le changer.',
  ],
  oriane: [
    'La lune s’est couchée. À moi de jouer.',
    'Une seule entaille. Les étoiles font le reste.',
    'Ne regarde pas en haut. C’est là que je suis.',
  ],
  hadrien: [
    'Le sel ne pourrit jamais. Moi non plus.',
    'Derrière moi. Tout le monde, derrière moi.',
    'Mon bouclier a goûté la Fracture. Il en redemande.',
  ],
  ysmae: [
    'Chaque fil a sa place. Toi aussi, bientôt.',
    'Ne bouge pas. Tu vas abîmer le motif.',
    'J’ai une étagère libre. Elle t’attend.',
  ],
  tobbe: [
    'Boum ! Boum ! Plus fort, la Légion !',
    'Si je ris, c’est que tout va bien. Enfin, presque.',
    'Mon tambour bat plus vite que ton cœur.',
  ],
  sorcha: [
    'Neige, au pied. Non ? Bon, attaque alors.',
    'Le froid ralentit tout. Sauf mes flèches.',
    'La forêt se souvient. Moi aussi.',
  ],
  djeral: [
    'J’ai vu deux de toi. J’ai tiré deux fois.',
    'Le désert ment. Mon œil, jamais.',
    'La chaleur tremble. Ma main, non.',
  ],
  cassien: [
    'Tiens bon. Mes nanites sont déjà en route.',
    'Je recolle les os, pas les cœurs. Désolé.',
    'Respire avec moi. Un… deux… voilà.',
  ],
  vespera: [
    'La fumée monte toujours. Toi, tu vas tomber.',
    'On m’a jetée au feu. Le feu m’a rendue.',
    'Chut. Écoute crépiter tes regrets.',
  ],
  ivo: [
    'Encore un tour de garde ? Avec plaisir !',
    'Ma lance est chaude. Mon courage aussi, presque.',
    'Un jour, ils chanteront mon nom. Enfin, j’espère.',
  ],
  pell: [
    'La tortue ne se presse jamais. Moi non plus.',
    'Reste derrière la carapace, petit.',
    'Le filet attrape tout. Même les ennuis.',
  ],
  linnea: [
    'La rosée ne ment pas : on court plus vite !',
    'Une goutte pour toi, une goutte pour toi…',
    'Le matin est le plus beau moment pour se battre.',
  ],
  gaspard: [
    'Attention, ça colle. Non, vraiment, ça colle.',
    'Encore une explosion ? C’était prévu.',
    'La science demande des sacrifices. Surtout mes sourcils.',
  ],
  nim: [
    'Trouvé, volé, rangé.',
    'Les conduits, c’est chez moi. Bienvenue.',
    'Bzzt ! Encore un qui n’a rien vu venir.',
  ],
  maud: [
    'Chaque cloche a son mort. Pas toi, pas aujourd’hui.',
    'J’ai creusé assez de tombes pour cette vie.',
    'Repose-toi plus tard. Bats-toi maintenant.',
  ],
  arek: [
    'La dune se fend toujours du bon côté.',
    'Les caravanes passent. Les Échos, non.',
    'Mon cimeterre a soif de sable.',
  ],
  selka: [
    'Plus haut, l’air est plus pur. Et plus froid.',
    'Je tisse la brume. Toi, tu t’y perds.',
    'Le givre arrive en silence.',
  ],
  fennor: [
    'Je… suis… prêt.',
    'Mes racines… tiennent… bon.',
    'Pousse… doucement… et ne recule jamais.',
  ],
  isaure: [
    'Chaque éclat a une couleur. Chaque couleur, un saint.',
    'Un duel, c’est une prière rapide.',
    'La lumière passe toujours à travers.',
  ],
  quill: [
    'Une dernière chanson avant la bataille ?',
    'Le Néant fredonne. Je lui réponds.',
    'Mes cordes vibrent : l’ennemi tremble.',
  ],
  okoro: [
    'Douze portes. La treizième aura moins de chance.',
    'Frappe-moi plus fort, je n’ai rien senti.',
    'Le bélier ne recule pas.',
  ],
  lyssandre: [
    'Analyse terminée. Résultat : tu perds.',
    'Inachevée, mais pas incomplète.',
    'J’ai choisi mon nom. Et mes ennemis.',
  ],
  mirka: [
    'Un point par étoile. Il en manque encore.',
    'Ne t’inquiète pas, le fil tient.',
    'La lune me guide l’aiguille.',
  ],
  dov: [
    'Cent combats. Cent et un, bientôt.',
    'Pas d’arme ? Pas besoin.',
    'Relève-toi, je n’ai pas fini.',
  ],
  hesta: [
    'Qui a encore faim ?',
    'La marmite ne refroidit jamais.',
    'Trop salé ? Personne ne s’est plaint.',
  ],
  rook: [
    'Le piège est déjà posé.',
    'Les Gardiens font semblant de ne pas me voir.',
    'Un pas de plus… voilà.',
  ],
  cyprien: [
    'Oyez, oyez !',
    'Le sceau brille : en avant !',
    'La Couronne compte sur vous.',
  ],
  zephine: [
    'Quatorze prototypes. Celui-là tient.',
    'Trop vite ? Jamais assez.',
    'Attention à la verrière !',
  ],
  tarq: [
    'La meute a faim.',
    'Mes os sont plus durs que tes lames.',
    'Elles rient encore. Cours.',
  ],
  elwy: [
    'Bourdonnez, mes belles.',
    'Le miel guérit. Le dard punit.',
    'La ruche protège les siens.',
  ],
  anouk: [
    'L’orage approche. Je le sens.',
    'Je l’avais prédit.',
    'Que le ciel tombe sur eux.',
  ],
  brevine: [
    'Déjà derrière toi.',
    'Une dent de plus pour le collier.',
    'La Légion suit. Moi, je devance.',
  ],
  malo: [
    'Personne ne passe le quai.',
    'Ancre jetée. On ne bouge plus.',
    'J’ai porté plus lourd.',
  ],
  sahar: [
    'Que les puits s’ouvrent.',
    'Mes tribus ne plient pas.',
    'Le soleil se lève pour sa reine.',
  ],
  nyxa: [
    'Le Néant m’a appris où frapper.',
    'Je ne sers plus personne. Mais je reste.',
    'Plie la lumière. Disparais.',
  ],
  ...WAVE_D_LINES, // vague D (v1.121.0)
};

/** Réplique suivante d'un héros (la citation de sa fiche, puis ses trois répliques). */
export function heroLine(heroId: string, quote: string, i: number): string {
  const q = /^«\s*(.*?)\s*»$/.exec(quote)?.[1] ?? quote;
  const all = [q, ...(HERO_LINES[heroId] ?? [])];
  return all[((i % all.length) + all.length) % all.length];
}
