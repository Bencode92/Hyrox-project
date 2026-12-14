/* ============================================================
   MUSCU-EXERCISES  —  Exercise DB + Program Generation
   Focused on Hyrox-relevant strength training
   ============================================================ */

const MuscuExercises = (() => {

  // ── Exercise Database with video tutorials & technique cues ─
  const DB = [
    // ─── LOWER BODY ─────────────────────────────────────────
    { id: 'back_squat', name: 'Back Squat', category: 'lower', subcategory: 'quad', equipment: 'barbell',
      hyrox: ['sled_push','wall_balls','lunges'], primary: ['quadriceps','fessiers'], secondary: ['ischio-jambiers','core'],
      videoUrl: 'https://www.youtube.com/watch?v=ultWZbUMPL8',
      cues: ['Pieds largeur d\'épaules, pointes légèrement vers l\'extérieur', 'Barre sur les trapèzes (pas le cou)', 'Descendre en cassant hanches ET genoux simultanément', 'Genoux dans l\'axe des pieds, ne pas rentrer', 'Descendre au moins à la parallèle (cuisse // sol)', 'Pousser le sol avec les talons en remontant', 'Garder la poitrine haute, regard droit devant'],
      mistakes: ['Genoux qui rentrent vers l\'intérieur', 'Dos qui arrondit (butt wink)', 'Talons qui décollent', 'Descente incomplète (half-squat)'] },

    { id: 'front_squat', name: 'Front Squat', category: 'lower', subcategory: 'quad', equipment: 'barbell',
      hyrox: ['wall_balls','sled_push'], primary: ['quadriceps','core'], secondary: ['fessiers'],
      videoUrl: 'https://www.youtube.com/watch?v=m4ytaCJZpl0',
      cues: ['Prise clean : coudes hauts, barre sur les deltoïdes antérieurs', 'Torse le plus vertical possible', 'Descente profonde, genoux en avant OK', 'Core très engagé pour ne pas s\'effondrer', 'Idéal pour transférer vers les wall balls Hyrox'],
      mistakes: ['Coudes qui tombent (barre roule)', 'Dos qui arrondit', 'Pas assez de mobilité chevilles'] },

    { id: 'goblet_squat', name: 'Goblet Squat', category: 'lower', subcategory: 'quad', equipment: 'kettlebell',
      hyrox: ['wall_balls'], primary: ['quadriceps','fessiers'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=MeIiIdhvXT4',
      cues: ['Tenir le KB contre la poitrine, coudes vers le bas', 'Pieds un peu plus larges que les épaules', 'Descendre profond entre les jambes', 'Excellent exercice d\'apprentissage du squat', 'Garder le poids contre le torse pendant tout le mouvement'],
      mistakes: ['KB trop loin du corps', 'Dos arrondi', 'Genoux qui rentrent'] },

    { id: 'leg_press', name: 'Leg Press', category: 'lower', subcategory: 'quad', equipment: 'machine',
      hyrox: ['sled_push'], primary: ['quadriceps','fessiers'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ',
      cues: ['Pieds au milieu de la plateforme, largeur épaules', 'Dos bien plaqué contre le dossier', 'Descendre jusqu\'à 90° minimum aux genoux', 'Ne pas verrouiller les genoux en haut', 'Simule le mouvement de poussée du sled Hyrox'],
      mistakes: ['Bassin qui décolle du siège', 'Genoux verrouillés en extension', 'Pieds trop bas (stress rotulien)'] },

    { id: 'deadlift', name: 'Deadlift', category: 'lower', subcategory: 'hip', equipment: 'barbell',
      hyrox: ['sled_pull','farmers_carry'], primary: ['ischio-jambiers','fessiers','dos'], secondary: ['core','avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q',
      cues: ['Barre au-dessus du milieu du pied', 'Pieds largeur de hanches', 'Agripper la barre juste en dehors des genoux', 'Dos droit/neutre : imaginer un manche à balai le long de la colonne', 'Tirer en poussant le sol, pas en tirant avec le dos', 'Verrouiller hanches et genoux en haut', 'Mouvement inverse pour reposer (hinge d\'abord)'],
      mistakes: ['Dos arrondi (très dangereux en charge lourde)', 'Barre trop loin du corps', 'Tirer avec les bras', 'Hyperextension du dos en haut'] },

    { id: 'rdl', name: 'Romanian Deadlift (RDL)', category: 'lower', subcategory: 'hip', equipment: 'barbell',
      hyrox: ['sled_pull'], primary: ['ischio-jambiers','fessiers'], secondary: ['dos','core'],
      videoUrl: 'https://www.youtube.com/watch?v=7j-2w4-P14I',
      cues: ['Départ debout, barre dans les mains', 'Pousser les hanches EN ARRIÈRE (hip hinge)', 'Légère flexion des genoux (pas un squat)', 'Barre glisse le long des cuisses', 'Descendre jusqu\'à sentir l\'étirement des ischios', 'Serrer les fessiers pour remonter', 'Excellent pour la force de tirage Hyrox'],
      mistakes: ['Arrondir le dos', 'Trop plier les genoux', 'Barre qui s\'éloigne des jambes'] },

    { id: 'hip_thrust', name: 'Hip Thrust', category: 'lower', subcategory: 'hip', equipment: 'barbell',
      hyrox: ['sled_push','burpees'], primary: ['fessiers'], secondary: ['ischio-jambiers','core'],
      videoUrl: 'https://www.youtube.com/watch?v=SEdqd1n0cvg',
      cues: ['Dos appuyé contre un banc à hauteur des omoplates', 'Pieds au sol, genoux à 90° en haut du mouvement', 'Barre sur le pli des hanches (utiliser un pad)', 'Pousser les hanches vers le plafond', 'Serrer fort les fessiers en haut (2s)', 'Menton rentré, ne pas cambrer le dos'],
      mistakes: ['Hyperextension du dos en haut', 'Pieds trop proches ou trop loin', 'Ne pas monter assez haut'] },

    { id: 'bulgarian_split', name: 'Bulgarian Split Squat', category: 'lower', subcategory: 'quad', equipment: 'dumbbells',
      hyrox: ['lunges','sled_push'], primary: ['quadriceps','fessiers'], secondary: ['core','stabilisateurs'],
      videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE',
      cues: ['Pied arrière sur un banc, lacets vers le bas', 'Pied avant suffisamment loin du banc', 'Descendre le genou arrière vers le sol', 'Torse droit, légère inclinaison avant OK', 'Pousser avec le talon du pied avant', 'Directement applicable aux lunges Hyrox'],
      mistakes: ['Pied avant trop près du banc', 'Genou avant qui dépasse trop les orteils', 'Torse qui penche trop'] },

    { id: 'walking_lunge', name: 'Walking Lunges', category: 'lower', subcategory: 'quad', equipment: 'dumbbells',
      hyrox: ['lunges'], primary: ['quadriceps','fessiers'], secondary: ['ischio-jambiers','core'],
      videoUrl: 'https://www.youtube.com/watch?v=L8fvypPrzzs',
      cues: ['Grand pas en avant, genou arrière frôle le sol', 'Torse droit, core engagé', 'Genou avant au-dessus de la cheville', 'Pousser avec le talon pour avancer', 'Directement transférable aux 200m lunges Hyrox', 'Pratiquer avec poids pour simuler le sandbag'],
      mistakes: ['Pas trop courts', 'Genou qui rentre', 'Torse qui penche', 'Manque d\'équilibre (renforcer le core)'] },

    { id: 'step_up', name: 'Step-ups', category: 'lower', subcategory: 'quad', equipment: 'dumbbells',
      hyrox: ['lunges','sled_push'], primary: ['quadriceps','fessiers'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=dQqApCGd5Cw',
      cues: ['Hauteur du banc : cuisse parallèle au sol quand pied posé', 'Monter en poussant avec le pied sur le banc (pas d\'élan)', 'Contrôler la descente', 'Alterner les jambes ou faire une série par jambe'],
      mistakes: ['Se pousser avec le pied au sol', 'Banc trop haut', 'Descente non contrôlée'] },

    { id: 'calf_raise', name: 'Calf Raises', category: 'lower', subcategory: 'calves', equipment: 'machine',
      hyrox: ['sled_push','course'], primary: ['mollets'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=gwLzBJYoWlI',
      cues: ['Monter sur la pointe des pieds au maximum', 'Pause 2s en haut pour la contraction', 'Descente lente et contrôlée', 'Étirer en bas (talon sous le step)', 'Important pour la propulsion en course'],
      mistakes: ['Mouvement trop rapide', 'Amplitude incomplète', 'Genoux pliés'] },

    { id: 'leg_curl', name: 'Leg Curl', category: 'lower', subcategory: 'hip', equipment: 'machine',
      hyrox: ['course'], primary: ['ischio-jambiers'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs',
      cues: ['Pad sur les chevilles (pas les mollets)', 'Contracter les ischios pour plier', 'Pause en haut, descente lente (3s)', 'Ne pas soulever les hanches du banc'],
      mistakes: ['Mouvement explosif sans contrôle', 'Hanches qui se soulèvent', 'Amplitude incomplète'] },

    { id: 'leg_extension', name: 'Leg Extension', category: 'lower', subcategory: 'quad', equipment: 'machine',
      hyrox: ['sled_push'], primary: ['quadriceps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0',
      cues: ['Pad sur les chevilles', 'Extension complète (sans verrouiller)', 'Pause 1s en haut', 'Descente contrôlée (3s)', 'Dos bien plaqué contre le dossier'],
      mistakes: ['Mouvement balistique', 'Charge trop lourde', 'Utiliser l\'élan du corps'] },

    // ─── UPPER PUSH ─────────────────────────────────────────
    { id: 'bench_press', name: 'Bench Press', category: 'upper_push', subcategory: 'chest', equipment: 'barbell',
      hyrox: ['burpees','sled_push'], primary: ['pectoraux','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg',
      cues: ['Omoplates serrées et tirées vers le bas', 'Légère cambrure naturelle du dos', 'Pieds au sol, stables', 'Barre descend au niveau des mamelons', 'Bras à ~75° du corps (pas 90°)', 'Pousser en arc léger vers le visage', 'Expirer en poussant'],
      mistakes: ['Omoplates non rétractées', 'Rebond sur la poitrine', 'Fesses qui décollent du banc', 'Bras trop écartés (stress épaule)'] },

    { id: 'incline_db_press', name: 'Incline DB Press', category: 'upper_push', subcategory: 'chest', equipment: 'dumbbells',
      hyrox: ['burpees'], primary: ['pectoraux','épaules'], secondary: ['triceps'],
      videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8',
      cues: ['Banc incliné à 30-45°', 'DB au niveau des épaules en bas', 'Pousser en rapprochant légèrement les DB en haut', 'Omoplates serrées comme au bench', 'Contrôler la descente (2-3s)'],
      mistakes: ['Inclinaison trop haute (devient un OHP)', 'DB qui claquent en haut', 'Coudes trop bas'] },

    { id: 'ohp', name: 'Overhead Press', category: 'upper_push', subcategory: 'shoulder', equipment: 'barbell',
      hyrox: ['wall_balls'], primary: ['épaules','triceps'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI',
      cues: ['Barre sur les clavicules/deltoïdes', 'Pieds largeur de hanches, fessiers et core serrés', 'Pousser la barre verticalement (légèrement en arrière de la tête)', 'Tête passe "à travers" une fois la barre au-dessus', 'Verrouiller les coudes en haut', 'Directement transférable aux wall balls Hyrox'],
      mistakes: ['Cambrure excessive du dos', 'Pousser la barre en avant', 'Ne pas engager le core'] },

    { id: 'db_ohp', name: 'DB Overhead Press', category: 'upper_push', subcategory: 'shoulder', equipment: 'dumbbells',
      hyrox: ['wall_balls'], primary: ['épaules','triceps'], secondary: ['core','stabilisateurs'],
      videoUrl: 'https://www.youtube.com/watch?v=qEwKCR5JCog',
      cues: ['DB à hauteur d\'oreilles, coudes à 90°', 'Pousser verticalement', 'Rotation naturelle en haut', 'Plus de travail de stabilisation que la barre'],
      mistakes: ['Cambrure du dos', 'Coudes trop en arrière', 'Charge asymétrique'] },

    { id: 'dips', name: 'Dips', category: 'upper_push', subcategory: 'chest', equipment: 'bodyweight',
      hyrox: ['burpees','sled_push'], primary: ['pectoraux','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=2z8JmcrW-As',
      cues: ['Mains sur les barres, bras tendus en haut', 'Légère inclinaison avant (pecs) ou droit (triceps)', 'Descendre jusqu\'à 90° aux coudes', 'Coudes proches du corps', 'Pousser fort pour remonter', 'Ajouter du poids quand >15 reps facile'],
      mistakes: ['Descendre trop bas (stress épaule)', 'Épaules qui montent vers les oreilles', 'Mouvement de balancier'] },

    { id: 'push_ups', name: 'Push-ups', category: 'upper_push', subcategory: 'chest', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['pectoraux','triceps'], secondary: ['épaules','core'],
      videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
      cues: ['Corps en planche : tête-épaules-hanches-chevilles alignés', 'Mains sous les épaules ou légèrement plus large', 'Descendre poitrine au sol', 'Coudes à 45° (pas perpendiculaires)', 'Mouvement de base des burpees Hyrox'],
      mistakes: ['Hanches qui s\'affaissent', 'Mouvement partiel', 'Coudes trop écartés'] },

    { id: 'lateral_raise', name: 'Lateral Raises', category: 'upper_push', subcategory: 'shoulder', equipment: 'dumbbells',
      hyrox: ['farmers_carry'], primary: ['épaules'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo',
      cues: ['Debout, légère inclinaison avant', 'Lever les bras sur les côtés jusqu\'à hauteur d\'épaules', 'Légère rotation : petit doigt légèrement plus haut', 'Contrôler la descente', 'Charges légères, volume élevé'],
      mistakes: ['Trop de charge (élan du corps)', 'Lever au-dessus des épaules', 'Shrugs involontaires'] },

    { id: 'tricep_pushdown', name: 'Tricep Pushdown', category: 'upper_push', subcategory: 'arms', equipment: 'cable',
      hyrox: ['burpees','sled_push'], primary: ['triceps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=2-LAMcpzODU',
      cues: ['Coudes collés au corps', 'Pousser vers le bas jusqu\'à extension complète', 'Contrôler la remontée', 'Ne bouger que les avant-bras'],
      mistakes: ['Coudes qui bougent', 'Pencher le torse en avant', 'Charge trop lourde'] },

    { id: 'overhead_tricep_extension', name: 'Extension triceps au-dessus de la tête (poulie)', category: 'upper_push', subcategory: 'arms', equipment: 'cable',
      hyrox: ['wall_balls'], primary: ['triceps (longue portion)'], secondary: [],
      cues: ['Dos à la poulie, corde derrière la tête', 'Coudes pointés vers l\'avant, fixes', 'Étirement complet en bas, extension complète en haut', 'Gainage serré, pas de cambrure'],
      mistakes: ['Coudes qui s\'écartent', 'Cambrer le bas du dos', 'Charge trop lourde'] },

    // ── Pecs bas / chest lower-focus (expert priority) ─────────
    { id: 'decline_bench', name: 'Decline Bench Press', category: 'upper_push', subcategory: 'chest', equipment: 'barbell',
      hyrox: ['burpees','sled_push'], primary: ['pectoraux (bas)','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=LfyQBUKR8SE',
      cues: ['Banc décliné 15-30°', 'Barre descend vers le bas de la poitrine', 'Omoplates serrées comme au bench plat', 'Coudes ~45° du corps', 'Cible PRIORITAIREMENT le bas du pec'],
      mistakes: ['Inclinaison trop forte (perte d\'amplitude)', 'Coudes qui s\'écartent à 90°', 'Pousser depuis les pieds'] },

    { id: 'decline_db_press', name: 'Decline DB Press', category: 'upper_push', subcategory: 'chest', equipment: 'dumbbells',
      hyrox: ['burpees'], primary: ['pectoraux (bas)','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=LlPDPyiOZqI',
      cues: ['Banc décliné 15-30°', 'DB descendent au niveau des pecs bas', 'Rapprocher légèrement les DB en haut (squeeze)', 'Excellent volume bas du pec sans barre'],
      mistakes: ['Coudes trop bas', 'DB qui claquent', 'Amplitude raccourcie'] },

    { id: 'weighted_dips', name: 'Dips Pondérées (Pecs)', category: 'upper_push', subcategory: 'chest', equipment: 'dip_belt',
      hyrox: ['burpees','sled_push'], primary: ['pectoraux (bas)','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=l41SoWZiowI',
      cues: ['Ceinture lestée 5-30 kg', 'PENCHER LE TORSE EN AVANT 20-30° → cible pec bas', 'Coudes ~45°, descendre jusqu\'à 90°', 'Pousser fort, squeeze des pecs en haut', 'Le compound roi du bas du pec avec contrôle de charge'],
      mistakes: ['Torse droit (devient triceps)', 'Descendre trop bas (stress épaule)', 'Charge avant maîtrise du BW'] },

    { id: 'cable_crossover_high', name: 'Cable Crossover Haut→Bas', category: 'upper_push', subcategory: 'chest', equipment: 'cable',
      hyrox: [], primary: ['pectoraux (bas)'], secondary: ['épaules antérieures'],
      videoUrl: 'https://www.youtube.com/watch?v=taI4XduLpTk',
      cues: ['Poulies en HAUT, prise neutre', 'Légère inclinaison du torse vers l\'avant', 'Tirer les poignées vers le bas et vers le centre (croiser au niveau des cuisses)', 'Squeeze 2s en bas', 'ISOLATION pure du bas du pec — finisher idéal'],
      mistakes: ['Poulies au milieu (perte du ciblage bas)', 'Bras pliés', 'Mouvement balistique'] },

    { id: 'incline_bench', name: 'Incline Bench Press', category: 'upper_push', subcategory: 'chest', equipment: 'barbell',
      hyrox: ['burpees','sled_push'], primary: ['pectoraux (haut)','épaules','triceps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=jPLdzuHckI8',
      cues: ['Banc incliné 30-45°', 'Barre descend en haut de la poitrine (clavicules)', 'Omoplates serrées comme au bench plat', 'Compound pour haut du pec — équilibre la balance avec le décliné'],
      mistakes: ['Inclinaison trop haute (devient OHP)', 'Pieds qui dérapent', 'Rebond sur la poitrine'] },

    // ─── UPPER PULL ─────────────────────────────────────────
    { id: 'barbell_row', name: 'Barbell Row', category: 'upper_pull', subcategory: 'back', equipment: 'barbell',
      hyrox: ['sled_pull','rowing'], primary: ['dos','biceps'], secondary: ['core','avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ',
      cues: ['Penché à ~45°, dos droit/neutre', 'Tirer la barre vers le nombril', 'Serrer les omoplates en haut (2s)', 'Contrôler la descente', 'Core engagé, pas de balancier', 'Mouvement clé pour le sled pull Hyrox'],
      mistakes: ['Dos arrondi', 'Tricher avec l\'élan', 'Tirer vers la poitrine au lieu du ventre'] },

    { id: 'pull_ups', name: 'Pull-ups', category: 'upper_pull', subcategory: 'back', equipment: 'bodyweight',
      hyrox: ['sled_pull','skierg'], primary: ['dos','biceps'], secondary: ['core','avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g',
      cues: ['Prise pronation (paumes vers l\'avant), largeur épaules+', 'Initier en tirant les omoplates vers le bas', 'Menton au-dessus de la barre', 'Descente contrôlée (pas se laisser tomber)', 'Si impossible : commencer par les négatifs (descente lente)', 'Ajouter du poids quand >12 reps'],
      mistakes: ['Kipping (élan des hanches)', 'Amplitude incomplète', 'Ne pas descendre bras tendus'] },

    { id: 'weighted_chin_up', name: 'Chin-Up Pondérée', category: 'upper_pull', subcategory: 'back', equipment: 'dip_belt',
      hyrox: ['sled_pull'], primary: ['dos','biceps'], secondary: ['avant-bras','core'],
      videoUrl: 'https://www.youtube.com/watch?v=brhRXlOhsAM',
      cues: ['Prise supination (paumes vers soi), largeur épaules', 'Ceinture lestée 5-25 kg', 'Menton au-dessus de la barre, contrôle complet', 'Plus de biceps que pull-up classique', 'Compound clé pour la force de tirage Hyrox lourde'],
      mistakes: ['Kipping', 'Amplitude incomplète', 'Charge avant maîtrise du BW à 10 reps'] },

    { id: 'lat_pulldown', name: 'Lat Pulldown', category: 'upper_pull', subcategory: 'back', equipment: 'machine',
      hyrox: ['sled_pull','skierg'], primary: ['dos','biceps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc',
      cues: ['Prise large, légèrement incliné en arrière', 'Tirer vers le haut de la poitrine', 'Serrer les omoplates en bas du mouvement', 'Alternative/complément aux pull-ups', 'Simule le mouvement du SkiErg'],
      mistakes: ['Tirer derrière la nuque', 'Se pencher trop en arrière', 'Utiliser les biceps en premier'] },

    { id: 'seated_row', name: 'Seated Cable Row', category: 'upper_pull', subcategory: 'back', equipment: 'machine',
      hyrox: ['sled_pull','rowing'], primary: ['dos','biceps'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74',
      cues: ['Dos droit, poitrine sortie', 'Tirer vers le ventre', 'Serrer les omoplates (2s)', 'Ne pas balancer le torse', 'Simule le mouvement du rameur Hyrox'],
      mistakes: ['Trop de mouvement du torse', 'Arrondir le dos', 'Ne pas serrer les omoplates'] },

    { id: 'db_row', name: 'Dumbbell Row', category: 'upper_pull', subcategory: 'back', equipment: 'dumbbells',
      hyrox: ['sled_pull'], primary: ['dos','biceps'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=roCP6wCXPqo',
      cues: ['Un genou et une main sur le banc', 'Dos plat, parallèle au sol', 'Tirer le DB vers la hanche', 'Coude proche du corps', 'Rotation minimale du torse'],
      mistakes: ['Rotation du torse', 'Tirer vers l\'épaule', 'Dos arrondi'] },

    { id: 'face_pull', name: 'Face Pulls', category: 'upper_pull', subcategory: 'back', equipment: 'cable',
      hyrox: ['posture'], primary: ['deltoïdes post.','trapèzes'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk',
      cues: ['Câble à hauteur de visage', 'Tirer vers le visage en ouvrant les coudes', 'Rotation externe des épaules en fin de mouvement', 'Serrer les omoplates', 'Essentiel pour la santé des épaules (prévention)'],
      mistakes: ['Charge trop lourde', 'Pas de rotation externe', 'Tirer trop bas'] },

    { id: 'bicep_curl', name: 'Bicep Curl', category: 'upper_pull', subcategory: 'arms', equipment: 'dumbbells',
      hyrox: ['sled_pull','farmers_carry'], primary: ['biceps'], secondary: ['avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
      cues: ['Coudes fixes le long du corps', 'Monter en supination complète', 'Contrôler la descente (3s)', 'Ne pas balancer le corps'],
      mistakes: ['Élan du corps (cheat curl)', 'Coudes qui avancent', 'Descente trop rapide'] },

    { id: 'hammer_curl', name: 'Hammer Curl', category: 'upper_pull', subcategory: 'arms', equipment: 'dumbbells',
      hyrox: ['farmers_carry','sled_pull'], primary: ['biceps','brachioradial'], secondary: ['avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4',
      cues: ['Prise neutre (paumes face à face)', 'Coudes fixes', 'Travaille le brachioradial (grip Hyrox)', 'Excellent pour la force de préhension'],
      mistakes: ['Élan du corps', 'Coudes qui bougent'] },

    // ─── CORE ───────────────────────────────────────────────
    { id: 'plank', name: 'Plank', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['core'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=ASdvN_XEl_c',
      cues: ['Corps en ligne droite : tête-épaules-hanches-chevilles', 'Coudes sous les épaules', 'Serrer fessiers et abdos', 'Ne pas bloquer la respiration', 'Progresser : ajouter du poids sur le dos'],
      mistakes: ['Hanches trop hautes ou trop basses', 'Tête qui tombe', 'Oublier de respirer'] },

    { id: 'hanging_leg_raise', name: 'Hanging Leg Raises', category: 'core', subcategory: 'abs', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['abdominaux'], secondary: ['fléchisseurs hanches'],
      videoUrl: 'https://www.youtube.com/watch?v=hdng3Nm1x_E',
      cues: ['Suspendu à une barre, bras tendus', 'Lever les jambes tendues jusqu\'à la parallèle (ou plus haut)', 'Rouler le bassin en haut du mouvement', 'Descente contrôlée, pas de balancier', 'Variante facile : genoux pliés'],
      mistakes: ['Balancier du corps', 'Ne lever que les genoux sans rouler le bassin', 'Mouvement rapide sans contrôle'] },

    { id: 'ab_wheel', name: 'Ab Wheel Rollout', category: 'core', subcategory: 'abs', equipment: 'ab_wheel',
      hyrox: ['all'], primary: ['abdominaux','core'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=uYBOBBv9GzY',
      cues: ['Genoux au sol pour commencer', 'Rouler en avant lentement en gardant le core SERRÉ', 'Ne PAS cambrer le dos', 'Revenir en contractant les abdos', 'Avancé : depuis debout'],
      mistakes: ['Dos qui cambre (dangereux)', 'Aller trop loin sans contrôle', 'Hanches qui tombent'] },

    { id: 'pallof_press', name: 'Pallof Press', category: 'core', subcategory: 'stability', equipment: 'cable',
      hyrox: ['all'], primary: ['core','obliques'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=AH_QZLm_0-s',
      cues: ['Cable à hauteur de poitrine, perpendiculaire au corps', 'Pousser les mains en avant (le câble tire sur le côté)', 'Résister à la rotation : c\'est le but', 'Tenir 2-3s bras tendus', 'Excellent pour la stabilité en course/portage'],
      mistakes: ['Tourner le torse', 'Ne pas assez résister', 'Charge trop légère'] },

    { id: 'russian_twist', name: 'Russian Twists', category: 'core', subcategory: 'rotation', equipment: 'bodyweight',
      hyrox: ['rowing','skierg'], primary: ['obliques'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=wkD8rjkodUI',
      cues: ['Assis, pieds décollés du sol (ou au sol pour faciliter)', 'Penché en arrière à ~45°', 'Tourner le torse de chaque côté avec un poids', 'Mouvement contrôlé, pas rapide'],
      mistakes: ['Ne bouger que les bras sans tourner le torse', 'Mouvement trop rapide', 'Pieds qui bougent'] },

    { id: 'dead_bug', name: 'Dead Bug', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['core'], secondary: ['stabilisateurs'],
      videoUrl: 'https://www.youtube.com/watch?v=jtsxFOMLAMo',
      cues: ['Sur le dos, bras vers le plafond, genoux à 90°', 'Abaisser un bras ET la jambe opposée simultanément', 'Le DOS RESTE PLAQUÉ au sol (pas de cambrure)', 'Mouvement lent et contrôlé', 'Excellent pour la rééducation et la stabilisation'],
      mistakes: ['Dos qui cambre', 'Mouvement trop rapide', 'Oublier de respirer'] },

    { id: 'side_plank', name: 'Side Plank', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['obliques','core'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=K2VljzCC16g',
      cues: ['Sur le coude, corps en ligne droite', 'Hanches hautes, ne pas s\'affaisser', 'Serrer les fessiers et les obliques', 'Tenir 30-45s par côté', 'Variante : lever la jambe du haut'],
      mistakes: ['Hanches qui tombent', 'Corps pas aligné', 'Respiration bloquée'] },

    { id: 'v_up', name: 'V-Ups', category: 'core', subcategory: 'abs', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['abdominaux'], secondary: ['fléchisseurs hanches'],
      videoUrl: 'https://www.youtube.com/watch?v=iP2fjvG0g3w',
      cues: ['Allongé sur le dos, bras tendus derrière la tête', 'Lever simultanément jambes et torse en forme de V', 'Toucher les pieds avec les mains', 'Contrôler la descente, pas se laisser tomber', 'Excellent transfert vers les sit-ups Hyrox'],
      mistakes: ['Mouvement balistique', 'Pieds qui plient', 'Tirer avec le cou'] },

    { id: 'hollow_hold', name: 'Hollow Body Hold', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['abdominaux','core'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=LlDNef_Ztsc',
      cues: ['Allongé, bas du dos PLAQUÉ au sol (pas d\'espace)', 'Lever jambes et épaules de quelques cm', 'Bras tendus derrière la tête (ou sur le torse pour faciliter)', 'Trembler = c\'est bon signe', 'Tenir 20-40s, fondation des abdos gym'],
      mistakes: ['Bas du dos qui décolle', 'Jambes trop hautes', 'Respiration bloquée'] },

    { id: 'dragon_flag', name: 'Dragon Flag', category: 'core', subcategory: 'abs', equipment: 'bench',
      hyrox: [], primary: ['abdominaux','core'], secondary: ['dos'],
      videoUrl: 'https://www.youtube.com/watch?v=pvz7k1ehu_Y',
      cues: ['Allongé sur banc, agripper derrière la tête', 'Lever tout le corps (épaules → pieds) en ligne droite', 'Descendre LENTEMENT en gardant la ligne', 'Ne pas plier les hanches', 'Avancé — progresser avec genoux pliés d\'abord'],
      mistakes: ['Plier les hanches', 'Descendre trop vite', 'Cambrer le dos'] },

    { id: 'bicycle_crunch', name: 'Bicycle Crunch', category: 'core', subcategory: 'rotation', equipment: 'bodyweight',
      hyrox: ['rowing'], primary: ['abdominaux','obliques'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=Iwyvozckjak',
      cues: ['Allongé, mains derrière la tête (ne pas tirer)', 'Coude vers genou opposé en alternance', 'Jambe opposée tendue parallèle au sol', 'Mouvement contrôlé, pas la vitesse', 'Bas du dos plaqué au sol'],
      mistakes: ['Tirer sur la nuque', 'Mouvement trop rapide', 'Jambes qui rebondissent'] },

    { id: 'flutter_kicks', name: 'Flutter Kicks', category: 'core', subcategory: 'abs', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['abdominaux','fléchisseurs hanches'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=eEbCJBb5KCw',
      cues: ['Allongé, mains sous les fessiers ou sur les côtés', 'Lever les pieds à ~20cm du sol', 'Alternance verticale rapide des jambes', 'Bas du dos plaqué', 'Tenir le temps prescrit (20-40s)'],
      mistakes: ['Bas du dos qui décolle', 'Jambes trop hautes (perte de tension)', 'Bloquer la respiration'] },

    { id: 'mountain_climber', name: 'Mountain Climbers', category: 'core', subcategory: 'dynamic', equipment: 'bodyweight',
      hyrox: ['burpees','all'], primary: ['core','abdominaux'], secondary: ['épaules','quadriceps'],
      videoUrl: 'https://www.youtube.com/watch?v=nmwgirgXLYM',
      cues: ['Position planche haute, mains sous épaules', 'Ramener les genoux vers la poitrine en alternance', 'Rythme rapide mais hanches stables', 'Hybride core + cardio', 'Excellent finisher'],
      mistakes: ['Hanches qui montent', 'Pieds qui touchent fort le sol', 'Épaules en avant des mains'] },

    { id: 'cable_woodchopper', name: 'Cable Woodchopper', category: 'core', subcategory: 'rotation', equipment: 'cable',
      hyrox: ['all'], primary: ['obliques','core'], secondary: ['épaules','dos'],
      videoUrl: 'https://www.youtube.com/watch?v=N6_8jpFjQUw',
      cues: ['Câble en haut, debout de côté', 'Tirer en diagonale du haut vers la hanche opposée', 'Rotation depuis le tronc, pas les bras', 'Pivoter sur le pied arrière', 'Hauteur basse = travailler dos haut → bas'],
      mistakes: ['Tirer avec les bras seulement', 'Pas de pivot des pieds', 'Charge trop lourde'] },

    { id: 'toes_to_bar', name: 'Toes to Bar', category: 'core', subcategory: 'abs', equipment: 'bodyweight',
      hyrox: ['all'], primary: ['abdominaux','dos','grip'], secondary: ['avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=6gOLF_tFLEU',
      cues: ['Suspendu à la barre, kip ou strict', 'Lever les jambes tendues jusqu\'à toucher la barre avec les pieds', 'Contracter dos haut + core simultanément', 'Mouvement complet, pas de demi-rep', 'Variante facile : knee-to-elbow'],
      mistakes: ['Trop de balancier', 'Genoux pliés (kipping non maîtrisé)', 'Grip qui lâche avant les abdos'] },

    // ─── EXPLOSIVE / HYROX-SPECIFIC ─────────────────────────
    { id: 'box_jump', name: 'Box Jumps', category: 'explosive', subcategory: 'plyo', equipment: 'box',
      hyrox: ['burpees','sled_push'], primary: ['quadriceps','fessiers'], secondary: ['mollets'],
      videoUrl: 'https://www.youtube.com/watch?v=NBY9-kTuHEk',
      cues: ['Box stable, commencer à 50-60cm', 'Demi-squat puis sauter en poussant avec les bras', 'Atterrir en douceur : genoux fléchis, pleine plante', 'Redescendre en marchant (pas en sautant au début)', 'Développe la puissance des jambes pour le sled'],
      mistakes: ['Atterrir pieds au bord', 'Genoux qui rentrent à l\'atterrissage', 'Box trop haute'] },

    { id: 'kb_swing', name: 'Kettlebell Swings', category: 'explosive', subcategory: 'hip', equipment: 'kettlebell',
      hyrox: ['sled_push','sled_pull'], primary: ['fessiers','ischio-jambiers'], secondary: ['core','épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=YSxHifyI6s8',
      cues: ['Pieds largeur épaules, KB entre les jambes', 'Hip hinge puissant : pousser les hanches EN AVANT', 'Bras droits, force vient des HANCHES pas des bras', 'KB monte à hauteur de poitrine/épaules', 'Serrer les fessiers fort en haut', 'Mouvement balistique n°1 pour Hyrox'],
      mistakes: ['Squatter au lieu de hinge', 'Tirer avec les bras/épaules', 'Dos arrondi', 'KB trop haute (au-dessus de la tête) pour le style hardstyle'] },

    { id: 'thruster', name: 'Thrusters', category: 'explosive', subcategory: 'full', equipment: 'barbell',
      hyrox: ['wall_balls'], primary: ['quadriceps','épaules'], secondary: ['fessiers','triceps','core'],
      videoUrl: 'https://www.youtube.com/watch?v=M3EbRjPsQbQ',
      cues: ['Front squat + press en un mouvement fluide', 'Descendre en squat profond', 'Utiliser l\'élan de la remontée pour pousser overhead', 'Core engagé tout le long', 'EXERCICE N°1 pour préparer les wall balls Hyrox', 'Excellent ratio travail/temps'],
      mistakes: ['Séparer le squat et le press', 'Pas assez profond en squat', 'Barre devant le visage en haut'] },

    { id: 'wall_ball', name: 'Wall Balls', category: 'explosive', subcategory: 'full', equipment: 'medball',
      hyrox: ['wall_balls'], primary: ['quadriceps','épaules'], secondary: ['fessiers','core'],
      videoUrl: 'https://www.youtube.com/watch?v=fpUD0mcFp_0',
      cues: ['Ball au niveau du menton', 'Squat profond puis lancer la ball contre le mur (3m cible)', 'Utiliser les jambes pour générer la force', 'Attraper la ball en descendant dans le prochain squat', 'EXERCICE IDENTIQUE À L\'ÉPREUVE HYROX', 'Ball 6kg (femmes) ou 9kg (hommes) en compétition'],
      mistakes: ['Ne pas squatter assez profond', 'Lancer avec les bras seulement', 'Ne pas viser la cible'] },

    { id: 'med_ball_slam', name: 'Medicine Ball Slams', category: 'explosive', subcategory: 'power', equipment: 'medball',
      hyrox: ['skierg','burpees'], primary: ['dos','core','épaules'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=j-mwMxsFCbk',
      cues: ['Lever la ball au-dessus de la tête', 'Slammer au sol avec tout le corps', 'Utiliser les abdos et les lats', 'Suivre la ball vers le bas (mini squat)', 'Simule le mouvement du SkiErg'],
      mistakes: ['Lancer avec les bras seulement', 'Ne pas utiliser le corps entier', 'Ball qui rebondit au visage'] },

    { id: 'farmers_carry', name: 'Farmers Carry', category: 'explosive', subcategory: 'carry', equipment: 'dumbbells',
      hyrox: ['farmers_carry'], primary: ['avant-bras','trapèzes','core'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=Fkzk_RqlYig',
      cues: ['DB/KB lourds dans chaque main', 'Épaules en arrière et en bas', 'Core SERRÉ, pas de balancement latéral', 'Pas courts et rapides', 'Regarder droit devant', 'ÉPREUVE IDENTIQUE HYROX : 200m avec 2x16/24kg', 'Travailler la grip en augmentant la distance'],
      mistakes: ['Épaules qui montent', 'Pencher d\'un côté', 'Pas trop longs', 'Grip qui lâche (travailler l\'endurance)'] },

    { id: 'sled_push_light', name: 'Sled Push (léger)', category: 'explosive', subcategory: 'push', equipment: 'sled',
      hyrox: ['sled_push'], primary: ['quadriceps','fessiers','mollets'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=aVB9slCpLME',
      cues: ['Mains hautes sur les poignées', 'Corps incliné à ~45°', 'Pas courts et puissants', 'Pousser avec les jambes, pas le dos', 'ÉPREUVE HYROX : 4x50m avec sled chargé', 'Commencer léger, augmenter progressivement'],
      mistakes: ['Dos arrondi', 'Pas trop longs', 'Regarder en bas (garder un angle de vision)'] },

    { id: 'sled_pull_light', name: 'Sled Pull (léger)', category: 'explosive', subcategory: 'pull', equipment: 'sled',
      hyrox: ['sled_pull'], primary: ['dos','biceps','ischio-jambiers'], secondary: ['core','avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=ZajDo1V7FRo',
      cues: ['Face au sled, tirer la corde main sur main', 'Position basse, assis en arrière', 'Tirer avec le dos et les bras alternativement', 'Garder la tension dans la corde', 'ÉPREUVE HYROX : tirer le sled sur 12.5m'],
      mistakes: ['Se pencher trop en avant', 'Tirer seulement avec les bras', 'Ne pas ancrer les pieds'] },

    { id: 'burpee', name: 'Burpees', category: 'explosive', subcategory: 'full', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['tout le corps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=dZgVxmf6jkA',
      cues: ['Descendre : mains au sol, sauter pieds en arrière', 'Poitrine au sol (push-up complet)', 'Push-up, sauter pieds vers les mains', 'Sauter en avant (broad jump en Hyrox)', 'ÉPREUVE HYROX : 80m de burpee broad jumps', 'Rythme régulier > vitesse max'],
      mistakes: ['Ne pas toucher la poitrine au sol', 'Sauter trop haut (gaspillage d\'énergie)', 'Rythme irrégulier'] },

    { id: 'clean_and_press', name: 'Clean and Press', category: 'explosive', subcategory: 'full', equipment: 'barbell',
      hyrox: ['wall_balls','sled_push'], primary: ['tout le corps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=_nCPbfdxNgM',
      cues: ['Combiner un clean (sol → épaules) + press', 'Traction explosive depuis le sol', 'Réception sur les épaules en position front squat', 'Pousser au-dessus de la tête', 'Mouvement complet qui développe la puissance globale'],
      mistakes: ['Tirer avec le dos', 'Réception brutale', 'Presser sans utiliser les jambes'] },

    { id: 'battle_ropes', name: 'Battle Ropes', category: 'explosive', subcategory: 'conditioning', equipment: 'ropes',
      hyrox: ['skierg','rowing'], primary: ['épaules','core','bras'], secondary: ['cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=CsZknC0Q3aA',
      cues: ['Position semi-squat, core engagé', 'Alterner les bras rapidement', 'Créer des vagues régulières', 'Variantes : slams (2 bras), latéraux, cercles', 'Excellent pour l\'endurance musculaire des épaules'],
      mistakes: ['Se tenir trop droit', 'Mouvement seulement des bras (impliquer le corps)', 'Rythme irrégulier'] },

    // ─── GRIP & ACCESSORY ───────────────────────────────────
    { id: 'wrist_curl', name: 'Wrist Curls', category: 'upper_pull', subcategory: 'arms', equipment: 'barbell',
      hyrox: ['farmers_carry','sled_pull'], primary: ['avant-bras'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=FW5vMpIHi4c',
      cues: ['Avant-bras posés sur les cuisses', 'Fléchir les poignets vers le haut', 'Mouvement lent et contrôlé', 'Important pour l\'endurance de grip (Farmers Carry Hyrox)'],
      mistakes: ['Charge trop lourde', 'Mouvement rapide'] },

    { id: 'single_leg_rdl', name: 'Single-Leg RDL', category: 'lower', subcategory: 'hip', equipment: 'dumbbells',
      hyrox: ['lunges','sled_pull','course'], primary: ['ischio-jambiers','fessiers','stabilisateurs'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=Ej3VhB_dZHI',
      cues: ['Debout sur une jambe, basculer le torse en avant', 'Jambe arrière monte naturellement pour contrebalancer', 'Hanche, genou et cheville alignés (pas de rotation)', 'Étirement ischio max en bas, squeeze fessier en haut', 'Essentiel pour asymétries post-blessure Achille'],
      mistakes: ['Hanche qui s\'ouvre', 'Genou qui plie trop', 'Dos arrondi'] },

    { id: 'tibialis_raise', name: 'Tibialis Raises', category: 'lower', subcategory: 'calves', equipment: 'bodyweight',
      hyrox: ['course','sled_push'], primary: ['tibial antérieur'], secondary: ['stabilisateurs cheville'],
      videoUrl: 'https://www.youtube.com/watch?v=gNS_QjGAs_k',
      cues: ['Dos contre un mur, pieds à 30cm du mur', 'Lever les orteils vers les tibias', 'Pause 2s en haut', 'ESSENTIEL prévention Achille / shin splints', '3×20 quotidien en prehab'],
      mistakes: ['Mouvement trop rapide', 'Amplitude incomplète'] },

    { id: 'copenhagen_plank', name: 'Copenhagen Plank', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: ['course','lunges','all'], primary: ['adducteurs','obliques'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=V8bT6phG4gA',
      cues: ['Sur le coude, jambe du haut sur un banc', 'Lever les hanches, corps en ligne droite', 'Engager les adducteurs pour maintenir', 'Prévention blessure adducteurs (souvent négligé)', '3×20-30s par côté'],
      mistakes: ['Hanches qui tombent', 'Rotation du torse'] },

    { id: 'heavy_kb_row', name: 'Heavy KB Row', category: 'upper_pull', subcategory: 'back', equipment: 'kettlebell',
      hyrox: ['sled_pull','rowing'], primary: ['dos','biceps','grip'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=roCP6wCXPqo',
      cues: ['Un genou et une main sur banc, KB dans l\'autre main', 'Tirer le KB vers la hanche', 'Analog direct du sled pull (grip + tirage)', 'Charges lourdes OK (24-32kg KB)', 'Serrer les omoplates en haut'],
      mistakes: ['Rotation du torse', 'Tirer vers l\'épaule au lieu de la hanche'] },

    { id: 'dead_hang', name: 'Dead Hang', category: 'upper_pull', subcategory: 'grip', equipment: 'bodyweight',
      hyrox: ['farmers_carry','sled_pull'], primary: ['avant-bras','épaules'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=dR6EbYAnJac',
      cues: ['Suspendu à la barre, bras tendus', 'Épaules tirées vers le bas (pas relâchées)', 'Tenir le plus longtemps possible', 'Développe l\'endurance de grip pour les épreuves Hyrox', 'Objectif : 60s+ pour être prêt'],
      mistakes: ['Épaules relâchées (risque blessure)', 'Grip trop large'] },

    // ─── FUNCTIONAL / HYROX RACE SIMULATION ─────────────────
    { id: 'sandbag_squat', name: 'Sandbag Squat', category: 'functional', subcategory: 'sandbag', equipment: 'sandbag',
      hyrox: ['lunges','wall_balls','sled_push'], primary: ['quadriceps','fessiers','core'], secondary: ['épaules','dos'],
      videoUrl: 'https://www.youtube.com/watch?v=VfBrGLsEYQo',
      cues: ['Sandbag en position bear hug (contre la poitrine)', 'Squat profond, coudes hauts', 'Core ultra engagé pour ne pas se pencher', 'Simule la charge front-loaded des lunges Hyrox', 'Commencer léger, augmenter progressivement'],
      mistakes: ['Laisser le sandbag glisser', 'Dos qui arrondit', 'Pas assez profond'] },

    { id: 'sandbag_lunge', name: 'Sandbag Lunges', category: 'functional', subcategory: 'sandbag', equipment: 'sandbag',
      hyrox: ['lunges'], primary: ['quadriceps','fessiers','core'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=nMDAxBqR9kw',
      cues: ['Sandbag sur l\'épaule ou en bear hug', 'IDENTIQUE À L\'ÉPREUVE HYROX (100m)', 'Grand pas, genou arrière frôle le sol', 'Alterner les côtés de portage', 'Entraîner à poids > compétition (25-30kg si Open 20kg)'],
      mistakes: ['Pas trop courts', 'Torse penché', 'Ne pas alterner le côté de portage'] },

    { id: 'sandbag_carry', name: 'Sandbag Carry', category: 'functional', subcategory: 'sandbag', equipment: 'sandbag',
      hyrox: ['lunges','farmers_carry'], primary: ['core','épaules','trapèzes'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=dkOMUJLqiqs',
      cues: ['Bear hug : serrer le sandbag contre le torse', 'Pas courts et rapides', 'Core serré, ne pas se pencher en arrière', 'Varier les positions : épaule, bear hug, zercher'],
      mistakes: ['Laisser le sandbag glisser', 'Se pencher en arrière', 'Pas trop longs'] },

    { id: 'sandbag_over_shoulder', name: 'Sandbag Over Shoulder', category: 'functional', subcategory: 'sandbag', equipment: 'sandbag',
      hyrox: ['sled_pull','burpees'], primary: ['dos','fessiers','épaules'], secondary: ['core','ischio-jambiers'],
      videoUrl: 'https://www.youtube.com/watch?v=VH_GsBlQKek',
      cues: ['Sandbag au sol, position deadlift', 'Tirer vers le haut avec les hanches', 'Faire passer par-dessus l\'épaule', 'Alterner les côtés', 'Mouvement explosif de hip extension'],
      mistakes: ['Tirer avec le dos arrondi', 'Pas assez d\'extension de hanches', 'Toujours le même côté'] },

    { id: 'sandbag_clean', name: 'Sandbag Clean', category: 'functional', subcategory: 'sandbag', equipment: 'sandbag',
      hyrox: ['sled_pull','wall_balls'], primary: ['tout le corps'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=0cSPMJfn9fA',
      cues: ['Sol → épaules en un mouvement', 'Extension de hanches explosive', 'Attraper en position front squat', 'Enchaîner avec un squat ou un press pour du travail combo'],
      mistakes: ['Tirer avec les bras', 'Pas d\'extension de hanches'] },

    { id: 'bear_crawl', name: 'Bear Crawl', category: 'functional', subcategory: 'locomotion', equipment: 'bodyweight',
      hyrox: ['burpees','all'], primary: ['core','épaules','quadriceps'], secondary: ['triceps','fléchisseurs hanches'],
      videoUrl: 'https://www.youtube.com/watch?v=pxMRKqGfCik',
      cues: ['4 pattes : mains sous les épaules, genoux à 2cm du sol', 'Avancer main droite + pied gauche simultanément', 'Garder le dos PLAT, hanches basses', 'Pas courts et contrôlés', 'Variantes : latéral, arrière, avec poids'],
      mistakes: ['Hanches trop hautes (ours debout)', 'Balancement latéral', 'Pas trop grands'] },

    { id: 'bear_crawl_weighted', name: 'Bear Crawl Lesté', category: 'functional', subcategory: 'locomotion', equipment: 'vest',
      hyrox: ['burpees','sled_push'], primary: ['core','épaules','quadriceps'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=pxMRKqGfCik',
      cues: ['Même technique que bear crawl + gilet lesté ou sandbag sur le dos', 'Augmente drastiquement le travail de core et d\'épaules', 'Commencer avec 5-10kg', '20-30m par série'],
      mistakes: ['Charge trop lourde au début', 'Technique qui se dégrade'] },

    { id: 'box_step_over', name: 'Box Step-Overs', category: 'functional', subcategory: 'box', equipment: 'box',
      hyrox: ['lunges','sled_push','burpees'], primary: ['quadriceps','fessiers'], secondary: ['core','cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=o0T4LHKZ4p0',
      cues: ['Monter sur la box, passer de l\'autre côté, redescendre', 'Mouvement continu sans pause en haut', 'Hauteur 50-60cm', 'Excellent pour l\'endurance des jambes sous fatigue', 'Ajouter des DB pour plus d\'intensité'],
      mistakes: ['S\'arrêter en haut', 'Ne pas contrôler la descente', 'Box trop haute'] },

    { id: 'box_jump_over', name: 'Box Jump-Overs', category: 'functional', subcategory: 'box', equipment: 'box',
      hyrox: ['burpees','sled_push'], primary: ['quadriceps','fessiers','mollets'], secondary: ['core','cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=bVFwelBRbGE',
      cues: ['Sauter sur la box, passer de l\'autre côté', 'Atterrir en douceur de l\'autre côté', 'Rythme soutenu sans pause', 'Simule les broad jumps des burpees Hyrox', 'Travailler en séries de 10-20'],
      mistakes: ['Mauvaise réception', 'Rythme irrégulier'] },

    { id: 'broad_jump', name: 'Broad Jumps', category: 'functional', subcategory: 'plyo', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['quadriceps','fessiers','mollets'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=96zJo3nlmHI',
      cues: ['MOUVEMENT IDENTIQUE AUX BURPEE BROAD JUMPS HYROX', 'Demi-squat, balancer les bras, sauter le plus loin possible', 'Atterrir en douceur, genoux fléchis', 'Enchaîner immédiatement', 'Objectif : maximiser la distance par saut'],
      mistakes: ['Atterrir jambes tendues', 'Ne pas utiliser les bras', 'Sauter en hauteur au lieu de longueur'] },

    { id: 'burpee_broad_jump', name: 'Burpee Broad Jumps', category: 'functional', subcategory: 'full', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['tout le corps'], secondary: ['cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=dZgVxmf6jkA',
      cues: ['ÉPREUVE IDENTIQUE HYROX : 80m', 'Burpee complet (poitrine au sol) + broad jump', 'Rythme régulier > vitesse max', 'Objectif : max distance par jump pour moins de jumps total', 'Pratiquer en état de fatigue (après course)'],
      mistakes: ['Sauter trop haut au lieu de loin', 'Rythme irrégulier', 'Ne pas toucher la poitrine au sol'] },

    { id: 'devil_press', name: 'Devil Press', category: 'functional', subcategory: 'full', equipment: 'dumbbells',
      hyrox: ['burpees','wall_balls','skierg'], primary: ['tout le corps'], secondary: ['cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=roMRnpNMZbQ',
      cues: ['Burpee avec DB + snatch DB overhead en remontant', 'Combo ultime : burpee + puissance + overhead', 'Excellent pour endurance totale sous fatigue', 'Charges légères-modérées (10-15kg par DB)', 'Rythme constant'],
      mistakes: ['Charge trop lourde', 'Mauvaise technique de snatch', 'Ne pas toucher la poitrine au sol'] },

    { id: 'man_maker', name: 'Man Makers', category: 'functional', subcategory: 'full', equipment: 'dumbbells',
      hyrox: ['burpees','wall_balls','sled_push'], primary: ['tout le corps'], secondary: ['cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=hkelFkFpRvE',
      cues: ['Burpee + row + clean + press — le combo ultime', 'Push-up → Row gauche → Row droite → Clean → Press', 'Charges légères (8-12kg par DB)', 'Travaille TOUT : push, pull, squat, overhead, core', 'Endurance musculaire totale'],
      mistakes: ['Charge trop lourde', 'Perdre la technique quand fatigué', 'Oublier le row'] },

    { id: 'assault_bike', name: 'Assault Bike', category: 'functional', subcategory: 'conditioning', equipment: 'bike',
      hyrox: ['all','course'], primary: ['quadriceps','cardio'], secondary: ['épaules','core'],
      videoUrl: 'https://www.youtube.com/watch?v=nMjE1MRf0nk',
      cues: ['Pousser bras ET jambes simultanément', 'Excellent pour le conditioning sans impact', 'Intervals : 30s max / 30s repos × 8-10', 'Simule l\'effort cardio intense entre les stations', 'Alternative au running pour retour de blessure'],
      mistakes: ['Seulement les jambes (utiliser les bras)', 'Rythme irrégulier'] },

    { id: 'wall_sit', name: 'Wall Sit', category: 'functional', subcategory: 'isometric', equipment: 'bodyweight',
      hyrox: ['sled_push','wall_balls'], primary: ['quadriceps','fessiers'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=y-wV4Lz6jBU',
      cues: ['Dos contre le mur, cuisses parallèles au sol', 'Genoux à 90°', 'Objectif : 60-90s', 'Simule la brûlure des quads du sled push', 'Variante : avec sandbag sur les cuisses'],
      mistakes: ['Cuisses pas assez basses', 'S\'appuyer sur les mains'] },

    { id: 'wall_walk', name: 'Wall Walks', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['burpees','all'], primary: ['épaules','core','triceps'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=Oy5BkNI0GBo',
      cues: ['Position push-up face au mur', 'Marcher les pieds sur le mur en montant les mains vers le mur', 'Arriver en handstand face au mur', 'Redescendre contrôlé', 'Force épaules + core intense'],
      mistakes: ['Aller trop vite', 'Core relâché (dos qui cambre)', 'Mains trop loin du mur'] },

    { id: 'mountain_climber', name: 'Mountain Climbers', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['burpees','all'], primary: ['core','fléchisseurs hanches','cardio'], secondary: ['épaules','quadriceps'],
      videoUrl: 'https://www.youtube.com/watch?v=nmwgirgXLYM',
      cues: ['Position planche, alterner genou vers poitrine rapidement', 'Garder les hanches basses', 'Rythme rapide pour le cardio, lent pour le core', 'Excellent échauffement ou finisher'],
      mistakes: ['Hanches trop hautes', 'Rythme irrégulier'] },

    { id: 'jump_lunge', name: 'Jump Lunges', category: 'functional', subcategory: 'plyo', equipment: 'bodyweight',
      hyrox: ['lunges','burpees'], primary: ['quadriceps','fessiers','mollets'], secondary: ['core','cardio'],
      videoUrl: 'https://www.youtube.com/watch?v=y7Iug7eAAsA',
      cues: ['Lunge classique puis sauter et alterner les jambes en l\'air', 'Atterrir en douceur dans la lunge opposée', 'Puissance + endurance des jambes', 'Directement applicable aux lunges et burpees Hyrox'],
      mistakes: ['Genou qui touche le sol trop fort', 'Mauvais équilibre', 'Pas assez de hauteur'] },

    { id: 'pistol_squat', name: 'Pistol Squat', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['lunges','sled_push'], primary: ['quadriceps','fessiers','stabilisateurs'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=vq5-vdgJc0I',
      cues: ['Squat complet sur une jambe, l\'autre tendue devant', 'Descendre contrôlé, remonter sans élan', 'Force et stabilité unilatérale ultime', 'Progresser : assisté (TRX) → libre → lesté'],
      mistakes: ['Genou qui rentre', 'Talon qui décolle', 'Perte d\'équilibre'] },

    { id: 'sled_push_heavy', name: 'Sled Push Lourd', category: 'functional', subcategory: 'sled', equipment: 'sled',
      hyrox: ['sled_push'], primary: ['quadriceps','fessiers','mollets'], secondary: ['core','épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=aVB9slCpLME',
      cues: ['Charge > poids compétition (170-200kg)', 'Mains hautes, corps à 45°', 'Pas courts et explosifs', 'Travailler en distance : 4×15m ou 2×25m', 'LA séance spécifique sled push'],
      mistakes: ['Dos arrondi', 'Pas trop longs', 'Charge insuffisante (entraîner plus lourd que compétition)'] },

    { id: 'sled_pull_heavy', name: 'Sled Pull Lourd', category: 'functional', subcategory: 'sled', equipment: 'sled',
      hyrox: ['sled_pull'], primary: ['dos','biceps','ischio-jambiers','grip'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=ZajDo1V7FRo',
      cues: ['Face au sled, position assise basse', 'Tirer la corde main sur main', 'Ancrer les pieds, utiliser TOUT le corps', 'Charge > compétition', 'ÉPREUVE IDENTIQUE HYROX'],
      mistakes: ['Tirer seulement avec les bras', 'Position trop haute', 'Grip qui lâche'] },

    { id: 'rope_climb', name: 'Rope Climb', category: 'functional', subcategory: 'bodyweight', equipment: 'rope',
      hyrox: ['sled_pull','farmers_carry'], primary: ['dos','biceps','grip','core'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=Ymjsa_-gPR0',
      cues: ['Technique pieds : enrouler la corde autour du pied', 'Tirer avec les bras + pousser avec les pieds', 'Force de grip ultime', 'Alternative : rope pulls au sol si pas de corde verticale'],
      mistakes: ['Ne pas utiliser les pieds', 'Descendre trop vite (brûlure)', 'Grip insuffisant'] },

    { id: 'air_squat', name: 'Air Squats', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['wall_balls','sled_push'], primary: ['quadriceps','fessiers'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=C_VtOYc6j5c',
      cues: ['Squat poids du corps, descente profonde', 'Idéal en haute reps pour endurance (50-100)', 'Échauffement parfait avant wall balls', 'Tempo rapide pour le cardio'],
      mistakes: ['Pas assez profond', 'Genoux qui rentrent'] },

    { id: 'hand_release_pushup', name: 'Hand Release Push-ups', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['pectoraux','triceps','épaules'], secondary: ['core'],
      videoUrl: 'https://www.youtube.com/watch?v=yL1rnfPZ_RI',
      cues: ['Push-up complet, poitrine au sol', 'Lever les mains du sol en bas (hand release)', 'Reposer les mains, pousser pour remonter', 'IDENTIQUE au mouvement du burpee Hyrox', 'Travailler en volume : 3×20-30'],
      mistakes: ['Ne pas lever complètement les mains', 'Hanches qui restent au sol', 'Mouvement partiel'] },

    { id: 'sprawl', name: 'Sprawls', category: 'functional', subcategory: 'bodyweight', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['tout le corps','cardio'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=PmKDNJBntDw',
      cues: ['Comme un burpee SANS le push-up ni le saut', 'Mains au sol → pieds en arrière → revenir debout', 'Plus rapide que le burpee complet', 'Excellent pour le conditioning et la vitesse de transition'],
      mistakes: ['Ajouter un push-up (c\'est pas un burpee)', 'Mouvement trop lent'] },

    { id: 'turkish_getup', name: 'Turkish Get-Up', category: 'functional', subcategory: 'full', equipment: 'kettlebell',
      hyrox: ['all'], primary: ['épaules','core','stabilisateurs'], secondary: ['tout le corps'],
      videoUrl: 'https://www.youtube.com/watch?v=0bWRPC49-KI',
      cues: ['KB bras tendu, passer de couché à debout', 'Mouvement lent et contrôlé', 'Stabilité d\'épaule + core + mobilité de hanche', 'Exercice de prévention blessure par excellence', '3-5 reps par côté'],
      mistakes: ['Aller trop vite', 'Perdre le KB des yeux', 'Sauter des étapes'] },

    { id: 'suitcase_carry', name: 'Suitcase Carry', category: 'functional', subcategory: 'carry', equipment: 'kettlebell',
      hyrox: ['farmers_carry','all'], primary: ['obliques','core','grip'], secondary: ['trapèzes'],
      videoUrl: 'https://www.youtube.com/watch?v=31ryaJCPmyQ',
      cues: ['Un seul KB/DB dans une main', 'Résister à l\'inclinaison latérale', 'Core anti-latéral : obliques à fond', 'Alterner les côtés', '30-40m par côté'],
      mistakes: ['Se pencher du côté du poids', 'Épaule qui monte'] },

    { id: 'overhead_carry', name: 'Overhead Carry', category: 'functional', subcategory: 'carry', equipment: 'kettlebell',
      hyrox: ['wall_balls','farmers_carry'], primary: ['épaules','core','stabilisateurs'], secondary: ['trapèzes'],
      videoUrl: 'https://www.youtube.com/watch?v=p5TABsQ4KIo',
      cues: ['KB/DB bras tendu au-dessus de la tête', 'Biceps à côté de l\'oreille', 'Core serré, côtes basses', 'Stabilité d\'épaule sous charge', '30-40s par bras'],
      mistakes: ['Coude plié', 'Côtes qui s\'ouvrent (dos cambré)', 'Mauvais alignement'] },

    // ─── RECOVERY / GESTION CHRONIQUE (charges légères, tempo lent, épaule/dos safe) ───
    { id: 'push_up', name: 'Pompes', category: 'upper_push', subcategory: 'chest', equipment: 'bodyweight',
      hyrox: ['burpees'], primary: ['pectoraux','triceps'], secondary: ['épaules','core'],
      videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
      cues: ['Mains largeur épaules, corps gainé en planche', 'Descendre poitrine près du sol, coudes ~45°', 'Tempo lent 3-0-1-0 en gestion chronique', 'Amplitude complète pain-free', 'Régresser sur les genoux si douleur épaule'],
      mistakes: ['Coudes qui partent à 90° (stress épaule)', 'Hanches qui s\'affaissent', 'Amplitude partielle'] },

    { id: 'ring_push_up', name: 'Pompes aux anneaux', category: 'upper_push', subcategory: 'chest', equipment: 'rings',
      hyrox: [], primary: ['pectoraux','triceps'], secondary: ['épaules','core','stabilisateurs'],
      videoUrl: 'https://www.youtube.com/watch?v=8mgOhElkAF8',
      cues: ['Anneaux à ~20-30 cm du sol', 'Instabilité → +30% activation pec vs pompe standard', 'Tempo lent, coudes serrés', 'Tourner légèrement les anneaux vers l\'extérieur en bas', 'Idéal pec sans compression articulaire'],
      mistakes: ['Anneaux qui partent dans tous les sens (trop tôt)', 'Épaules qui montent aux oreilles', 'Amplitude partielle'] },

    { id: 'deficit_push_up', name: 'Pompes déficit (poignées)', category: 'upper_push', subcategory: 'chest', equipment: 'bodyweight',
      hyrox: [], primary: ['pectoraux','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=4t9CBW-Vg9w',
      cues: ['Mains sur poignées / plots pour gagner en amplitude', 'Descendre la poitrine SOUS le niveau des mains', 'Reproduit le stimulus des dips SANS compression gléno-humérale', 'Tempo 3-0-1-0', 'Stop si tiraillement épaule antérieure'],
      mistakes: ['Descendre trop bas si épaule sensible', 'Coudes trop écartés', 'Rebond en bas'] },

    { id: 'archer_push_up', name: 'Pompes archer', category: 'upper_push', subcategory: 'chest', equipment: 'bodyweight',
      hyrox: [], primary: ['pectoraux','triceps'], secondary: ['épaules','core'],
      videoUrl: 'https://www.youtube.com/watch?v=hfB_Qun6Zzk',
      cues: ['Mains très écartées', 'Descendre vers un bras, l\'autre reste tendu', '70-80% du poids sur le bras qui travaille', 'Progression unilatérale safe avant la pompe à un bras', 'Alterner les côtés'],
      mistakes: ['Bras tendu qui plie (devient une pompe large)', 'Hanches qui tournent', 'Perte de gainage'] },

    { id: 'machine_chest_press', name: 'Développé poitrine machine', category: 'upper_push', subcategory: 'chest', equipment: 'machine',
      hyrox: [], primary: ['pectoraux','triceps'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=xUm0BiZCWlQ',
      cues: ['Alternative safe au développé couché barre (trajectoire guidée)', 'Régler le siège : poignées au niveau du milieu de la poitrine', 'Tempo lent 3-0-1-0, RIR 2', 'Ne pas verrouiller violemment les coudes', 'Charge légère à modérée, jamais RPE > 7'],
      mistakes: ['Siège trop bas/haut (stress épaule)', 'À-coups', 'Charge trop lourde par ego'] },

    { id: 'cable_crossover_low', name: 'Cable Crossover bas → haut', category: 'upper_push', subcategory: 'chest', equipment: 'cable',
      hyrox: [], primary: ['pectoraux'], secondary: ['épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=taI4XduLpTk',
      cues: ['Poulies en position BASSE, mouvement vers le HAUT', 'Cible les fibres basses du pec sans compression axiale', 'Léger, 12-15 reps, contraction 1s en haut', 'Position étirée en bas (léger avantage hypertrophie)', 'Coudes légèrement fléchis fixes'],
      mistakes: ['Trop lourd → épaules prennent le relais', 'Amplitude écrasée', 'Torse qui s\'effondre'] },

    { id: 'pec_deck', name: 'Pec Deck (machine)', category: 'upper_push', subcategory: 'chest', equipment: 'machine',
      hyrox: [], primary: ['pectoraux'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=Z57CtFmRMxA',
      cues: ['Isolation pec sur trajectoire guidée', 'Dos plaqué, coudes à hauteur des épaules', 'Reps 12-20 en TUT lent (finisher métabolique)', 'Contraction 1s au centre', 'Idéal fin de séance, charge légère'],
      mistakes: ['Épaules qui s\'enroulent en avant', 'À-coups', 'Amplitude excessive derrière le plan du corps'] },

    { id: 'machine_shoulder_press', name: 'Développé épaules machine', category: 'upper_push', subcategory: 'shoulder', equipment: 'machine',
      hyrox: [], primary: ['épaules'], secondary: ['triceps'],
      videoUrl: 'https://www.youtube.com/watch?v=Wqq43dKW1TU',
      cues: ['Alternative safe à l\'OHP barre (trajectoire guidée)', 'Poignées au niveau des épaules au départ', 'Ne pas verrouiller/claquer en haut', 'Tempo lent, RIR 2, charge légère', 'Stop si accrochage sous-acromial'],
      mistakes: ['Cambrer le dos', 'Charge trop lourde', 'Amplitude au-delà du confort épaule'] },

    { id: 'inverted_row', name: 'Rowing inversé (Inverted Row)', category: 'upper_pull', subcategory: 'back', equipment: 'bodyweight',
      hyrox: ['sled_pull'], primary: ['dos','trapèzes'], secondary: ['biceps','core'],
      videoUrl: 'https://www.youtube.com/watch?v=hXTc1mDnZCw',
      cues: ['Le rowing le plus safe pour les lombaires (McGill)', 'Barre à hauteur de hanches/poitrine', 'Corps gainé, tirer la poitrine vers la barre', 'Régler la difficulté par la hauteur des pieds (au sol → surélevés)', 'Tempo 3-1-1-1, omoplates serrées en haut'],
      mistakes: ['Hanches qui pendent', 'Amplitude partielle', 'Tirer avec les bras sans les omoplates'] },

    { id: 'assisted_pull_up', name: 'Traction assistée (élastique)', category: 'upper_pull', subcategory: 'back', equipment: 'bodyweight',
      hyrox: [], primary: ['dos','biceps'], secondary: ['avant-bras'],
      videoUrl: 'https://www.youtube.com/watch?v=lktGjO2FT9g',
      cues: ['Élastique sous les genoux/pieds pour alléger', 'Descente lente et contrôlée (excentrique)', 'Menton au-dessus de la barre sans à-coup', 'Réduire l\'assistance au fil des semaines', 'Épaules basses au départ, pas de balancier'],
      mistakes: ['Balancier / kipping', 'Amplitude partielle', 'Épaules qui montent'] },

    { id: 'band_pull_apart', name: 'Band Pull-Apart', category: 'upper_pull', subcategory: 'back', equipment: 'band',
      hyrox: [], primary: ['trapèzes','deltoïdes postérieurs'], secondary: ['rotateurs'],
      videoUrl: 'https://www.youtube.com/watch?v=IaHb-Rcg1oM',
      cues: ['Prehab santé épaule — bras tendus devant', 'Écarter l\'élastique en serrant les omoplates', 'Contrôle sur le retour', '3×15-20, quotidien ou en warmup', 'Complément indispensable aux face pulls'],
      mistakes: ['Hausser les épaules', 'Cambrer le dos', 'Retour non contrôlé'] },

    { id: 'superman_hold', name: 'Superman Hold', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: [], primary: ['érecteurs du rachis','fessiers'], secondary: ['dos'],
      videoUrl: 'https://www.youtube.com/watch?v=z6PJMT2y8GQ',
      cues: ['Allongé sur le ventre, bras et jambes décollés', 'Renfort lombaire au poids du corps (zéro charge)', 'Maintenir 20-40s, respiration continue', 'Serrer fessiers, allonger la nuque', 'Sans hyperextension forcée'],
      mistakes: ['Casser la nuque en arrière', 'Hyperextension douloureuse', 'Apnée'] },

    { id: 'bird_dog', name: 'Bird-Dog', category: 'core', subcategory: 'stability', equipment: 'bodyweight',
      hyrox: [], primary: ['core','érecteurs du rachis'], secondary: ['fessiers','épaules'],
      videoUrl: 'https://www.youtube.com/watch?v=wiFNA3sqjCA',
      cues: ['À quatre pattes, dos neutre', 'Tendre bras opposé + jambe opposée', 'Anti-rotation : bassin stable (ne pas basculer)', 'Pause 2s, contrôle', 'Excellent réapprentissage du gainage anti-rotation'],
      mistakes: ['Bassin qui tourne', 'Dos qui creuse', 'Mouvement trop rapide'] },

    { id: 'rower_z2', name: 'Rameur Zone 2', category: 'conditioning', subcategory: 'cardio', equipment: 'rower',
      hyrox: ['row'], primary: ['cardio','dos','jambes'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=H0r_ZPXJLtg',
      cues: ['Allure conversationnelle (Zone 2 = tu peux parler)', 'FC ~60-70% max', 'Séquence jambes → tronc → bras', 'Construit la base aérobie sans écraser la récup', 'Durée en minutes, pas en reps'],
      mistakes: ['Partir trop fort (sort de la Z2)', 'Tirer avec les bras d\'abord', 'Dos arrondi'] },

    { id: 'ski_erg_z2', name: 'Ski Erg Zone 2', category: 'conditioning', subcategory: 'cardio', equipment: 'skierg',
      hyrox: ['ski_erg'], primary: ['cardio','dos','core'], secondary: ['triceps'],
      videoUrl: 'https://www.youtube.com/watch?v=vXbb6Kcv6Bk',
      cues: ['Allure Zone 2 conversationnelle', 'Engager le tronc, hanches qui poussent', 'Rythme régulier, respiration nasale si possible', 'Durée en minutes', 'Doux pour les articulations'],
      mistakes: ['Tout tirer avec les bras', 'Allure trop haute', 'Dos rond'] },

    { id: 'course_z2', name: 'Course / Marche rapide Zone 2', category: 'conditioning', subcategory: 'cardio', equipment: 'none',
      hyrox: ['course'], primary: ['cardio','jambes'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=brFHyOtTwH4',
      cues: ['Allure Zone 2 : tu peux tenir une conversation', 'FC ~60-70% max', 'Foulée souple, cadence ~170-180', 'Marche rapide OK si la course tire', 'Durée en minutes'],
      mistakes: ['Partir en Zone 3-4 (trop rapide)', 'Sur-foulée', 'Négliger l\'échauffement'] },

    { id: 'natation', name: 'Natation (crawl / dos crawlé)', category: 'conditioning', subcategory: 'cardio', equipment: 'pool',
      hyrox: [], primary: ['cardio','dos','épaules'], secondary: ['pectoraux'],
      videoUrl: 'https://www.youtube.com/watch?v=5HLW2AI1Ink',
      cues: ['Reps = distance (m) par répétition · le contenu exact est dans la note de la série', 'JAMBES : ~10 % de la propulsion, et elles flottent seules en combinaison — leur rôle est de te garder horizontal. Battement depuis la HANCHE (pas le genou), jambes quasi tendues, chevilles relâchées, petite amplitude. Si elles coulent : regarde le FOND (pas devant) et expire, le reste suit', 'Crawl : tête dans l\'axe (regard fond), expiration CONTINUE sous l\'eau, respiration 2 temps en alternant le côté à chaque longueur, coude haut, doigts relâchés', 'Dos crawlé = récup + ouverture pec : rotation externe d\'épaule, zéro compression', 'Si l\'épaule tire en crawl → bascule dos crawlé, règle J+1 comme en muscu', 'JAMAIS de papillon (opposé de ce que ton épaule/haut du dos demandent)'],
      mistakes: ['Bloquer la respiration puis souffler-inspirer en un temps (= essoufflement)', 'Lever la tête pour respirer (les hanches coulent)', '⚠ ENTRÉE DE MAIN qui croise l\'axe du corps, pouce en premier = cause n°1 de conflit sous-acromial → entrée DEVANT l\'épaule, main à plat', '⚠ Douleur pendant le retour aérien ou à l\'entrée de main → STOP, bascule dos crawlé', 'Chercher le « coude haut » sous l\'eau tant que la position n\'est pas stable', '⚠ Nager le même jour qu\'une séance pectoraux/épaules : la fatigue dégrade le geste', 'Nager toujours à la même allure sans structure (le 1000 m en continu = 0 progrès technique)'] },

    { id: 'natation_technique', name: 'Piscine post-muscu — technique (20-25 min)', category: 'conditioning', subcategory: 'cardio', equipment: 'pool',
      hyrox: [], primary: ['cardio','dos','épaules'], secondary: ['pectoraux'],
      videoUrl: 'https://www.youtube.com/watch?v=5HLW2AI1Ink',
      cues: ['Option « muscu + piscine » : swap 🔄 du cardio de fin de séance, même durée (20-25 min, ≈ 800 m)', 'Échauffement 100 m : 50 NL souple + 50 dos', 'Éducatifs 6×50 R20 : 2× battements bras devant (planche OK) · 2× rattrapé (une main attend l\'autre devant) · 2× un bras (25 G / 25 D, bras libre le long du corps)', 'Respiration 4×50 R20 : crawl 2 temps en alternant le côté, expirer en continu sous l\'eau', 'Fin 100 m dos crawlé souple', 'Allure FACILE — après la muscu, c\'est de la technique, pas du volume'],
      mistakes: ['Faire du volume après une séance muscu haut du corps (épaules déjà chargées)', 'Enchaîner sans repos entre les 50 (l\'éducatif se dégrade)', 'Sauter les éducatifs pour « juste nager »'] },

    { id: 'natation_continu', name: 'Piscine CONTINU — nage longue et lente (25-30 min)', category: 'conditioning', subcategory: 'cardio', equipment: 'pool',
      hyrox: [], primary: ['cardio','dos','épaules'], secondary: ['pectoraux'],
      videoUrl: 'https://www.youtube.com/watch?v=5HLW2AI1Ink',
      cues: ['SÉANCE B de la semaine (la A = technique 25 m). Ici on ne s\'arrête pas : allure TRÈS lente, respiration tous les 2 mouvements, expiration continue — tu tiens déjà 1 000 m, la distance n\'est pas le problème', 'OÙ LA CALER : un JOUR DE REPOS de préférence (25-30 min faciles), sinon AVANT la séance jambes. Jamais les jours pec/épaules, jamais après le jour dos', 'PAS DE TUBA : ton facteur limitant EST la respiration, et c\'est ici qu\'elle se travaille en conditions réelles (il chargerait en plus ta nuque et tes trapèzes)', 'Échauffement 100 m souple', 'Bloc continu : 300 m en UNE fois, TRÈS lent · pull buoy sur la 1ʳᵉ moitié seulement · un seul focus : allongement devant · si tu dois t\'arrêter, c\'est que tu vas trop vite — ralentis encore · +50 m par semaine (300 → 350 → 400…)', 'Puis 4×50 SANS pull buoy, respiration 2 temps de ton côté, repos 30 s — c\'est le transfert : même position, sans aide', 'Fin 100 m dos crawlé souple', 'Si tu dois t\'arrêter pendant le bloc continu : c\'est que tu vas trop vite, pas que tu manques de souffle — ralentis encore'],
      mistakes: ['Nager vite : le bloc continu est un exercice de POSITION, pas de cardio', 'Garder le pull buoy sur tout (le transfert sans aide est le but)', 'Ajouter du volume avant de tenir le bloc en entier', 'Faire la séance A et la B le même jour', 'Programmer la nage le jour d\'une séance pectoraux/épaules (ni après, ni avant)'] },

    { id: 'velo_z2', name: 'Vélo Zone 2 (base Ironman)', category: 'conditioning', subcategory: 'cardio', equipment: 'bike',
      hyrox: [], primary: ['cardio','jambes'], secondary: [],
      videoUrl: 'https://www.youtube.com/watch?v=1nLxfM0MSqM',
      cues: ['Allure Z2 conversationnelle · FC ~60-70% max · durée en minutes', 'POSITION RELEVÉE (buste haut) au début — protège le dos sensible, on descendra plus tard', 'Dès septembre 2026 : 1 sortie/sem 60-90 min, en REMPLACEMENT d\'un finisher cardio (pas en plus)', 'TEST DOS : applique la règle douleur J+1 · si le dos proteste malgré ajustements → info précieuse AVANT de s\'engager sur l\'Ironman', 'Bike fit pro avant tout achat de vélo de tri'],
      mistakes: ['Position tri agressive (buste très penché) trop tôt = piège pour le dos', 'Partir en Z3-4 (sortir de la Z2)', 'Ajouter le vélo EN PLUS au lieu de remplacer un cardio (surcharge)'] },
  ];

  // ── Category labels ───────────────────────────────────────
  const CATEGORIES = {
    lower:      { label: 'Bas du corps', icon: '🦵', color: '#00d4aa' },
    upper_push: { label: 'Haut - Poussée', icon: '💪', color: '#00a8ff' },
    upper_pull: { label: 'Haut - Tirage', icon: '🏋️', color: '#8b5cf6' },
    core:       { label: 'Core', icon: '🔥', color: '#f0a030' },
    explosive:  { label: 'Explosif / Hyrox', icon: '⚡', color: '#ff4060' },
    functional: { label: 'Fonctionnel / Race', icon: '🏁', color: '#e040fb' },
  };

  // ── Program Templates ─────────────────────────────────────

  const TEMPLATES = {
    3: {
      name: 'Hyrox Supersets 3x',
      days: [
        {
          label: 'Force Supersets + Sled',
          focus: 'Supersets force + conditioning sled',
          warmup: '5 min rameur léger + mobilité hanches/chevilles + 2 séries progressives squat (50%, 70%)',
          blocks: [
            { name: 'Superset A — Force bas',
              exercises: [
                { id: 'back_squat', sets: 5, reps: '5', rest: 90, notes: 'A1 — Enchaîner avec A2' },
                { id: 'kb_swing', sets: 5, reps: '12', rest: 60, notes: 'A2 — Explosivité hip hinge' },
              ]},
            { name: 'Superset B — Push/Pull',
              exercises: [
                { id: 'bench_press', sets: 4, reps: '6', rest: 60, notes: 'B1 — Enchaîner avec B2' },
                { id: 'pull_ups', sets: 4, reps: '8', rest: 60, notes: 'B2 — Tirage antagoniste' },
              ]},
            { name: 'Conditioning — Sled',
              exercises: [
                { id: 'sled_push_heavy', sets: 4, reps: '20m', rest: 120, notes: 'Force lourde, pas courts' },
              ]},
            { name: 'Core + Prehab',
              exercises: [
                { id: 'plank', sets: 3, reps: '45s', rest: 30, notes: '' },
                { id: 'tibialis_raise', sets: 3, reps: '20', rest: 30, notes: 'Prehab Achille' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements hanches, chevilles, épaules — 5 min',
        },
        {
          label: 'Endurance Hyrox — Sandbag + Carries',
          focus: 'Supersets endurance + conditioning carries',
          warmup: '5 min SkiErg + mobilité épaules + 10 air squats',
          blocks: [
            { name: 'Superset A — Sandbag + Wall Balls',
              exercises: [
                { id: 'sandbag_lunge', sets: 3, reps: '40m', rest: 60, notes: 'A1 — Foulée 0.9-1.1m' },
                { id: 'wall_ball', sets: 3, reps: '20', rest: 45, notes: 'A2 — Enchaîner direct' },
              ]},
            { name: 'Superset B — Carries variés',
              exercises: [
                { id: 'farmers_carry', sets: 4, reps: '60m', rest: 60, notes: 'B1 — Race weight ou +4kg' },
                { id: 'overhead_carry', sets: 4, reps: '30m', rest: 60, notes: 'B2 — Stabilité épaule' },
              ]},
            { name: 'Circuit C — Hyrox Conditioning',
              exercises: [
                { id: 'box_step_over', sets: 3, reps: '12', rest: 0, notes: 'C1 — Enchaîner tout' },
                { id: 'sandbag_over_shoulder', sets: 3, reps: '8', rest: 0, notes: 'C2 — Explosif hanche' },
                { id: 'hanging_leg_raise', sets: 3, reps: '10', rest: 60, notes: 'C3 — Core, repos après le circuit' },
              ]},
          ],
          finisher: '',
          cooldown: 'Foam rolling quads, ischios, épaules — 5 min',
        },
        {
          label: 'Poids du corps + Circuit Race',
          focus: 'Bodyweight + circuits Hyrox complets',
          warmup: '5 min jumping jacks + mobilité + 10 hand release push-ups',
          blocks: [
            { name: 'Circuit A — Poids du corps (3 tours)',
              exercises: [
                { id: 'burpee_broad_jump', sets: 3, reps: '20m', rest: 0, notes: 'A1 — Technique step-up' },
                { id: 'bear_crawl', sets: 3, reps: '20m', rest: 0, notes: 'A2 — Dos plat, hanches basses' },
                { id: 'jump_lunge', sets: 3, reps: '10/jambe', rest: 60, notes: 'A3 — Repos après le circuit' },
              ]},
            { name: 'Superset B — Impulsion + Force',
              exercises: [
                { id: 'box_jump', sets: 4, reps: '10', rest: 60, notes: 'B1 — Rebond explosif, landing contrôlé' },
                { id: 'thruster', sets: 4, reps: '10', rest: 60, notes: 'B2 — Squat + press fluide' },
              ]},
            { name: 'Circuit C — Race Simulation',
              exercises: [
                { id: 'wall_ball', sets: 2, reps: '25', rest: 0, notes: 'Enchaîner sans pause' },
                { id: 'farmers_carry', sets: 2, reps: '40m', rest: 0, notes: 'Direct après wall balls' },
                { id: 'broad_jump', sets: 2, reps: '10', rest: 90, notes: 'Repos après le circuit' },
              ]},
          ],
          finisher: 'AMRAP 6 min : 8 BBJ + 12 Wall Balls + 30m Farmers Carry',
          cooldown: 'Étirements complets 8 min',
        },
      ]
    },
    4: {
      name: 'Hyrox Supersets 4x',
      days: [
        {
          label: 'Force bas — Supersets + Sled',
          focus: 'Squat 5×5 + DL supersetés + conditioning sled',
          warmup: '5 min rameur + mobilité hanches/chevilles + séries progressives squat (50%, 70%)',
          blocks: [
            { name: 'Superset A — Squat + Explosif',
              exercises: [
                { id: 'back_squat', sets: 5, reps: '5', rest: 90, notes: 'A1 — 5×5 force, enchaîner avec A2' },
                { id: 'box_jump', sets: 4, reps: '10', rest: 60, notes: 'A2 — Rebond explosif, landing contrôlé' },
              ]},
            { name: 'Superset B — Hinge + Unilateral',
              exercises: [
                { id: 'deadlift', sets: 3, reps: '5', rest: 90, notes: 'B1 — Force hip hinge' },
                { id: 'bulgarian_split', sets: 3, reps: '8/jambe', rest: 60, notes: 'B2 — Transfert lunges' },
              ]},
            { name: 'Superset C — Machine + Prehab',
              exercises: [
                { id: 'leg_press', sets: 3, reps: '10', rest: 60, notes: 'C1 — Volume additionnel' },
                { id: 'calf_raise', sets: 3, reps: '15', rest: 30, notes: 'C2 — Propulsion + prehab' },
              ]},
            { name: 'Conditioning — Sled',
              exercises: [
                { id: 'sled_push_heavy', sets: 4, reps: '20m', rest: 120, notes: 'Force lourde, pas courts, 45° inclinaison' },
                { id: 'tibialis_raise', sets: 3, reps: '20', rest: 30, notes: 'Prehab Achille' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements quads, ischios, mollets, hanches — 5 min',
        },
        {
          label: 'Push-Pull — Supersets + Focus Pec Bas',
          focus: 'Bench 5×5 + OHP/Pull-ups + FOCUS BAS DU PEC (decline DB + dips lestées + cable haut→bas) + carries',
          warmup: '5 min SkiErg + mobilité épaules/thoracique + séries progressives bench (50%, 70%)',
          blocks: [
            { name: 'Superset A — Push/Pull horizontal',
              exercises: [
                { id: 'bench_press', sets: 5, reps: '5', rest: 60, notes: 'A1 — 5×5 force, enchaîner' },
                { id: 'barbell_row', sets: 5, reps: '6', rest: 60, notes: 'A2 — Tirage antagoniste' },
              ]},
            { name: 'Superset B — Push/Pull vertical',
              exercises: [
                { id: 'ohp', sets: 4, reps: '6', rest: 60, notes: 'B1 — Transfert wall balls' },
                { id: 'pull_ups', sets: 4, reps: '8', rest: 60, notes: 'B2 — Tirage vertical' },
              ]},
            { name: '💪 Focus Pec Bas — Decline barbell + Decline DB',
              exercises: [
                { id: 'decline_bench', sets: 4, reps: '8', rest: 90, notes: 'PEC BAS : banc décliné 15-30° · descendre bas de la poitrine · charge progressive' },
                { id: 'decline_db_press', sets: 4, reps: '10', rest: 75, notes: 'Volume bas du pec · squeeze en haut · 2s tempo' },
              ]},
            { name: 'Isolation — Cable Crossover Haut→Bas',
              exercises: [
                { id: 'cable_crossover_high', sets: 4, reps: '12-15', rest: 45, notes: 'ISOLATION pure bas du pec · poulies HAUTES · squeeze 2s en bas · volume élevé' },
              ]},
            { name: 'Accessoire — Core',
              exercises: [
                { id: 'copenhagen_plank', sets: 3, reps: '30s/côté', rest: 30, notes: 'Adducteurs + core' },
              ]},
            { name: 'Conditioning — Carries',
              exercises: [
                { id: 'farmers_carry', sets: 3, reps: '60m', rest: 90, notes: 'Race weight ou +4kg, pas courts/rapides' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements épaules, pecs (focus), dos, poignets — 5 min',
        },
        {
          label: 'Endurance Hyrox — Sandbag + Circuits',
          focus: 'Sandbag, wall balls, box, KB — haute reps en supersets',
          warmup: '5 min rameur léger + mobilité + 15 air squats',
          blocks: [
            { name: 'Superset A — Sandbag + Wall Balls',
              exercises: [
                { id: 'sandbag_lunge', sets: 3, reps: '40m', rest: 45, notes: 'A1 — Foulée longue, rester droit' },
                { id: 'wall_ball', sets: 3, reps: '25', rest: 45, notes: 'A2 — Jambes > bras, rythme constant' },
              ]},
            { name: 'Superset B — KB + Box',
              exercises: [
                { id: 'kb_swing', sets: 4, reps: '20', rest: 45, notes: 'B1 — Hip hinge explosif' },
                { id: 'box_step_over', sets: 4, reps: '12', rest: 45, notes: 'B2 — Mouvement continu' },
              ]},
            { name: 'Circuit C — Conditioning Hyrox (3 tours)',
              exercises: [
                { id: 'sandbag_over_shoulder', sets: 3, reps: '8', rest: 0, notes: 'C1 — Explosif, alterner côtés' },
                { id: 'sandbag_carry', sets: 3, reps: '30m', rest: 0, notes: 'C2 — Bear hug, pas rapides' },
                { id: 'hanging_leg_raise', sets: 3, reps: '12', rest: 60, notes: 'C3 — Core, repos après circuit' },
              ]},
          ],
          finisher: '',
          cooldown: 'Foam rolling + étirements 5 min',
        },
        {
          label: 'Poids du corps + Circuit Race',
          focus: 'BBJ, bear crawl, jump lunges + circuit simulation Hyrox',
          warmup: '5 min jumping jacks + mountain climbers + mobilité',
          blocks: [
            { name: 'Circuit A — Bodyweight (3 tours)',
              exercises: [
                { id: 'burpee_broad_jump', sets: 3, reps: '20m', rest: 0, notes: 'A1 — Step-up technique, bras agressifs' },
                { id: 'bear_crawl', sets: 3, reps: '20m', rest: 0, notes: 'A2 — Dos plat, genoux 2cm du sol' },
                { id: 'hand_release_pushup', sets: 3, reps: '15', rest: 60, notes: 'A3 — Repos après le circuit' },
              ]},
            { name: 'Superset B — Impulsion',
              exercises: [
                { id: 'jump_lunge', sets: 3, reps: '10/jambe', rest: 45, notes: 'B1 — Atterrir en douceur' },
                { id: 'box_jump_over', sets: 3, reps: '10', rest: 45, notes: 'B2 — Rythme soutenu' },
              ]},
            { name: 'Circuit C — Race Simulation (3 tours)',
              exercises: [
                { id: 'thruster', sets: 3, reps: '10', rest: 0, notes: 'C1 — Squat + press fluide' },
                { id: 'farmers_carry', sets: 3, reps: '40m', rest: 0, notes: 'C2 — Direct après thrusters' },
                { id: 'wall_ball', sets: 3, reps: '15', rest: 0, notes: 'C3 — Enchaîner' },
                { id: 'broad_jump', sets: 3, reps: '10', rest: 90, notes: 'C4 — Repos après le circuit' },
              ]},
          ],
          finisher: 'AMRAP 6 min : 8 Burpee BJ + 12 Wall Balls + 40m Farmers Carry',
          cooldown: 'Étirements complets + respiration — 8 min',
        },
      ]
    },
    5: {
      name: 'Hybrid Hyrox + Muscle 5x',
      days: [
        // ═══ JOUR 1 (LUN) — PUSH FORCE + FOCUS PEC BAS ═══
        {
          label: 'Push Force + Focus Pec Bas',
          focus: 'Bench 5×5 + OHP + FOCUS BAS DU PEC (dips lestées + decline + cable haut→bas) — force 1re moitié, hypertrophie 2e',
          warmup: '5 min SkiErg + mobilité épaules/thoracique + séries progressives bench (50%, 70%)',
          blocks: [
            { name: 'A — Bench Press (compound force)',
              exercises: [
                { id: 'bench_press', sets: 5, reps: '5', rest: 150, notes: 'A — 5×5 force · repos 2:30 · double progression : monter reps si RPE ≤ 7' },
              ]},
            { name: '💪 B — Focus Pec Bas (hypertrophie 8-12)',
              exercises: [
                { id: 'decline_bench', sets: 4, reps: '8', rest: 120, notes: 'B1 — Décliné barbell 15-30° · descendre bas de la poitrine · compound pec bas' },
                { id: 'decline_db_press', sets: 3, reps: '10', rest: 90, notes: 'B2 — Décliné DB volume · squeeze en haut' },
              ]},
            { name: 'C — OHP force',
              exercises: [
                { id: 'ohp', sets: 4, reps: '6', rest: 120, notes: 'C — 4×6 force delts · transfert wall balls' },
              ]},
            { name: 'D — Isolation Pec Bas + Delts',
              exercises: [
                { id: 'cable_crossover_high', sets: 3, reps: '12-15', rest: 60, notes: 'D1 — ISOLATION bas du pec · squeeze 2s' },
                { id: 'lateral_raise', sets: 3, reps: '15', rest: 45, notes: 'D2 — Delts médians · charge légère volume' },
              ]},
            { name: 'E — Prehab épaules',
              exercises: [
                { id: 'face_pull', sets: 3, reps: '15', rest: 45, notes: 'Santé épaule · rotation externe' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements pecs, épaules, thoracique — 5 min',
        },
        // ═══ JOUR 2 (MAR) — PULL FORCE + CARRIES ═══
        {
          label: 'Pull Force + Grip + Carries',
          focus: 'Deadlift 3×5 + Chin-Up lesté + Row 8-12 + biceps + farmers (grip Hyrox)',
          warmup: '5 min rameur + activation dos + séries progressives DL (50%, 70%)',
          blocks: [
            { name: 'A — Deadlift (compound force)',
              exercises: [
                { id: 'deadlift', sets: 3, reps: '5', rest: 180, notes: 'A — 3×5 force · repos 3 min · technique parfaite avant charge' },
              ]},
            { name: 'B — Vertical Pull (force + hypertrophie)',
              exercises: [
                { id: 'weighted_chin_up', sets: 4, reps: '6-8', rest: 120, notes: 'B1 — Ceinture lestée · compound clé pour la force de tirage' },
                { id: 'lat_pulldown', sets: 3, reps: '12', rest: 75, notes: 'B2 — Volume dos, prise large' },
              ]},
            { name: 'C — Horizontal Row (hypertrophie 8-12)',
              exercises: [
                { id: 'barbell_row', sets: 4, reps: '8', rest: 90, notes: 'C1 — Épaisseur dos · dos droit' },
                { id: 'seated_row', sets: 3, reps: '12', rest: 60, notes: 'C2 — Volume additionnel · squeeze omoplates' },
              ]},
            { name: 'D — Biceps (isolation 8-12)',
              exercises: [
                { id: 'bicep_curl', sets: 3, reps: '10', rest: 60, notes: 'D1 — Coudes fixes · contrôle descente' },
                { id: 'hammer_curl', sets: 3, reps: '12', rest: 60, notes: 'D2 — Brachioradial (grip)' },
              ]},
            { name: 'E — Grip Hyrox',
              exercises: [
                { id: 'farmers_carry', sets: 3, reps: '60m', rest: 90, notes: 'Race weight · pas courts et rapides' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements dos, biceps, avant-bras — 5 min',
        },
        // ═══ JOUR 3 (MER) — LEGS FORCE + HYROX STATIONS ═══
        {
          label: 'Legs Force + Hyrox Stations',
          focus: 'Squat 5×5 + RDL + Hip Thrust + Sled Push + Wall Balls — force jambes + spé Hyrox',
          warmup: '5 min rameur + mobilité hanches/chevilles + séries progressives squat (50%, 70%)',
          blocks: [
            { name: 'A — Back Squat (compound force)',
              exercises: [
                { id: 'back_squat', sets: 5, reps: '5', rest: 180, notes: 'A — 5×5 force · repos 3 min · technique > charge' },
              ]},
            { name: 'B — Hip Hinge (force + hypertrophie)',
              exercises: [
                { id: 'rdl', sets: 4, reps: '8', rest: 120, notes: 'B1 — Ischios hypertrophie · sentir étirement' },
                { id: 'hip_thrust', sets: 4, reps: '10', rest: 90, notes: 'B2 — Fessiers · pause 2s en haut' },
              ]},
            { name: 'C — Unilateral (hypertrophie)',
              exercises: [
                { id: 'bulgarian_split', sets: 3, reps: '10', rest: 60, notes: 'Par jambe · charge légère volume' },
              ]},
            { name: '🏁 D — Hyrox Stations (spé race, dose réduite car tu cours 2-3×/sem)',
              exercises: [
                { id: 'sled_push_heavy', sets: 3, reps: '25m', rest: 120, notes: 'D1 — Race weight · maintenance sled (3 séries au lieu de 4)' },
                { id: 'wall_ball', sets: 2, reps: '15', rest: 60, notes: 'D2 — Maintenance transfert · volume léger' },
              ]},
            { name: 'E — Mollets + Prehab',
              exercises: [
                { id: 'calf_raise', sets: 4, reps: '15', rest: 45, notes: 'Propulsion course · +1 série vs avant (bénéfice hypertrophie)' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements quads, ischios, hanches, mollets — 8 min',
        },
        // ═══ JOUR 4 (JEU) — PUSH+PULL VOLUME HYPERTROPHIE ═══
        {
          label: 'Push+Pull Volume — Focus Haut du Pec',
          focus: '2e passage push+pull hypertrophie : FOCUS HAUT DU PEC (incline barre + incline DB) + maintenance bas + volume dos/delts/bras',
          warmup: '5 min SkiErg + mobilité épaules + activation dos + 2 séries progressives incline',
          blocks: [
            { name: '💪 A — Haut du Pec (incline compound)',
              exercises: [
                { id: 'incline_bench', sets: 4, reps: '8', rest: 120, notes: 'A — Banc 30-45° · descente jusqu\'aux clavicules · charge progressive · compound haut pec' },
              ]},
            { name: '💪 B — Haut du Pec volume (incline DB)',
              exercises: [
                { id: 'incline_db_press', sets: 4, reps: '10', rest: 90, notes: 'B — Volume haut pec · rapprocher DB en haut (squeeze) · contrôle descente 2s' },
              ]},
            { name: 'C — Maintenance Bas du Pec',
              exercises: [
                { id: 'decline_db_press', sets: 3, reps: '10', rest: 75, notes: 'C1 — Volume bas du pec (maintenance) · banc décliné 15-30°' },
                { id: 'cable_crossover_high', sets: 3, reps: '15', rest: 45, notes: 'C2 — Isolation bas · poulies HAUTES · squeeze 2s' },
              ]},
            { name: 'D — Pull Volume (dos épaisseur + largeur)',
              exercises: [
                { id: 'db_row', sets: 4, reps: '10', rest: 90, notes: 'D1 — Dos épaisseur · squeeze omoplate · genou et main sur banc' },
                { id: 'pull_ups', sets: 3, reps: 'AMRAP', rest: 75, notes: 'D2 — Max reps sans lest · endurance dos · antagoniste push' },
              ]},
            { name: 'E — Delts + Bras (isolation)',
              exercises: [
                { id: 'db_ohp', sets: 3, reps: '10', rest: 75, notes: 'E1 — Delts hypertrophie · stabilisation' },
                { id: 'lateral_raise', sets: 4, reps: '15', rest: 45, notes: 'E2 — Delts médians (largeur d\'épaules) · charge légère squeeze' },
                { id: 'tricep_pushdown', sets: 3, reps: '12', rest: 45, notes: 'E3 — Triceps volume · coudes fixes' },
                { id: 'bicep_curl', sets: 3, reps: '12', rest: 45, notes: 'E4 — Biceps 2e passage · contrôle 3s descente' },
              ]},
            { name: 'F — Prehab épaules',
              exercises: [
                { id: 'face_pull', sets: 3, reps: '15', rest: 45, notes: 'Rotation externe · santé épaule · essentiel avec le volume push élevé' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements pecs (haut+bas), épaules, bras — 5 min',
        },
        // ═══ JOUR 5 (VEN) — LEGS VOLUME + HYROX CONDITIONING ═══
        {
          label: 'Legs Volume + Hyrox Conditioning',
          focus: '2e passage jambes en volume + circuit Hyrox complet : sandbag, BBJ, thruster, KB',
          warmup: '5 min rameur + 10 air squats + 10 KB swings activation',
          blocks: [
            { name: 'A — Front Squat (quad hypertrophie)',
              exercises: [
                { id: 'front_squat', sets: 4, reps: '8', rest: 120, notes: 'A — 4×8 quad-focused · torse vertical (transfert wall balls)' },
              ]},
            { name: 'B — Hinge volume',
              exercises: [
                { id: 'rdl', sets: 3, reps: '10', rest: 90, notes: 'B1 — Ischios 2e passage semaine · 10 reps volume' },
                { id: 'leg_curl', sets: 3, reps: '12', rest: 60, notes: 'B2 — Isolation ischios · sentir contraction' },
              ]},
            { name: 'C — Quad volume + fessiers',
              exercises: [
                { id: 'leg_press', sets: 3, reps: '12', rest: 75, notes: 'C1 — Quad volume · amplitude complète' },
                { id: 'walking_lunge', sets: 3, reps: '20m', rest: 60, notes: 'C2 — Direct applicable lunges Hyrox' },
              ]},
            { name: '🏁 D — Circuit Hyrox (2 tours, dose réduite car tu cours 2-3×/sem)',
              exercises: [
                { id: 'sandbag_lunge', sets: 2, reps: '40m', rest: 0, notes: 'D1 — Foulée longue · maintenance sandbag' },
                { id: 'burpee_broad_jump', sets: 2, reps: '15m', rest: 0, notes: 'D2 — Rythme régulier' },
                { id: 'thruster', sets: 2, reps: '12', rest: 0, notes: 'D3 — Squat + press fluide' },
                { id: 'kb_swing', sets: 2, reps: '20', rest: 90, notes: 'D4 — Hip hinge explosif · repos 90s après tour' },
              ]},
          ],
          finisher: '',
          cooldown: 'Étirements complets + respiration — 10 min',
        },
      ]
    }
  };

  // ── Getters ───────────────────────────────────────────────
  function getAll() { return DB; }
  function getById(id) { return DB.find(e => e.id === id); }
  function getByCategory(cat) { return DB.filter(e => e.category === cat); }
  function getCategoryInfo(cat) { return CATEGORIES[cat] || { label: cat, icon: '●', color: '#888' }; }
  function getCategories() { return CATEGORIES; }

  function search(query) {
    const q = query.toLowerCase();
    return DB.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.category.includes(q) ||
      e.primary.some(m => m.toLowerCase().includes(q)) ||
      e.hyrox.some(h => h.includes(q)) ||
      (e.equipment && e.equipment.toLowerCase().includes(q))
    );
  }

  // ── PROGRAMME PAR DÉFAUT : FENÊTRE MUSCLE (sept 2026 → ~fév 2027) ──
  // Échéance suivante ≈ juin 2027 (Hyrox ou tri sprint, à trancher en janvier) →
  // ~5 mois de fenêtre muscle. Split préféré de l'athlète (Pec+Tri / Dos+Bi /
  // Jambes+Épaules) + J4 piscine + J5 = 2ᵉ dose pec + dos (pec ≈ 18 séries/sem,
  // point faible = priorité). Barre : bench + front squat LÉGERS réintroduits
  // (clinicien OK 2026-07-27), deadlift lourd toujours exclu. Cardio en dose
  // d'ENTRETIEN (Z2 court en fin de séance, vélo test dos J2, piscine J4) — pas de
  // stations Hyrox ni de course spécifique avant le bloc spécifique (~mars 2027).
  // Règles : charge modérée 8-15 reps RIR 1-2 · double progression (reps → charge) ·
  // deload −40 % / 6 sem · prehab 1×/jour 5 min · règle douleur J+1 ≤ 3/10.
  const MUSCLE_CARDIO_TEMPLATE = {
    name: '💪 Fenêtre muscle — Pec+Tri / Dos+Bi / Jambes+Épaules / Piscine / 2ᵉ dose haut',
    days: [
      {
        label: 'J1 — Pec + Triceps (+ pompes)',
        focus: 'Poussée : pec + triceps + pompes. Pec = ta priorité (1ʳᵉ dose, ~13 séries). Double progression 8-12 reps RIR 1-2. Bench LÉGER réintroduit — jamais lourd.',
        warmup: '10 min rameur Z2 + mobilité épaules/thoracique',
        blocks: [
          { name: 'Échauffement — Prehab (superset)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · rotation externe' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Superset A — Bench (réintroduction prudente) + triceps',
            exercises: [
              { id: 'bench_press',     sets: 4, reps: '8-10',  rest: 90, notes: 'A1 · ⚠ RÉINTRODUCTION PRUDENTE (l\'exo qui t\'a blessé) : charge LÉGÈRE, mouvement lent contrôlé, pieds au sol, omoplates serrées, RIR 3 (JAMAIS à l\'échec, PAS de 5×5). Gate = douleur J+1 ≤ 3/10 · sinon recule ou repasse en machine (swap 🔄)' },
              { id: 'tricep_pushdown', sets: 3, reps: '12-15', rest: 45, notes: 'A2 · triceps · coudes fixes · RIR 1-2' },
            ]},
          { name: 'Superset B — Pec haut + pompes',
            exercises: [
              { id: 'incline_db_press', sets: 3, reps: '8-12',       rest: 75, notes: 'B1 · haut/claviculaire du pec · RIR 1-2 · double progression · zéro barre' },
              { id: 'push_up',          sets: 3, reps: 'max propres', rest: 60, notes: 'B2 · POMPES · tempo contrôlé · genoux si besoin · pas dans la douleur épaule' },
            ]},
          { name: 'Superset C — Pec iso + triceps',
            exercises: [
              { id: 'cable_crossover_low', sets: 3, reps: '12-15', rest: 45, notes: 'C1 · fibres pec bas · contraction 1s · 1 drop set dernière série (pas plus)' },
              { id: 'tricep_pushdown',     sets: 3, reps: '12-15', rest: 45, notes: 'C2 · triceps (corde) · contraction 1s' },
            ]},
          { name: 'Cardio entretien (Z2, court)',
            exercises: [
              { id: 'rower_z2', sets: 1, reps: '15-20 min', rest: 0, notes: 'Zone 2 · base aérobie · entretien, pas de perf' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements pec/triceps — 3 min',
      },
      {
        label: 'J2 — Dos + Biceps (+ tractions) + Vélo Z2',
        focus: 'Tirage : dos + biceps + tractions (1ʳᵉ dose dos), puis vélo Z2 = TEST DOS pour la décision tri (position relevée, règle J+1).',
        warmup: '5 min rameur + mobilité épaules',
        blocks: [
          { name: 'Échauffement — Prehab (superset)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · rotation externe' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Superset A — Tractions + biceps',
            exercises: [
              { id: 'pull_ups',   sets: 4, reps: 'max',   rest: 90, notes: 'A1 · TRACTIONS · assisté élastique si besoin · excentrique contrôlé · pas de balancier' },
              { id: 'bicep_curl', sets: 3, reps: '10-12', rest: 45, notes: 'A2 · biceps · RIR 1-2 · double progression' },
            ]},
          { name: 'Superset B — Tirage horizontal + biceps',
            exercises: [
              { id: 'seated_row',  sets: 4, reps: '10-12', rest: 60, notes: 'B1 · dos épais · RIR 1-2 · double progression' },
              { id: 'hammer_curl', sets: 3, reps: '12',    rest: 45, notes: 'B2 · biceps/brachial · prise marteau' },
            ]},
          { name: 'Superset C — Dos largeur + arrière épaule',
            exercises: [
              { id: 'lat_pulldown', sets: 3, reps: '10-12', rest: 60, notes: 'C1 · prise large · pause étiré en bas · double progression' },
              { id: 'face_pull',    sets: 3, reps: '20',    rest: 45, notes: 'C2 · arrière épaule · RIR 2' },
            ]},
          { name: 'Vélo Z2 — test dos (position relevée)',
            exercises: [
              { id: 'velo_z2', sets: 1, reps: '30-45 min', rest: 0, notes: 'Vélo d\'appart salle / home trainer · buste HAUT · Z2 · règle J+1 dos = LA donnée pour la décision tri/IM · bike fit avant achat' },
            ]},
        ],
        finisher: '',
        cooldown: 'Dead hang 1×30s + étirements dos/biceps — 3 min',
      },
      {
        label: 'J3 — Jambes + Épaules (ta zone saine)',
        focus: 'Jambes = zone où tu charges le plus librement (leg press : le lever principal c\'est la charge). Front squat LÉGER réintroduit. Épaules en machine, jamais OHP barre lourde.',
        warmup: '5 min vélo/rameur + mobilité hanches/chevilles/épaules',
        blocks: [
          { name: 'Superset A — Squat (réintroduction) + épaules',
            exercises: [
              { id: 'front_squat',            sets: 4, reps: '8-10', rest: 90, notes: 'A1 · ⚠ RÉINTRODUCTION SQUAT : FRONT squat (torse vertical = bien moins de contrainte lombaire que le back squat) · charge LÉGÈRE, contrôlé, RIR 2-3 · gate douleur J+1 dos ≤ 3/10 · leg press en swap 🔄 si besoin' },
              { id: 'machine_shoulder_press', sets: 3, reps: '8-12', rest: 75, notes: 'A2 · épaules · remplace OHP barre · RIR 1-2 · pas de claquage' },
            ]},
          { name: 'Superset B — Leg press + délts latéraux',
            exercises: [
              { id: 'leg_press',     sets: 4, reps: '8-12',  rest: 90, notes: 'B1 · charge OK ici (zone saine) · RIR 1-2 · DOUBLE PROGRESSION : monte les crans' },
              { id: 'lateral_raise', sets: 3, reps: '12-15', rest: 45, notes: 'B2 · délts latéraux · largeur d\'épaules · monte reps puis charge' },
            ]},
          { name: 'Superset C — Hanche + ischios',
            exercises: [
              { id: 'hip_thrust', sets: 3, reps: '10-12', rest: 75, notes: 'C1 · fessiers/hanche · substitut deadlift · zéro stress dos · RIR 1-2' },
              { id: 'leg_curl',   sets: 3, reps: '12-15', rest: 45, notes: 'C2 · ischios · assis > allongé (position étirée) · RIR 1-2' },
            ]},
          { name: 'Cardio entretien (20 min)',
            exercises: [
              { id: 'course_z2', sets: 1, reps: '20 min', rest: 0, notes: 'Zone 2 · marche rapide OK si ça tire · règle J+1 au dos · swap 🔄 vélo Z2 possible' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements quads/ischios/hanches — 5 min',
      },
      {
        // Plan piscine progressif (athlète : 1000 m crawl/dos OK, ZÉRO technique →
        // technique d'abord, volume ensuite). Variante choisie par semaines avant la
        // course (settings.raceDate) via resolveDay(). Tri sprint = 750 m eau libre.
        label: 'J4 — Piscine',
        focus: 'Plan piscine progressif.',
        warmup: '',
        blocks: [],
        finisher: '',
        cooldown: 'Retour au calme 100 m très lent + mobilité dans l\'eau (bras en cercles, étirement pec au mur). Si l\'épaule tire en crawl → dos crawlé · JAMAIS de papillon.',
        variants: [
          { minWeeksToRace: 34,
            label: 'J4 — Piscine · Phase 1a FONDATIONS (~1 000 m)',
            equipment: 'PULL KICK (déjà acheté) = pull buoy + planche en un, mais DOSÉ : au moins la MOITIÉ des 50 m sans · CHRONO = pendule du bassin (temps + coups = SWOLF, ta vraie métrique) · PALMES COURTES (~25-30 €) utiles sur les battements (chevilles raides de squatteur), optionnelles · PAS DE TUBA : ton facteur limitant est la respiration, le tuba supprime justement la compétence à acquérir et charge la nuque/les trapèzes (ta zone) · PAS DE PLANCHE en séries de jambes · PAS DE PLAQUETTES (épaule)',
            focus: 'Tout en 25 m, gros repos, respiration 2 temps de ton côté. ⚠ CORRIGÉ APRÈS AVIS EXPERT — les jambes ne sont PAS un sujet de propulsion mais de TRAÎNÉE : un gabarit musclé coule des jambes, et des jambes qui coulent doublent la résistance. La combinaison masquera ça en course, mais tu t\'entraînes 9 mois sans elle. Donc : battement léger 2 temps entretenu, chevilles mobilisées, et pas de pull buoy permanent. 30-35 min, effort 4/10.',
            warmup: '200 m libre, crawl souple + dos crawlé comme tu veux — sans consigne technique, juste se mettre dans l\'eau',
            blocks: [
              { name: 'Souffle à l\'arrêt (au bord, 2 min — le plus important)',
                exercises: [
                  { id: 'natation', sets: 6, reps: '5 s', rest: 20, notes: 'Debout dans l\'eau : visage dans l\'eau, SOUFFLER des bulles en continu 5 s, sortir la bouche, inspirer 1 s, replonger · c\'est LE geste qui manque quand on est essoufflé · puis 2 longueurs bras devant en soufflant, tête dans l\'eau, respirer quand tu veux' },
                ]},
              { name: 'Éducatifs 8×25 (repos 30 s — prends-les vraiment)',
                exercises: [
                  { id: 'natation', sets: 2, reps: '25 m', rest: 30, notes: 'Battements SUR LE CÔTÉ (une épaule dans l\'eau, bras du dessous tendu devant) · PALMES COURTES · depuis la HANCHE, jambes quasi tendues, chevilles RELÂCHÉES (jamais fléchies), amplitude 20-30 cm · ZÉRO série à la planche · objectif = ne pas couler des jambes (la traînée, pas la propulsion) · ⚠ mobilité cheville en flexion plantaire 3 min/JOUR à la maison : tes chevilles de squatteur sont le vrai blocage' },
                  { id: 'natation', sets: 2, reps: '25 m', rest: 30, notes: 'RATTRAPÉ · PULL BUOY OK ici (mais pas partout) · une main attend l\'autre devant · si c\'est le bazar : fais-le en 12 m puis marche, c\'est normal au début' },
                  { id: 'natation', sets: 2, reps: '25 m', rest: 30, notes: 'UN BRAS : 25 m bras droit, bras gauche tendu DEVANT · PULL BUOY OK · respire du côté du bras qui travaille · ⚠ ENTRÉE DE MAIN devant l\'épaule, main à plat — ne JAMAIS croiser l\'axe du corps, pouce en premier (cause n°1 de conflit d\'épaule)' },
                  { id: 'natation', sets: 2, reps: '25 m', rest: 30, notes: 'UN BRAS, l\'autre côté · même chose · celui qui coince = ton côté faible, c\'est normal' },
                ]},
              { name: 'Respiration 6×25 (repos 30 s) — 2 temps, TON côté',
                exercises: [
                  { id: 'natation', sets: 6, reps: '25 m', rest: 30, notes: 'Crawl, respiration TOUS LES 2 MOUVEMENTS · la seule règle : expirer en continu sous l\'eau, ne JAMAIS bloquer son souffle · la 3 temps bilatérale n\'est PAS un prérequis eau libre (avis expert) — en revanche il te faut savoir respirer DES DEUX CÔTÉS : dès que les 6×25 passent sans arrêt, fais 1-2 longueurs à gauche / la suivante à droite (alternance PAR LONGUEUR, zéro coût en souffle)' },
                ]},
              { name: 'Nage libre (3×50, repos 45 s)',
                exercises: [
                  { id: 'natation', sets: 3, reps: '50 m', rest: 45, notes: 'Crawl allure FACILE, un seul focus : ① tête dans l\'axe (regard fond) ② allongement devant ③ mains relâchées · AU MOINS la moitié SANS pull buoy · note COUPS DE BRAS **et** TEMPS sur 25 m (le compte seul se triche en planant trop — c\'est le duo SWOLF qui compte) · dos crawlé si l\'épaule tire' },
                ]},
              { name: 'Récup',
                exercises: [
                  { id: 'natation', sets: 1, reps: '100 m', rest: 0, notes: 'Dos crawlé souple · ouverture pec' },
                ]},
            ] },
          { minWeeksToRace: 28,
            label: 'J4 — Piscine · Phase 1b TECHNIQUE (~1 500 m)',
            equipment: 'PULL KICK (pull buoy + planche) dosé — moitié des nages sans · CHRONO (temps + coups) · PALMES COURTES sur les battements, optionnelles · pas de tuba (voir phase 1a) · PAS DE PLAQUETTES (épaule)',
            focus: 'À faire quand la 1a passe bien. CRITÈRE (complété par l\'expert) : 6×25 sans arrêt + rattrapé propre + coups de bras STABLES sur les 6×25 (écart ≤ 2 entre le 1ᵉʳ et le 6ᵉ) + effort ≤ 5/10. « Sans arrêt » en se dégradant = faux positif. On allonge à 50 et 100 m. 40-45 min, effort 5/10.',
            warmup: 'Échauffement 200 m : 100 crawl souple + 100 dos crawlé',
            blocks: [
              { name: 'Éducatifs (6×50, repos 25 s)',
                exercises: [
                  { id: 'natation', sets: 2, reps: '50 m', rest: 25, notes: 'Battements SUR LE CÔTÉ · PALMES COURTES · depuis la hanche, chevilles relâchées, petite amplitude · en nage : battement LÉGER à 2 temps (une jambe par bras), juste pour ne pas couler' },
                  { id: 'natation', sets: 2, reps: '50 m', rest: 25, notes: 'RATTRAPÉ (catch-up) : une main attend l\'autre devant · PULL BUOY si les jambes coulent · allongement + glisse' },
                  { id: 'natation', sets: 2, reps: '50 m', rest: 25, notes: 'UN BRAS : 25 m bras gauche / 25 m bras droit, bras libre devant · rotation des hanches' },
                ]},
              { name: 'Respiration (4×50, repos 25 s)',
                exercises: [
                  { id: 'natation', sets: 4, reps: '50 m', rest: 25, notes: 'Crawl respiration 2 temps · ALTERNE PAR LONGUEUR : 1 longueur côté gauche, la suivante côté droit (aptitude des 2 côtés pour l\'eau libre — vagues, soleil, voisin) · expirer EN CONTINU · la 3 temps reste facultative' },
                ]},
              { name: 'Corps de séance (6×100, repos 30 s)',
                exercises: [
                  { id: 'natation', sets: 6, reps: '100 m', rest: 30, notes: 'Crawl allure FACILE · 1 focus par 100 : ① tête dans l\'axe ② allongement devant ③ rotation hanches ④ coude haut ⑤ mains relâchées ⑥ glisse · note coups de bras ET temps sur 25 m : c\'est le duo qui doit s\'améliorer, pas le compte seul' },
                ]},
              { name: 'Récup',
                exercises: [
                  { id: 'natation', sets: 1, reps: '100 m', rest: 0, notes: 'Dos crawlé souple · ouverture pec' },
                ]},
            ] },
          { minWeeksToRace: 16,
            label: 'J4 — Piscine · Phase 2 AÉROBIE (~1 700 m)',
            equipment: 'MONTRE CHRONO ou pendule du bassin (la régularité des 100 m se MESURE) · PULL BUOY pour le rappel technique · planche facultative · toujours PAS DE PLAQUETTES tant que l\'épaule n\'a pas 3 mois à zéro douleur en crawl',
            focus: 'Déc → fév : la technique est posée, on monte le volume à allure régulière. Alterne semaine A (8×100) / semaine B (4×200). 45-50 min, effort 6/10.',
            warmup: 'Échauffement 300 m : 200 NL souple + 100 dos crawlé',
            blocks: [
              { name: 'Rappel technique (4×50, repos 20 s)',
                exercises: [
                  { id: 'natation', sets: 2, reps: '50 m', rest: 20, notes: 'Rattrapé · allongement' },
                  { id: 'natation', sets: 2, reps: '50 m', rest: 20, notes: 'Un bras 25/25 · rotation' },
                ]},
              { name: 'Corps de séance — semaine A : 8×100 R20 · semaine B : 4×200 R30',
                exercises: [
                  { id: 'natation', sets: 8, reps: '100 m', rest: 20, notes: 'Crawl allure RÉGULIÈRE (même temps sur chaque 100, ±3 s) · respiration 2 temps, alterne le côté à chaque longueur · semaine B : regroupe en 4×200 repos 30 s' },
                ]},
              { name: 'Vitesse (4×50, repos 30 s)',
                exercises: [
                  { id: 'natation', sets: 4, reps: '50 m', rest: 30, notes: '25 m RAPIDE (technique tenue) / 25 m souple · pas de papillon' },
                ]},
              { name: 'Récup',
                exercises: [
                  { id: 'natation', sets: 1, reps: '100 m', rest: 0, notes: 'Dos crawlé souple' },
                ]},
            ] },
          { minWeeksToRace: 4,
            label: 'J4 — Piscine · Phase 3 SPÉCIFIQUE tri (~1 900 m)',
            equipment: 'MONTRE CHRONO (temps des 300) · COMBINAISON NÉOPRÈNE tri (location OK) : à essayer en piscine 1-2 fois AVANT l\'eau libre — elle change la flottaison et serre les épaules · BOUÉE de sécurité eau libre (obligatoire seul) · lunettes teintées pour dehors · vaseline cou',
            focus: 'Mars → mai : allure course sur 750 m + eau libre. ⚠ POINT SOULEVÉ PAR L\'EXPERT : le facteur d\'abandon en tri sprint n\'est pas la technique, c\'est LA PANIQUE AU DÉPART (froid, combinaison, contact). Non négociable : 3-4 sorties EAU LIBRE en combinaison avant juin + 1 simulation de DÉPART EN GROUPE. 45-50 min, effort 7/10.',
            warmup: 'Échauffement 300 m : 200 NL + 100 dos, puis 4×25 m progressifs',
            blocks: [
              { name: 'Rappel technique (4×50, repos 20 s)',
                exercises: [
                  { id: 'natation', sets: 4, reps: '50 m', rest: 20, notes: 'Rattrapé / un bras en alternance' },
                ]},
              { name: 'Allure course (3×300, repos 45 s)',
                exercises: [
                  { id: 'natation', sets: 3, reps: '300 m', rest: 45, notes: 'Crawl allure COURSE visée sur 750 m · départ un peu plus vite (simule le départ groupé) puis stabilise · note le temps de chaque 300' },
                ]},
              { name: 'Eau libre — sighting (200 m continu)',
                exercises: [
                  { id: 'natation', sets: 1, reps: '200 m', rest: 30, notes: 'Tous les 8 cycles : lever les yeux (pas la tête entière) vers l\'avant pour « viser » · garde le rythme · ligne droite sans la ligne au fond (yeux fermés 3 cycles)' },
                ]},
              { name: 'Récup',
                exercises: [
                  { id: 'natation', sets: 1, reps: '100 m', rest: 0, notes: 'Dos crawlé souple' },
                ]},
            ] },
          { minWeeksToRace: -Infinity,
            label: 'J4 — Piscine · PRÉ-COMPÉT / TAPER (~1 250 m)',
            equipment: 'Le matériel de COURSE, rien de neuf : combinaison si la température de l\'eau l\'autorise (règle FFTri : oblig. < 16 °C, interdite > 24,5 °C sur sprint) · montre · lunettes déjà testées + une paire de secours',
            focus: 'J-4 → course : on ne construit plus, on affûte. Un 750 m continu à allure course comme test, puis du court rapide. Semaine de course : 600 m facile + 4×25 vite, c\'est tout. 30 min, sortir frais.',
            warmup: 'Échauffement 200 m : 100 NL + 100 dos',
            blocks: [
              { name: 'Test distance course',
                exercises: [
                  { id: 'natation', sets: 1, reps: '750 m', rest: 120, notes: 'Continu, allure course, sighting tous les 8 cycles · CHRONO = ta référence · semaine de course : remplacer par 600 m facile' },
                ]},
              { name: 'Vitesse courte (4×50, repos 45 s)',
                exercises: [
                  { id: 'natation', sets: 4, reps: '50 m', rest: 45, notes: '25 m vite / 25 m souple · semaine de course : 4×25 vite seulement' },
                ]},
              { name: 'Récup',
                exercises: [
                  { id: 'natation', sets: 1, reps: '100 m', rest: 0, notes: 'Dos crawlé souple' },
                ]},
            ] },
        ],
      },
      {
        label: 'J5 — 2ᵉ dose Pec + Dos (+ délts)',
        focus: '2ᵉ stimulation de la semaine pour le pec (machine, zéro barre) et le dos. C\'est cette séance qui porte le pec à ~18 séries/sem. Puis 20 min de course en entretien.',
        warmup: '10 min rameur Z2 + mobilité générale',
        blocks: [
          { name: 'Échauffement — Prehab (superset)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · rotation externe' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Superset A — Pec machine + dos (2ᵉ dose)',
            exercises: [
              { id: 'machine_chest_press', sets: 3, reps: '8-12',  rest: 90, notes: 'A1 · excentrique 2-3s + pause étiré · RIR 1-2 · DOUBLE PROGRESSION : 8→12 reps sur toutes les séries → puis +1 cran' },
              { id: 'db_row',              sets: 3, reps: '10-12', rest: 60, notes: 'A2 · chest-supported → zéro charge érecteurs · RIR 1-2 · double progression' },
            ]},
          { name: 'Superset B — Pec iso + délts',
            exercises: [
              { id: 'cable_crossover_high', sets: 2, reps: '12-15', rest: 45, notes: 'B1 · contraction 1s · 1 drop set sur la dernière série (pas plus)' },
              { id: 'lateral_raise',        sets: 3, reps: '12-15', rest: 45, notes: 'B2 · délts · RIR 1-2' },
            ]},
          { name: 'Finisher pec — pompes déficit (dernier levier)',
            exercises: [
              { id: 'deficit_push_up', sets: 2, reps: 'max propres', rest: 75, notes: 'Drop set mécanique : déficit → standard → genoux, sans repos · 2 tours · STOP avant les reps sales' },
            ]},
          { name: 'Transfert Hyrox (optionnel, 5 min)',
            exercises: [
              { id: 'wall_ball', sets: 2, reps: '15', rest: 45, notes: 'Garde la compétence, pas plus · ne rogne pas la récup · le vrai bloc stations arrive ~mars 2027' },
            ]},
          { name: 'Cardio entretien (20 min course)',
            exercises: [
              { id: 'course_z2', sets: 1, reps: '20 min', rest: 0, notes: 'Zone 2 · règle J+1 AU DOS · marche-course OK · swap 🔄 vélo Z2' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements complets — 5 min',
      },
    ],
  };

  // ── SEMAINE HYBRIDE — BLOC HYROX (course dédiée + vélo + muscu 3 doses) ──
  // Bascule validée par l'athlète : muscu → 3 doses (haut J1, jambes J3, léger J5),
  // course J2 (sortie longue) + course courte sous fatigue J3, vélo Z2 J5 (test dos),
  // piscine J4 (nage technique). Prépare le Hyrox Paris déc 2026. Le pec progresse
  // encore mais plus lentement — trade-off assumé.
  const HYROX_HYBRID_TEMPLATE = {
    name: '🏃 Hybride Hyrox — muscle + course + vélo',
    days: [
      {
        label: 'J1 — Pec + Triceps (+ pompes)',
        focus: 'Poussée : pec + triceps + pompes. Progression charge 8-12 reps RIR 1-2. Pec = ta priorité.',
        warmup: '5 min rameur + mobilité épaules/thoracique',
        blocks: [
          { name: 'Échauffement — Prehab (superset)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · rotation externe' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Superset A — Bench (réintroduction prudente) + triceps',
            exercises: [
              { id: 'bench_press',     sets: 4, reps: '8-10',  rest: 90, notes: 'A1 · ⚠ RÉINTRODUCTION PRUDENTE (l\'exo qui t\'a blessé) : charge LÉGÈRE, mouvement lent contrôlé, pieds au sol, omoplates serrées, RIR 3 (JAMAIS à l\'échec, PAS de 5×5). Gate = douleur J+1 ≤ 3/10 · sinon recule ou repasse en machine (swap 🔄)' },
              { id: 'tricep_pushdown', sets: 3, reps: '12-15', rest: 45, notes: 'A2 · triceps · coudes fixes · RIR 1-2' },
            ]},
          { name: 'Superset B — Pec haut + pompes',
            exercises: [
              { id: 'incline_db_press', sets: 3, reps: '8-12',       rest: 75, notes: 'B1 · haut/claviculaire du pec · RIR 1-2 · zéro barre' },
              { id: 'push_up',          sets: 3, reps: 'max propres', rest: 60, notes: 'B2 · POMPES · tempo contrôlé · genoux si besoin · pas dans la douleur épaule' },
            ]},
          { name: 'Superset C — Pec iso + triceps',
            exercises: [
              { id: 'cable_crossover_low', sets: 3, reps: '12-15', rest: 45, notes: 'C1 · fibres pec bas · 1 drop set dernière série' },
              { id: 'tricep_pushdown',     sets: 3, reps: '12-15', rest: 45, notes: 'C2 · triceps (corde) · contraction 1s' },
            ]},
          { name: 'Cardio (Z2, court)',
            exercises: [
              { id: 'rower_z2', sets: 1, reps: '15-20 min', rest: 0, notes: 'Zone 2 · base aérobie' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements pec/triceps — 3 min',
      },
      {
        label: 'J2 — Course (sortie longue Z2)',
        focus: 'Jour cardio dédié : la sortie longue de la semaine. LE moteur du chrono Hyrox. +10%/sem max, règle J+1 sur le dos.',
        warmup: '5-10 min marche/footing très lent + mobilité chevilles/hanches',
        blocks: [
          { name: 'Prehab (superset · le faire même les jours course)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · santé épaule' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Sortie longue',
            exercises: [
              { id: 'course_z2', sets: 1, reps: '45-60 min', rest: 0, notes: 'Allure Z2 conversationnelle · monte progressivement vers 8-10 km continus sur le bloc · dos J+1 = juge' },
            ]},
        ],
        finisher: '',
        cooldown: 'Retour au calme 5 min + étirements jambes',
      },
      {
        label: 'J3 — Jambes + Épaules + Circuit Hyrox',
        focus: 'Jambes + épaules, puis stations Hyrox et course sur jambes fatiguées. La grosse journée.',
        warmup: '5 min vélo/rameur + mobilité hanches/chevilles/épaules',
        blocks: [
          { name: 'Superset A — Squat (réintroduction) + épaules',
            exercises: [
              { id: 'front_squat',            sets: 4, reps: '8-10', rest: 90, notes: 'A1 · ⚠ RÉINTRODUCTION SQUAT : FRONT squat (torse vertical = bien moins de contrainte lombaire que le back squat) · charge LÉGÈRE, contrôlé, RIR 2-3 · gate douleur J+1 dos ≤ 3/10 · back squat lourd seulement plus tard si le dos reste clean · leg press en swap 🔄 si besoin' },
              { id: 'machine_shoulder_press', sets: 3, reps: '8-12', rest: 75, notes: 'A2 · épaules · remplace OHP barre · RIR 1-2 · pas de claquage' },
            ]},
          { name: 'Superset B — Hanche + délts latéraux',
            exercises: [
              { id: 'hip_thrust',    sets: 4, reps: '10-12', rest: 75, notes: 'B1 · fessiers · zéro stress dos · RIR 1-2' },
              { id: 'lateral_raise', sets: 3, reps: '12-15', rest: 45, notes: 'B2 · délts latéraux · largeur d\'épaules' },
            ]},
          { name: 'Superset C — Ischios + unilatéral',
            exercises: [
              { id: 'leg_curl',        sets: 3, reps: '12-15',    rest: 45, notes: 'C1 · ischios · assis > allongé (position étirée)' },
              { id: 'bulgarian_split', sets: 3, reps: '10/jambe', rest: 60, notes: 'C2 · unilatéral' },
            ]},
          { name: 'Circuit Hyrox 1 (superset)',
            exercises: [
              { id: 'sled_push_light', sets: 4, reps: '20m', rest: 45, notes: 'A1 · converge vers charge de course (sem 4-6) — enchaîne' },
              { id: 'wall_ball',       sets: 3, reps: '15',  rest: 45, notes: 'A2 · cible 3 m, jambes > bras' },
            ]},
          { name: 'Circuit Hyrox 2 (superset)',
            exercises: [
              { id: 'kb_swing',      sets: 3, reps: '15',  rest: 45, notes: 'B1 · hip hinge propre' },
              { id: 'sandbag_carry', sets: 3, reps: '40m', rest: 60, notes: 'B2 · ⚠ charge le dos → règle J+1 dédiée · station non-swappable en compét, teste tôt' },
            ]},
          { name: 'Course courte SOUS FATIGUE (compromised)',
            exercises: [
              { id: 'course_z2', sets: 1, reps: '10-15 min', rest: 0, notes: 'Courir juste après les stations, jambes cramées · LA compétence Hyrox · allure contrôlée → allure course sur le bloc' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements complets — 5 min',
      },
      {
        label: 'J4 — Piscine (nage technique + récup)',
        focus: 'Récup active + base natation (prépa tri) + mobilité épaules/thorax. Jour FACILE (4-5/10). Alterne Semaine A/B.',
        warmup: 'Échauffement 5-8 min : 100 m nage libre souple + 50 m dos crawlé + 2×25 m brasse jambes (planche)',
        blocks: [
          { name: 'Semaine A — Aérobie continue (Z2)',
            exercises: [
              { id: 'natation', sets: 4, reps: '100 m', rest: 30, notes: 'Dos crawlé — ouverture pec, zéro compression · repos 30s' },
              { id: 'natation', sets: 4, reps: '50 m',  rest: 20, notes: 'Brasse contrôlée · conversation possible' },
            ]},
          { name: 'Semaine B — Technique + fractionné doux (alternance)',
            exercises: [
              { id: 'natation', sets: 6, reps: '50 m', rest: 20, notes: 'Nage libre souple · focus glisse/allongement' },
              { id: 'natation', sets: 4, reps: '25 m', rest: 30, notes: 'Dos ~Z3 bas · puis 100 m brasse lente' },
            ]},
        ],
        finisher: '',
        cooldown: 'Retour au calme + mobilité pec au mur. CRAWL modéré si épaule sensible · JAMAIS de papillon.',
      },
      {
        label: 'J5 — Dos + Biceps (+ tractions) + Vélo Z2',
        focus: 'Tirage : dos + biceps + tractions, puis vélo Z2 (TEST DOS, position relevée). Vélo d\'appart en salle en attendant ton vélo.',
        warmup: '5 min rameur + mobilité épaules',
        blocks: [
          { name: 'Échauffement — Prehab (superset)',
            exercises: [
              { id: 'face_pull',       sets: 3, reps: '15', rest: 45, notes: 'A1 · rotation externe' },
              { id: 'band_pull_apart', sets: 3, reps: '20', rest: 30, notes: 'A2 · omoplates' },
            ]},
          { name: 'Superset A — Tractions + biceps',
            exercises: [
              { id: 'pull_ups',   sets: 4, reps: 'max',   rest: 90, notes: 'A1 · TRACTIONS · assisté élastique si besoin · excentrique contrôlé · pas de balancier' },
              { id: 'bicep_curl', sets: 3, reps: '10-12', rest: 45, notes: 'A2 · biceps · RIR 1-2' },
            ]},
          { name: 'Superset B — Tirage horizontal + biceps',
            exercises: [
              { id: 'seated_row',  sets: 4, reps: '10-12', rest: 60, notes: 'B1 · dos épais · RIR 1-2 · double progression' },
              { id: 'hammer_curl', sets: 3, reps: '12',    rest: 45, notes: 'B2 · biceps/brachial · prise marteau' },
            ]},
          { name: 'Superset C — Dos largeur + arrière épaule',
            exercises: [
              { id: 'lat_pulldown', sets: 3, reps: '10-12', rest: 60, notes: 'C1 · prise large · pause étiré en bas' },
              { id: 'face_pull',    sets: 3, reps: '20',    rest: 45, notes: 'C2 · arrière épaule · RIR 2' },
            ]},
          { name: 'Vélo Z2 — test dos (position relevée)',
            exercises: [
              { id: 'velo_z2', sets: 1, reps: '30-45 min', rest: 0, notes: 'Vélo d\'appart salle / home trainer · buste HAUT · Z2 · règle J+1 dos = données pour la décision IM · bike fit avant achat' },
            ]},
        ],
        finisher: '',
        cooldown: 'Étirements dos/biceps — 3 min',
      },
    ],
  };

  // Phases natation tri-sprint, partagées avec le plan triathlon (muscu-triathlon.js)
  function getSwimVariants() { return MUSCLE_CARDIO_TEMPLATE.days.find(d => d.variants).variants; }

  function getTemplate(daysPerWeek, goal) {
    // 'muscle' (DÉFAUT depuis 2026-09-14, fenêtre muscle → ~fév 2027) → MUSCLE_CARDIO_TEMPLATE.
    // 'hybrid' → semaine hybride bloc spécifique Hyrox (course dédiée + stations), ~mars 2027.
    // 'hyrox' / 'hypertrophy' → templates classiques avec barre lourde.
    // 'triathlon' (DÉFAUT depuis 2026-11-23) → muscu-triathlon.js
    if (goal === 'triathlon' && typeof MuscuTriathlon !== 'undefined') return MuscuTriathlon.TEMPLATE;
    if (goal === 'hybrid') return HYROX_HYBRID_TEMPLATE;
    if (goal === 'hyrox' || goal === 'hypertrophy') return TEMPLATES[daysPerWeek] || TEMPLATES[4];
    return MUSCLE_CARDIO_TEMPLATE;
  }

  // ── Finisher block (auto-injected end of each day) ───────────
  // Travail poignet/avant-bras uniquement (~5 min). Abdos = programme séparé quotidien.
  const FINISHER_BLOCK = {
    blockName: '🔥 Finisher Poignet + Avant-bras',
    exercises: [
      { id: 'farmers_carry', sets: 2, reps: '30m', rest: 30, notes: 'Grip max, race weight ou +4kg' },
      { id: 'wrist_curl',    sets: 2, reps: 15,    rest: 30, notes: 'Avant-bras, mouvement lent et contrôlé' },
      { id: 'dead_hang',     sets: 2, reps: '30s', rest: 45, notes: 'Grip statique — fin de séance' },
    ],
  };

  function getFinisherBlock() { return FINISHER_BLOCK; }

  // Bump when templates change so saved plans auto-regenerate on load.
  // v2 (2026-05-29) : add Focus Pec Bas blocks to push days (4j + 5j templates)
  // v3 (2026-07-02) : rewrite 5j template as Hybrid Hyrox + Muscle — each muscle
  //   hit 2×/week, force ranges (5×5) + hypertrophy ranges (8-12), Hyrox spé
  //   preserved on J3 (sled, wall balls) + J5 (sandbag, BBJ, thruster, KB).
  // v4 (2026-07-02) : remove all dips (weighted_dips) from templates —
  //   painful for athlete. Replaced by extra decline_bench + decline_db_press
  //   volume, plus an added cable_crossover_high block on J4.
  // v5 (2026-07-03) : coach-driven refactor for pec "roundness" hypertrophy
  //   - J4 rewritten as "Push+Pull Volume — Focus Haut du Pec" : incline
  //     compound (4×8) + incline DB volume (4×10) + decline maintenance +
  //     cable iso. Balanced haut/moyen/bas of the pec.
  //   - J3 Hyrox stations : sled 4×25m → 3×25m, wall balls 3×20 → 2×15,
  //     calf raise 3 → 4 series (extra hypertrophy). Athlete already runs
  //     2-3×/week outside, no need to double up cardio in muscu.
  //   - J5 Hyrox circuit : 3 rounds → 2 rounds, tabata finisher removed.
  //     Same reasoning (cardio done outside).
  // v6 (2026-07-16) : add RECOVERY_TEMPLATE (goal='recovery') — programme
  //   « zéro barre lourde » (bench + deadlift sortis) validé avec l'athlète.
  // v7 (2026-07-17) : ce programme devient le DÉFAUT (objectif 'hybrid'), renommé
  //   « Hybride Muscle + Cardio (sans barre lourde) » (RECOVERY_TEMPLATE →
  //   MUSCLE_CARDIO_TEMPLATE). L'ancien hybride lourd (bench 5×5) n'est plus servi
  //   que pour 'hyrox' / 'hypertrophy'. Bump force la régén des plans sauvegardés.
  // v8 (2026-07-17) : révision après double second-avis (Fable + contre-analyse).
  //   - Pec & dos passent à 2×/sem : J5 reçoit un bloc pec HAUT (incline DB + câble
  //     haut, claviculaire absent de J1) + tirage dos (seated row). Wall balls
  //     retirées de J5.
  //   - Tempo : plus de 3-0-1-0 rigide partout. Excentrique contrôlé 2-3s + pause
  //     position étirée UNIQUEMENT sur chest press & lat pulldown ; charge/reps
  //     libres ailleurs (le tempo lent ne construit pas de muscle — Schoenfeld 2015).
  //   - Machine/câble = colonne du push, pompes déficit en complément (pas l'inverse).
  //   - Ajout élévations latérales (délts) à J1. Cardio J5 → course progressive
  //     (transfert Hyrox) avec garde-fou douleur J+1 sur le dos.
  // v9 (2026-07-17) : notes de progression corrigées — la surcharge progressive
  //   (reps → petite charge) vaut sur TOUT le haut du corps en machine/câble, pas
  //   seulement les jambes ; seule la barre lourde reste proscrite. Retire le reste
  //   d'ancien cadrage « leg press = seul exo qui monte ».
  // v10 (2026-07-17) : intégration fonctionnel Hyrox + protocole piscine (Fable).
  //   - J5 en 2 blocs : A muscu (pec haut + dos) PUIS B circuit Hyrox (sled/wall
  //     balls/KB/sandbag), finisher course = fatigue composée.
  //   - J3 : wall balls 2×15 optionnelles avant la course (courir sur quadris fatigués).
  //   - J4 piscine structurée : échauffement + Semaine A (aérobie) / Semaine B
  //     (technique) + retour au calme mobilité. Nouvel exo 'natation'.
  // v11 (2026-07-20) : feedback séance — supersets de 2 EXOS MAX (l'app rendait un
  //   bloc de 5 exos comme un superset de 5). Tous les blocs muscu réorganisés en
  //   paires. Emphase RIR 1-2 (près de l'échec) — la vraie raison du « pas fatigué »
  //   n'est pas la durée mais l'arrêt trop loin de l'échec. Cardio 15→20 min,
  //   finishers AMRAP ajoutés.
  // v12 (2026-07-20) : pec trop léger (ressenti) → techniques d'intensité (charge
  //   basse, sensation haute) : drop sets sur chest press / incliné / câbles,
  //   burnout pompes (drop set mécanique déficit→standard→genoux). Volume pec
  //   ~12→~19 séries/sem. Sans nouveaux exos.
  // v13 (2026-07-20) : recadrage Fable — la fondation = charge MODÉRÉE 8-15 reps
  //   RIR 1-2 + DOUBLE PROGRESSION (reps → charge par petits paliers), pas les
  //   burnouts. Drop sets retirés des gros exos (chest press, incliné, leg press),
  //   gardés sur 2-3 finishers max. Reps passées en fourchettes 8-12 / 12-15.
  //   Deload −40% toutes les 6 sem (au lieu de 4) : tendons + lents que le muscle.
  // v14 (2026-07-20) : objectif Ironman 2027 acté. Nouvel exo 'velo_z2' (Vélo Zone 2,
  //   position relevée, test dos) — apparaît en alternative de swap sur les finishers
  //   cardio. Note sur le finisher J3 : swap vélo dès septembre. Phase muscle actuelle
  //   inchangée (= la « phase muscle » du rétro-planning jusqu'à décembre).
  // v15 (2026-07-20) : bascule DÉFAUT en HYROX_HYBRID_TEMPLATE (semaine hybride bloc
  //   Hyrox : J1 muscu haut, J2 course longue, J3 jambes+stations+course courte, J4
  //   piscine technique, J5 muscu léger + vélo Z2). goal='hybrid' → hybride Hyrox ;
  //   nouveau goal='muscle' → l'ancien MUSCLE_CARDIO_TEMPLATE (muscle-primary) conservé.
  // v16 (2026-07-25) : split préféré de l'athlète dans HYROX_HYBRID — J1 Pec+Triceps
  //   (+ pompes), J3 Jambes+Épaules (+ circuit Hyrox), J5 Dos+Biceps (+ tractions)
  //   + vélo. Ajout tricep_pushdown, bicep_curl, hammer_curl, push_up, pull_ups.
  //   Trade-off : pec & dos repassent à 1×/sem (split classique).
  // v17 (2026-07-27) : réintroduction PRUDENTE de la barre (choix athlète, clinicien
  //   OK) — bench_press léger/contrôlé RIR 3 en A1 de J1, front_squat léger en A1 de
  //   J3. Garde-fou dur = douleur J+1 ≤ 3/10 · machine chest press / leg press restent
  //   en swap. « Pas de LOURD (5×5) » tient toujours ; on réintroduit le pattern léger.
  // v18 (2026-09-14) : progression corrigée — (1) double progression réelle sur les
  //   fourchettes '8-12' (toutes séries au haut → charge ↑, sinon même charge et on
  //   gagne des reps) au lieu de +2.5 kg systématique ; (2) deload −40 % (au lieu de
  //   −30 %) et PRIORITAIRE sur la suggestion en séance ; (3) badge DELOAD aligné sur
  //   la vraie règle (mod 6) via isDeloadWeek().
  // v19 (2026-09-14) : Hyrox déc 2026 abandonné, prochaine échéance ≈ juin 2027 →
  //   FENÊTRE MUSCLE jusqu'à ~fév 2027. MUSCLE_CARDIO_TEMPLATE réécrit sur le split
  //   préféré (Pec+Tri / Dos+Bi / Jambes+Épaules / Piscine / 2ᵉ dose haut), bench +
  //   front squat légers portés depuis l'hybride, pec ≈ 18 séries/sem, cardio en
  //   entretien (stations Hyrox retirées). goal 'muscle' = nouveau DÉFAUT ; 'hybrid'
  //   conservé pour le bloc spécifique (~mars 2027). Phases calées sur la date de
  //   course (settings.raceDate) via getPhaseForRace().
  // v20 (2026-09-14) : PLAN PISCINE progressif (athlète : 1 000 m crawl/dos, zéro
  //   technique). J4 porte des `variants` par semaines avant course (resolveDay) :
  //   >28 technique ~1 500 m · 17-28 aérobie ~1 900 m · 5-16 spécifique 750 m +
  //   sighting · ≤4 pré-compét/taper. Nouvel exo 'natation_technique' (post-muscu
  //   20-25 min, swap 🔄 des cardios de fin de séance) pour l'option « muscu + piscine ».
  // v21 (2026-09-22) : retour terrain 1ʳᵉ séance piscine — 4×50 respiration 3 temps
  //   et 6×100 infaisables. Diagnostic : bilatérale = exo de confirmé, et 50/100 m
  //   trop longs pour tenir une consigne technique. Phase 1 scindée : 1a FONDATIONS
  //   (tout en 25 m, repos 30 s, respiration 2 temps du côté préféré, souffle au bord,
  //   pull buoy large, ~1 000 m) puis 1b (l'ancienne, à partir de J-34 sem / quand le
  //   critère passe). Le cardio n'est pas le facteur limitant (1 000 m tenus).
  // v22 (2026-09-22) : séance B « piscine continu » (natation_continu) — tuba +
  //   pull buoy, 300 m d'un bloc +50 m/sem puis 4×50 sans tuba. Répond au besoin
  //   « progresser sans m'arrêter tout le temps » : A construit le geste (25 m),
  //   B l'installe en continu. Swappable sur les cardios de fin de séance.
  // v23 (2026-09-22) : retour terrain « je n'arrive pas à battre des jambes ».
  //   Reframe : jambes ≈ 10 % de la propulsion et flottent en combinaison → rôle =
  //   horizontalité, pas propulsion. Battements planche → battements SUR LE CÔTÉ
  //   avec PALMES COURTES (chevilles raides course/vélo), depuis la hanche, chevilles
  //   relâchées. Palmes ajoutées au matériel, pull buoy assumé.
  // v24 (2026-09-22) : intégration de l'avis expert natation.
  //   - Jambes : raisonnement corrigé (TRAÎNÉE, pas propulsion) — battement léger
  //     2 temps entretenu, mobilité cheville 3 min/j, pull buoy DOSÉ (≥ moitié des
  //     nages sans), zéro série à la planche.
  //   - Chrono ajouté : temps + coups (SWOLF) ; le compte seul se triche en planant.
  //   - Tuba : plafond 30-40 % du volume + risque nuque/trapèzes (zone douloureuse)
  //     et nage « à plat » → regard au fond, 1ᵉʳ outil à réduire si J+1 tire.
  //   - Respiration : 2 temps gardée, alternance PAR LONGUEUR pour l'aptitude 2 côtés.
  //   - Critère de passage 1a→1b : + coups stables (écart ≤ 2) + effort ≤ 5/10.
  //   - Alertes épaule : entrée de main hors axe, douleur retour aérien, pas de nage
  //     le jour d'une séance pec/épaules.
  //   - Eau libre : 3-4 sorties en combinaison + simulation de départ en groupe.
  // v25 (2026-09-23) : 3 bugs vus sur la carte piscine en semaine de deload.
  //   (1) le deload s'appliquait à la piscine et Math.max(2, sets-1) transformait le
  //   1×100 m de récup en 2×100 m → deload désormais ignoré sur tout exo `pool`, et
  //   plus jamais de hausse de séries ; (2) bloc souffle en '5 m' au lieu de '5 s' ;
  //   (3) prescriptions matériel passées en MAJUSCULES (la pastille les détecte).
  // v26 (2026-09-23) : incohérence signalée — le TUBA était prescrit dans le bloc
  //   RESPIRATION (avec un tuba on ne respire pas sur le côté : l'exo s'annule).
  //   Tuba retiré du bloc respiration, déplacé sur le 1ᵉʳ 50 m de nage libre
  //   (travail de position pure), les 2 autres 50 sans.
  // v27 (2026-09-23) : TUBA ABANDONNÉ (arbitrage athlète, avis d'un pair).
  //   (1) son facteur limitant EST la respiration, le tuba supprime la compétence à
  //   acquérir ; (2) il charge nuque/trapèzes = sa zone douloureuse (risque déjà
  //   signalé par l'expert) ; (3) il tient déjà 1 000 m en continu, donc il n'en a
  //   pas besoin pour faire du volume continu. Séance B reformulée sans tuba.
  //   Matériel = pull kick (acheté) + chrono ; palmes courtes optionnelles.
  // v28 (2026-11-23) : objectif 'triathlon' (muscu-triathlon.js), nouveau défaut.
  // v29 (2026-11-23) : retour d'expert triathlon (haut B sans pec, piscine sur critère,
  //   respiration 2 temps partout).
  // v30 (2026-11-23) : jours choisis par l'athlète (jambes lun, pec mar, piscine mer, dos ven).
  // v31 : course lundi + mardi, piscine mercredi + dimanche, vélo long samedi.
  const TEMPLATES_VERSION = 32;
  function getTemplatesVersion() { return TEMPLATES_VERSION; }

  // ── 7-day rotating ABS program ───────────────────────────────
  // Format: circuit 3 rounds, ~8-10 min. Progresses by week phase.
  // Day index 0=Mon, 1=Tue, ... 6=Sun
  // Static-hold exercises capped at 60s even in Force phase
  // (expert: au-delà de 60s = endurance posturale, pas force)
  const STATIC_HOLD_IDS = new Set(['plank','hollow_hold','side_plank','copenhagen_plank']);
  const STATIC_CAP_SEC = 60;

  // 4 working days + 3 rest days (Tue/Thu récup, Sun full OFF)
  const ABS_PROGRAM = [
    {
      day: 0, theme: 'Lower abs + 🛞 Roulette',
      focus: 'Bas du ventre, transverse, anti-extension — intensif',
      format: '4 tours · 10s repos entre exos · 45s entre tours · ~10 min',
      rounds: 4,
      exercises: [
        { id: 'ab_wheel',           work: { reps: 10, scale: { reps: 6 } }, rest: 10, notes: '🛞 Genoux, amplitude max, dos NEUTRE' },
        { id: 'hanging_leg_raise',  work: { reps: 12, scale: { reps: 8 } }, rest: 10, notes: 'Rouler le bassin en haut, pas de balancier' },
        { id: 'flutter_kicks',      work: { sec: 40 }, rest: 10, notes: 'Bas du dos PLAQUÉ, jambes ~20cm sol' },
        { id: 'plank',              work: { sec: 60 }, rest: 45, notes: 'Gainage strict — fin de tour' },
      ],
    },
    {
      day: 1, rest: true, kind: 'récup',
      theme: 'Repos abdo — récup',
      focus: 'Pas de session abdo aujourd\'hui · récup active facultative (5 min dead bug + plank doux)',
      tip: 'Mobilité hanches/bassin si l\'envie y est. Sinon repos complet.',
    },
    {
      day: 2, theme: 'Obliques + Hollow',
      focus: 'Anti-rotation, copenhagen, hollow gym',
      format: '4 tours · 10s repos · 45s entre tours · ~10 min',
      rounds: 4,
      exercises: [
        { id: 'pallof_press',       work: { reps: 12, perSide: true }, rest: 10, notes: 'Résister à la rotation — tenir 2s bras tendus' },
        { id: 'side_plank',         work: { sec: 40, perSide: true }, rest: 10, notes: 'Par côté · hanches HAUTES, ligne droite' },
        { id: 'copenhagen_plank',   work: { sec: 25, perSide: true, scale: { id: 'side_plank', sec: 35, perSide: true } }, rest: 10, notes: 'Par côté · INTRODUIRE en sem 3+ — sinon scale side plank' },
        { id: 'hollow_hold',        work: { sec: 40, scale: { sec: 25 } }, rest: 45, notes: 'Bas du dos PLAQUÉ — fin de tour' },
      ],
    },
    {
      day: 3, rest: true, kind: 'récup',
      theme: 'Repos abdo — récup',
      focus: 'Pas de session abdo aujourd\'hui · facultatif : 5 min dead bug + bird dog en douceur',
      tip: 'La récup fait partie du programme. Profite.',
    },
    {
      day: 4, theme: 'Dynamic AMRAP 10 min',
      focus: 'Endurance core + cardio · conditionnement Hyrox',
      format: 'AMRAP 10 min — enchaîner sans repos, compter les tours',
      rounds: 'AMRAP',
      duration: 600,
      exercises: [
        { id: 'mountain_climber',   work: { reps: 40 }, rest: 0, notes: '20 par jambe · rapide mais hanches stables' },
        { id: 'v_up',               work: { reps: 12 }, rest: 0, notes: 'Toucher pieds' },
        { id: 'flutter_kicks',      work: { sec: 30 }, rest: 0, notes: 'Bas du dos plaqué' },
        { id: 'bicycle_crunch',     work: { reps: 24 }, rest: 0, notes: 'Coude → genou opposé' },
        { id: 'plank',              work: { sec: 30 }, rest: 0, notes: 'Reset core — fin du tour' },
      ],
    },
    {
      day: 5, theme: 'Anti-extension lourd + Roulette',
      focus: 'Roulette intense, plank lesté, hanging strict',
      format: '4 tours · 10s repos · 45s entre tours · ~10 min',
      rounds: 4,
      exercises: [
        { id: 'ab_wheel',           work: { reps: 12, scale: { reps: 8 } }, rest: 10, notes: '🛞 Pleine amplitude, contrôle parfait' },
        { id: 'hollow_hold',        work: { sec: 45 }, rest: 10, notes: 'Bas du dos plaqué — ne pas céder' },
        { id: 'plank',              work: { sec: 60 }, rest: 10, notes: 'Plank lesté (sac, plaque) si possible — CAP 60s' },
        { id: 'hanging_leg_raise',  work: { reps: 10 }, rest: 45, notes: 'STRICT · zéro balancier — fin de tour' },
      ],
    },
    {
      day: 6, rest: true, kind: 'off_total',
      theme: 'OFF TOTAL',
      focus: 'Jour de repos complet · zéro abdos · récupère.',
      tip: 'Sommeil, hydratation, repas costauds. C\'est ici qu\'on construit.',
    },
  ];

  /**
   * Get the abs session for a given date + week number.
   * Progresses reps/duration based on weekNum phase.
   */
  function getAbsSession(date, weekNum) {
    const d = date ? new Date(date) : new Date();
    // JS: Sun=0, Mon=1, ..., Sat=6. We want Mon=0 ... Sun=6.
    const dayIdx = (d.getDay() + 6) % 7;
    const base = ABS_PROGRAM[dayIdx];
    const phase = _getAbsPhase(weekNum || 1);

    // Rest day → return rest info
    if (base.rest) {
      return {
        dayIdx,
        dayLabel: ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'][dayIdx],
        rest: true,
        kind: base.kind,             // 'récup' | 'off_total'
        theme: base.theme,
        focus: base.focus,
        tip: base.tip || '',
        phase: phase.label,
        date: d.toISOString().slice(0, 10),
        exercises: [],
      };
    }

    const exercises = base.exercises.map(ex => {
      const info = getById(ex.id);
      const work = _progressAbsWork(ex.work, phase, ex.id);
      return {
        exerciseId: ex.id,
        name: info ? info.name : ex.id,
        category: info ? info.category : 'core',
        videoUrl: info ? info.videoUrl : null,
        work,
        rest: ex.rest,
        notes: ex.notes || '',
      };
    });

    return {
      dayIdx,
      dayLabel: ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'][dayIdx],
      theme: base.theme,
      focus: base.focus,
      format: base.format,
      rounds: base.rounds,
      duration: base.duration || null,
      phase: phase.label,
      exercises,
      date: d.toISOString().slice(0, 10),
    };
  }

  function _getAbsPhase(weekNum) {
    if (weekNum <= 2) return { label: 'Adaptation', repMul: 1.0, secMul: 1.0 };
    if (weekNum <= 5) return { label: 'Construction', repMul: 1.2, secMul: 1.15 };
    if (weekNum <= 8) return { label: 'Force', repMul: 1.4, secMul: 1.3 };
    return { label: 'Maintenance avancée', repMul: 1.5, secMul: 1.4 };
  }

  function _progressAbsWork(work, phase, exerciseId) {
    const result = { ...work };
    if (typeof work.reps === 'number') {
      result.reps = Math.round(work.reps * phase.repMul);
    }
    if (typeof work.sec === 'number') {
      let sec = Math.round(work.sec * phase.secMul / 5) * 5; // round to 5s
      // Expert cap: static holds cap at 60s (au-delà = endurance posturale, pas force)
      if (exerciseId && STATIC_HOLD_IDS.has(exerciseId)) {
        sec = Math.min(sec, STATIC_CAP_SEC);
      }
      result.sec = sec;
    }
    return result;
  }

  /**
   * Generate a week plan based on profile, week number, and past performance
   */
  // ── Phases calées sur la date de course (settings.raceDate, approx. OK) ──
  // > 16 sem : fenêtre muscle · 5-16 : bloc spécifique · 2-4 : pré-compét · ≤ 1 : taper.
  function getPhaseForRace(raceDate) {
    if (!raceDate) return null;
    const ms = new Date(raceDate).getTime() - Date.now();
    if (isNaN(ms)) return null;
    const weeks = Math.ceil(ms / (7 * 86400000));
    let label, hint;
    if (weeks < 0)        { label = 'Post-course';       hint = 'Transition — retour fenêtre muscle'; }
    else if (weeks <= 1)  { label = 'Taper';             hint = 'Volume −50 %, intensité gardée, zéro nouveauté'; }
    else if (weeks <= 4)  { label = 'Pré-compétition';   hint = 'Spécifique à fond, muscu en maintien (2 doses)'; }
    else if (weeks <= 16) { label = 'Bloc spécifique';   hint = 'Basculer l\'objectif sur 🏃 Hybride (stations + course ↑)'; }
    else                  { label = 'Fenêtre muscle';    hint = 'Pec à fond, cardio en entretien — ne pas démoter trop tôt'; }
    return { weeks, label, hint };
  }

  // Un jour de template peut porter des `variants` (triées par minWeeksToRace
  // décroissant) : on sert la 1ʳᵉ dont weeksToRace > minWeeksToRace. Sert au plan
  // piscine progressif (technique → aérobie → spécifique → taper).
  function resolveDay(day, ctx) {
    if (!day.variants || !day.variants.length) return day;
    const w = ctx && typeof ctx.weeksToRace === 'number' ? ctx.weeksToRace : Infinity;
    const v = day.variants.find(x => w > (x.minWeeksToRace == null ? -Infinity : x.minWeeksToRace))
      || day.variants[day.variants.length - 1];
    const out = Object.assign({}, day, v);
    delete out.variants;
    return out;
  }

  function _raceCtx() {
    const settings = (typeof MuscuStorage !== 'undefined' && MuscuStorage.getSettings)
      ? MuscuStorage.getSettings() : {};
    const phase = getPhaseForRace(settings.raceDate || '2027-06-15');
    return { weeksToRace: phase ? phase.weeks : Infinity, phase: phase ? phase.label : null };
  }

  function _isCustomProgram(template) {
    return template === MUSCLE_CARDIO_TEMPLATE || template === HYROX_HYBRID_TEMPLATE
      || (typeof MuscuTriathlon !== 'undefined' && template === MuscuTriathlon.TEMPLATE);
  }

  // Deload toutes les 6 sem sur nos programmes (tendons s'adaptent plus lentement
  // que le muscle) ; toutes les 4 sem sur les templates classiques avec barre.
  // Source unique de vérité : dashboard (badge) + generateWeekPlan.
  function isDeloadWeek(weekNum, goal) {
    // Triathlon : la muscu se décharge avec le cardio (semaines allégées + affûtage)
    if (goal === 'triathlon' && typeof MuscuTriathlon !== 'undefined') return MuscuTriathlon.isCutWeek();
    const template = getTemplate(4, goal);
    const deloadEvery = _isCustomProgram(template) ? 6 : 4;
    return weekNum > 1 && weekNum % deloadEvery === 0;
  }

  function generateWeekPlan(profile, weekNum) {
    const template = getTemplate(profile.daysPerWeek || 4, profile.goal);
    const isCustomProgram = _isCustomProgram(template);
    const isDeload = isDeloadWeek(weekNum, profile.goal);
    const prs = MuscuStorage.getPRs();
    const raceCtx = _raceCtx();

    // Finisher toggle (default ON) — désactivé sur le programme Muscle+Cardio :
    // le finisher poignet/grip quotidien recréerait la surcharge cachée à éviter
    // (prehab déjà intégré 1×/jour dans le template).
    const settings = (typeof MuscuStorage !== 'undefined' && MuscuStorage.getSettings)
      ? MuscuStorage.getSettings() : {};
    const finisherEnabled = (settings.finisherEnabled !== false) && !isCustomProgram;

    const plan = {
      week: weekNum,
      isDeload,
      templateName: template.name,
      triathlonKey: (profile.goal === 'triathlon' && typeof MuscuTriathlon !== 'undefined') ? MuscuTriathlon.getState().key : null,
      templatesVersion: TEMPLATES_VERSION,
      generatedAt: new Date().toISOString(),
      days: template.days.map((rawDay, dayIndex) => {
        const day = resolveDay(rawDay, raceCtx);
        const exercises = [];
        (day.blocks || []).forEach(block => {
          block.exercises.forEach(exDef => {
            const info = getById(exDef.id);
            const pr = prs[exDef.id];
            // Deload : jamais sur la piscine (une séance technique ne se « déloade »
            // pas), et jamais à la hausse — Math.max(2, …) transformait un 1×100 m
            // de récup en 2×100 m.
            const deloadHere = isDeload && !(info && info.equipment === 'pool');
            let suggestedWeight = null;
            if (pr && pr.history && pr.history.length > 0) {
              const avg = pr.history.slice(-3).reduce((s, e) => s + e.weight, 0) / Math.min(3, pr.history.length);
              suggestedWeight = Math.round(avg / 2.5) * 2.5;
            }
            // Deload −40 % (doctrine v13) — la suggestion en séance applique le même facteur
            if (deloadHere && suggestedWeight) suggestedWeight = Math.round(suggestedWeight * 0.6 / 2.5) * 2.5;

            exercises.push({
              exerciseId: exDef.id,
              name: info ? info.name : exDef.id,
              category: info ? info.category : 'functional',
              sets: deloadHere ? Math.max(1, exDef.sets - 1) : exDef.sets,
              reps: exDef.reps,
              suggestedWeight,
              restSec: exDef.rest || 60,
              notes: exDef.notes || '',
              blockName: block.name,
              isDeload: deloadHere,
            });
          });
        });

        // Inject finisher (poignet/avant-bras + abdos) at end of each day
        if (finisherEnabled) {
          FINISHER_BLOCK.exercises.forEach(exDef => {
            const info = getById(exDef.id);
            exercises.push({
              exerciseId: exDef.id,
              name: info ? info.name : exDef.id,
              category: info ? info.category : 'core',
              sets: isDeload ? Math.max(1, exDef.sets - 1) : exDef.sets,
              reps: exDef.reps,
              suggestedWeight: null,
              restSec: exDef.rest || 45,
              notes: exDef.notes || '',
              blockName: FINISHER_BLOCK.blockName,
              isFinisher: true,
              isDeload,
            });
          });
        }

        return {
          dayIndex,
          label: day.label,
          focus: day.focus,
          warmup: day.warmup || '',
          equipment: day.equipment || '',
          finisher: day.finisher || '',
          cooldown: day.cooldown || '',
          exercises,
          status: 'pending',
        };
      }),
    };
    if (plan.triathlonKey) {
      const planned = MuscuTriathlon.plannedIdx();
      plan.days.forEach(d => { if (!planned.has(d.dayIndex)) d.status = 'skipped'; });
    }
    return plan;
  }

  function _pickExercises(pool, count, preferred) {
    const result = [];
    for (const prefId of preferred) {
      if (result.length >= count) break;
      const ex = pool.find(e => e.id === prefId);
      if (ex) result.push(ex);
    }
    const remaining = pool.filter(e => !result.includes(e));
    while (result.length < count && remaining.length > 0) {
      const idx = Math.floor(Math.random() * remaining.length);
      result.push(remaining.splice(idx, 1)[0]);
    }
    return result;
  }

  function _prescribe(exercise, weekNum, isDeload, prs, objectives, recentSessions, dayFocus) {
    const pr = prs[exercise.id];
    const obj = objectives[exercise.id];

    let sets, reps, restSec;
    const isForce = dayFocus.toLowerCase().includes('force');
    const isVolume = dayFocus.toLowerCase().includes('volume') || dayFocus.toLowerCase().includes('endurance');
    const isExplosive = dayFocus.toLowerCase().includes('puissance') || dayFocus.toLowerCase().includes('explosif') || dayFocus.toLowerCase().includes('hyrox');

    if (exercise.category === 'core') {
      sets = 3;
      reps = (exercise.id === 'plank' || exercise.id === 'side_plank') ? '30-45s' : 12;
      restSec = 45;
    } else if (exercise.category === 'explosive') {
      sets = isExplosive ? 4 : 3;
      if (exercise.id === 'farmers_carry') reps = '30m';
      else if (exercise.id === 'burpee') reps = 10;
      else if (exercise.id === 'battle_ropes') reps = '30s';
      else if (exercise.id === 'dead_hang') reps = '30s';
      else reps = 8;
      restSec = 60;
    } else if (isForce) {
      sets = 4; reps = 6; restSec = 120;
    } else if (isVolume) {
      sets = 3; reps = 12; restSec = 60;
    } else {
      sets = 3; reps = 10; restSec = 90;
    }

    // Progressive overload: suggest weight based on history
    let suggestedWeight = null;
    if (pr && pr.history && pr.history.length > 0) {
      const lastEntries = pr.history.slice(-3);
      const avgWeight = lastEntries.reduce((s, e) => s + e.weight, 0) / lastEntries.length;

      // Check last session RPE for this exercise
      let lastRpe = null;
      for (const sess of recentSessions.slice().reverse()) {
        const exData = (sess.exercises || []).find(e => e.exerciseId === exercise.id);
        if (exData && exData.rpe) { lastRpe = exData.rpe; break; }
      }

      if (isForce) {
        // RPE-based progression
        if (lastRpe && lastRpe <= 6) {
          suggestedWeight = Math.round((avgWeight * 1.05) / 2.5) * 2.5; // +5%
        } else if (lastRpe && lastRpe <= 8) {
          suggestedWeight = Math.round((avgWeight * 1.025) / 2.5) * 2.5; // +2.5%
        } else if (lastRpe && lastRpe >= 9) {
          suggestedWeight = Math.round((avgWeight * 0.95) / 2.5) * 2.5; // -5%
        } else {
          suggestedWeight = Math.round(avgWeight / 2.5) * 2.5;
        }
      } else {
        suggestedWeight = Math.round(avgWeight / 2.5) * 2.5;
      }
    }

    // Don't exceed objective
    if (obj && obj.targetWeight && suggestedWeight) {
      suggestedWeight = Math.min(suggestedWeight, obj.targetWeight);
    }

    // Deload
    if (isDeload) {
      sets = Math.max(2, sets - 1);
      if (typeof reps === 'number') reps = Math.max(6, reps - 2);
      if (suggestedWeight) suggestedWeight = Math.round(suggestedWeight * 0.7 / 2.5) * 2.5;
    }

    const weekProgression = _getWeekProgression(weekNum);

    return { sets, reps, restSec, suggestedWeight, weekProgression, isDeload };
  }

  function _getWeekProgression(weekNum) {
    if (weekNum <= 4) return { phase: 'Adaptation', intensityPct: 70, note: 'Charges légères, focus technique' };
    if (weekNum <= 8) return { phase: 'Construction', intensityPct: 75, note: 'Augmentation progressive' };
    if (weekNum <= 12) return { phase: 'Force', intensityPct: 80, note: 'Charges modérées-lourdes' };
    if (weekNum <= 16) return { phase: 'Intensification', intensityPct: 85, note: 'Charges lourdes, volume réduit' };
    return { phase: 'Peak', intensityPct: 85, note: 'Maintien des acquis' };
  }

  // ── Hyrox relevance descriptions ─────────────────────────
  const HYROX_STATIONS = {
    sled_push:      'Sled Push (152m)',
    sled_pull:      'Sled Pull (152m)',
    burpees:        'Burpee Broad Jumps (80m)',
    rowing:         'Rameur (1000m)',
    farmers_carry:  'Farmers Carry (200m)',
    lunges:         'Sandbag Lunges (200m)',
    wall_balls:     'Wall Balls (75-100 reps)',
    skierg:         'SkiErg (1000m)',
    course:         'Course (8x1km)',
    all:            'Toutes les épreuves',
    posture:        'Posture & prévention',
    cardio:         'Cardio général',
  };

  function getHyroxRelevance(exerciseId) {
    const ex = getById(exerciseId);
    if (!ex) return [];
    return ex.hyrox.map(h => HYROX_STATIONS[h] || h);
  }

  /**
   * Find best alternative exercises for the given id.
   * Scoring : same category +10, same subcategory +5, primary-muscle overlap +3 each,
   * secondary-muscle overlap +1 each, hyrox tag overlap +2 each.
   * Returns top-N sorted by score (excludes self).
   */
  function findAlternatives(exerciseId, limit) {
    const target = getById(exerciseId);
    if (!target) return [];
    const N = limit || 6;
    const excluded = (typeof MuscuStorage !== 'undefined' && MuscuStorage.getProfile)
      ? (MuscuStorage.getProfile().excludedExercises || [])
      : [];
    const scored = DB
      .filter(e => e.id !== exerciseId && !excluded.includes(e.id))
      .map(e => {
        let score = 0;
        if (e.category === target.category) score += 10;
        if (e.subcategory && e.subcategory === target.subcategory) score += 5;
        // Primary overlap
        const primOverlap = (e.primary || []).filter(m => (target.primary || []).includes(m));
        score += primOverlap.length * 3;
        // Secondary overlap
        const secOverlap = (e.secondary || []).filter(m => (target.secondary || []).includes(m));
        score += secOverlap.length * 1;
        // Hyrox overlap
        const hyroxOverlap = (e.hyrox || []).filter(h => (target.hyrox || []).includes(h));
        score += hyroxOverlap.length * 2;
        // Different equipment = slight bonus (variety)
        if (e.equipment && target.equipment && e.equipment !== target.equipment) score += 0.5;
        // Build short reason text
        const reasons = [];
        if (primOverlap.length) reasons.push(`mêmes muscles : ${primOverlap.join(', ')}`);
        if (e.subcategory && e.subcategory === target.subcategory) reasons.push(`même type (${e.subcategory})`);
        else if (e.category === target.category) reasons.push(`même catégorie`);
        return { exo: e, score, reason: reasons.join(' · ') };
      })
      .filter(x => x.score >= 10) // must at least match category
      .sort((a, b) => b.score - a.score)
      .slice(0, N);
    return scored;
  }

  return {
    getAll, getById, getByCategory, getCategoryInfo, getCategories,
    getSwimVariants, search, getTemplate, generateWeekPlan, isDeloadWeek, getPhaseForRace, resolveDay, getHyroxRelevance, getFinisherBlock,
    getAbsSession, getTemplatesVersion, findAlternatives,
    HYROX_STATIONS, DB,
  };
})();
