// The catalog preserves source text. Translate each unique phrase without changing game data or identifiers.
const catalogText = {
  Ametralladora: ['Machine gun', 'Metralhadora', 'Mitrailleuse'],
  Antitanque: ['Anti-tank', 'Antitanque', 'Antichar'],
  Cañón: ['Cannon', 'Canhão', 'Canon'],
  'Cuerpo a cuerpo': ['Melee', 'Corpo a corpo', 'Corps à corps'],
  Energía: ['Energy', 'Energia', 'Énergie'],
  Escopeta: ['Shotgun', 'Escopeta', 'Fusil à pompe'],
  Especial: ['Special', 'Especial', 'Spécial'],
  Estándar: ['Standard', 'Padrão', 'Standard'],
  Explosiva: ['Explosive', 'Explosiva', 'Explosif'],
  'Fusil de asalto': ['Assault rifle', 'Fuzil de assalto', 'Fusil d’assaut'],
  'Fusil de francotirador': ['Sniper rifle', 'Fuzil de precisão', 'Fusil de précision'],
  'Fusil de tirador': ['Marksman rifle', 'Fuzil de atirador', 'Fusil de tireur d’élite'],
  Lanzagranadas: ['Grenade launcher', 'Lança-granadas', 'Lance-grenades'],
  Lanzallamas: ['Flamethrower', 'Lança-chamas', 'Lance-flammes'],
  Pistola: ['Pistol', 'Pistola', 'Pistolet'],
  Subfusil: ['Submachine gun', 'Submetralhadora', 'Pistolet-mitrailleur'],
  'En misión': ['In mission', 'Durante a missão', 'En mission'],
  'Equipamiento inicial': ['Starting equipment', 'Equipamento inicial', 'Équipement de départ'],
  'Gestión de nave': ['Ship Management', 'Gestão da nave', 'Gestion du vaisseau'],
  Supertienda: ['Superstore', 'Superloja', 'Super-boutique'],
  'Bono de guerra': ['Warbond', 'Bônus de Guerra', 'Obligation de guerre'],
  'pág. #': ['page #', 'pág. #', 'p. #'],
  'Estratagema': ['Stratagem', 'Estratagema', 'Stratagème'],
  'nivel #': ['level #', 'nível #', 'niveau #'],
  'Disponible desde el inicio': ['Available from the start', 'Disponível desde o início', 'Disponible dès le début'],
  'Estratagema inicial': ['Starting stratagem', 'Estratagema inicial', 'Stratagème de départ'],
  'Incluida en la edición': ['Included with the edition', 'Incluída na edição', 'Incluse dans l’édition'],
  'Puntos de interés menores': ['Minor points of interest', 'Pontos de interesse menores', 'Points d’intérêt mineurs'],
  'Recompensa de evento': ['Event reward', 'Recompensa de evento', 'Récompense d’événement'],
  'Recompensa de la orden suprema Celestial Fence': ['Celestial Fence Major Order reward', 'Recompensa da Ordem Suprema Celestial Fence', 'Récompense de l’ordre prioritaire Celestial Fence'],
  'Regalo para jugadores activos durante el período del #/#/#': ['Gift for active players during the #/#/# event', 'Presente para jogadores ativos durante o período de #/#/#', 'Cadeau aux joueurs actifs pendant la période du #/#/#'],
  'Capacidad máxima de arrojadizas.': ['Maximum throwable capacity.', 'Capacidade máxima de arremessáveis.', 'Capacité maximale des objets à lancer.'],
  'Capacidad nominal antes del sobrecalentamiento. Puede seguir disparando con autodaño.': ['Rated capacity before overheating. Continued fire damages the user.', 'Capacidade nominal antes do superaquecimento. Continuar atirando causa dano ao usuário.', 'Capacité nominale avant surchauffe. Continuer à tirer blesse le joueur.'],
  'Capacidad por arma desechable.': ['Capacity per disposable weapon.', 'Capacidade por arma descartável.', 'Capacité par arme jetable.'],
  'Disipadores instalados y de repuesto. El arma puede volver a disparar después de enfriarse.': ['Loaded and spare heat sinks. The weapon can fire again once cooled.', 'Dissipadores instalados e de reserva. A arma pode disparar novamente após esfriar.', 'Dissipateur installé et dissipateurs de rechange. L’arme peut tirer de nouveau après refroidissement.'],
  'Dos peines de # proyectiles dentro del arma y # peines en la mochila.': ['Two #‑round clips in the weapon and # clips in the backpack.', 'Dois clipes de # projéteis na arma e # clipes na mochila.', 'Deux lames-chargeurs de # cartouches dans l’arme et # dans le sac à dos.'],
  'Dos tubos de # cartuchos. Total = # en el arma + # en reserva.': ['Two #‑round tubes. Total = # loaded + # in reserve.', 'Dois tubos de # cartuchos. Total = # na arma + # na reserva.', 'Deux tubes de # cartouches. Total = # dans l’arme + # en réserve.'],
  'El total de la tabla corresponde al fusil. Escopeta integrada: # cartuchos internos y # de reserva.': ['The table totals are for the rifle. Built-in shotgun: # loaded rounds and # in reserve.', 'O total da tabela corresponde ao fuzil. Escopeta integrada: # cartuchos carregados e # na reserva.', 'Le total du tableau concerne le fusil. Fusil à pompe intégré : # cartouches chargées et # en réserve.'],
  'El total de la tabla corresponde al fusil. Lanzagranadas integrado: # granada cargada y # de reserva.': ['The table totals are for the rifle. Built-in grenade launcher: # loaded grenade and # in reserve.', 'O total da tabela corresponde ao fuzil. Lança-granadas integrado: # granada carregada e # na reserva.', 'Le total du tableau concerne le fusil. Lance-grenades intégré : # grenade chargée et # en réserve.'],
  'Incluye el peine instalado.': ['Includes the loaded clip.', 'Inclui o clipe carregado.', 'Inclut la lame-chargeur en place.'],
  'Recarga individual. Total = capacidad interna + reserva suelta.': ['Round-by-round reload. Total = internal capacity + loose reserve.', 'Recarga individual. Total = capacidade interna + reserva avulsa.', 'Rechargement cartouche par cartouche. Total = capacité interne + munitions en vrac.'],
  'Reserva alimentada directamente desde la mochila.': ['Ammo feeds directly from the backpack.', 'A munição é alimentada diretamente pela mochila.', 'Les munitions sont alimentées directement depuis le sac à dos.'],
  'Sin consumo de munición.': ['Does not consume ammo.', 'Não consome munição.', 'Ne consomme pas de munitions.'],
  'Un misil por silo desplegado.': ['One missile per deployed silo.', 'Um míssil por silo instalado.', 'Un missile par silo déployé.'],
  '# cuerpo a cuerpo por s': ['# melee damage/s', '# de dano corpo a corpo/s', '# dégâts de mêlée/s'],
  '# de fuego por s': ['# fire damage/s', '# de dano de fogo/s', '# dégâts de feu/s'],
  '# de fuego por s (lanzallamas)': ['# fire damage/s (flamethrower)', '# de dano de fogo/s (lança-chamas)', '# dégâts de feu/s (lance-flammes)'],
  '# de fuego por s durante # s': ['# fire damage/s for # s', '# de dano de fogo/s por # s', '# dégâts de feu/s pendant # s'],
  '# de gas al impactar': ['# gas damage on impact', '# de dano de gás no impacto', '# dégâts de gaz à l’impact'],
  '# de gas por s': ['# gas damage/s', '# de dano de gás/s', '# dégâts de gaz/s'],
  '# de láser por s': ['# laser damage/s', '# de dano de laser/s', '# dégâts de laser/s'],
  '# escopeta integrada': ['# built-in shotgun', '# escopeta integrada', '# fusil à pompe intégré'],
  '# explosión': ['# blast', '# explosão', '# explosion'],
  '# explosión al impactar': ['# blast on impact', '# explosão no impacto', '# explosion à l’impact'],
  '# explosión de gas': ['# gas blast', '# explosão de gás', '# explosion de gaz'],
  '# explosión principal': ['# main blast', '# explosão principal', '# explosion principale'],
  '# flechettes': ['# flechettes', '# flechetes', '# fléchettes'],
  '# fusil': ['# rifle', '# fuzil', '# fusil'],
  '# golpe': ['# per strike', '# por golpe', '# par coup'],
  '# impacto': ['# impact', '# impacto', '# impact'],
  '# impacto y # explosión (APHET)': ['# impact and # blast (APHET)', '# impacto e # explosão (APHET)', '# impact et # explosion (APHET)'],
  '# impacto y # explosión (HE)': ['# impact and # blast (HE)', '# impacto e # explosão (HE)', '# impact et # explosion (HE)'],
  '# impacto y # explosión (HEAT)': ['# impact and # blast (HEAT)', '# impacto e # explosão (HEAT)', '# impact et # explosion (HEAT)'],
  '# impacto y # explosión (cohete)': ['# impact and # blast (rocket)', '# impacto e # explosão (foguete)', '# impact et # explosion (roquette)'],
  '# impacto y # explosión (lanzagranadas)': ['# impact and # blast (grenade launcher)', '# impacto e # explosão (lança-granadas)', '# impact et # explosion (lance-grenades)'],
  '# impacto y # explosión (proyectil)': ['# impact and # blast (projectile)', '# impacto e # explosão (projétil)', '# impact et # explosion (projectile)'],
  '# impacto y # explosión con carga': ['# impact and # blast when charged', '# impacto e # explosão com carga', '# impact et # explosion avec charge'],
  '# impacto y # explosión por submunición (×#)': ['# impact and # blast per bomblet (×#)', '# impacto e # explosão por submunição (×#)', '# impact et # explosion par sous-munition (×#)'],
  '# impacto y # explosión sin carga': ['# impact and # blast without charging', '# impacto e # explosão sem carga', '# impact et # explosion sans charge'],
  '# munición aturdidora': ['# stun rounds', '# munição atordoante', '# munitions incapacitantes'],
  '# por arco (×#)': ['# per arc (×#)', '# por arco (×#)', '# par arc (×#)'],
  '# por fragmento (×#)': ['# per fragment (×#)', '# por fragmento (×#)', '# par fragment (×#)'],
  '# por fragmento (×#) y # explosión (Flak)': ['# per fragment (×#) and # blast (Flak)', '# por fragmento (×#) e # explosão (Flak)', '# par fragment (×#) et # explosion (Flak)'],
  '# por muro de fuego (×#)': ['# per fire wall (×#)', '# por parede de fogo (×#)', '# par mur de feu (×#)'],
  '# subfusil': ['# submachine gun', '# submetralhadora', '# pistolet-mitrailleur'],
  '#–# explosión': ['#–# blast', '#–# explosão', '#–# explosion'],
  '#–# impacto': ['#–# impact', '#–# impacto', '#–# impact'],
  '#–# según el calor': ['#–# depending on heat', '#–# conforme o calor', '#–# selon la chaleur'],
  '#–# según la carga': ['#–# depending on charge', '#–# conforme a carga', '#–# selon la charge'],
  '# cargadores iniciales': ['# starting magazines', '# carregadores iniciais', '# chargeurs au départ'],
  '# cargadores máximos': ['# max magazines', '# carregadores no máximo', '# chargeurs au maximum'],
  '#s recarga completa': ['# s full reload', '# s para recarga completa', '# s pour un rechargement complet'],
  '#s recarga parcial': ['# s partial reload', '# s para recarga parcial', '# s pour un rechargement partiel'],
  'COOLDOWN RATE #°C/s': ['Cooldown rate # °C/s', 'Resfriamento de # °C/s', 'Refroidissement de # °C/s'],
  'FIRE RATE # RPM': ['Fire rate # rpm', 'Cadência de # dpm', 'Cadence de # tirs/min'],
  'HEAT PER SHOT #°C': ['Heat per shot # °C', 'Calor por disparo de # °C', 'Chaleur par tir de # °C'],
  Integrado: ['Built-in', 'Integrado', 'Intégré'],
  'OVERHEATS AT #°C': ['Overheats at # °C', 'Superaquece a # °C', 'Surchauffe à # °C'],
  'balanceo ±#%': ['Sway ±#%', 'Oscilação ±#%', 'Balancement ±#%'],
  'capacidad # proyectiles': ['#‑round capacity', 'Capacidade de # projéteis', 'Capacité de # projectiles'],
  'dispersión horizontal ±#%': ['Horizontal spread ±#%', 'Dispersão horizontal ±#%', 'Dispersion horizontale ±#%'],
  'dispersión horizontal = #': ['Horizontal spread = #', 'Dispersão horizontal = #', 'Dispersion horizontale = #'],
  'dispersión vertical ±#%': ['Vertical spread ±#%', 'Dispersão vertical ±#%', 'Dispersion verticale ±#%'],
  'dispersión vertical = #': ['Vertical spread = #', 'Dispersão vertical = #', 'Dispersion verticale = #'],
  'ergonomía ±#': ['Ergonomics ±#', 'Ergonomia ±#', 'Ergonomie ±#'],
  linterna: ['Flashlight', 'Lanterna', 'Lampe'],
  'láser • linterna': ['Laser • flashlight', 'Laser • lanterna', 'Laser • lampe'],
  'retroceso horizontal ±#%': ['Horizontal recoil ±#%', 'Recuo horizontal ±#%', 'Recul horizontal ±#%'],
  'retroceso vertical ±#%': ['Vertical recoil ±#%', 'Recuo vertical ±#%', 'Recul vertical ±#%'],
  'zoom #m': ['Zoom # m', 'Zoom # m', 'Zoom # m'],
  'zoom #m • #m • #m': ['Zoom # m • # m • # m', 'Zoom # m • # m • # m', 'Zoom # m • # m • # m'],
} satisfies Record<string, readonly [string, string, string]>

const englishEffects: Record<string, string> = {
  'COOLDOWN RATE #°C/s': 'Velocidad de enfriamiento # °C/s',
  'FIRE RATE # RPM': 'Cadencia de fuego # rpm',
  'HEAT PER SHOT #°C': 'Calor por disparo # °C',
  'OVERHEATS AT #°C': 'Se sobrecalienta a # °C',
}
const phrases: Record<string, readonly [string, string, string]> = catalogText
const languageIndex: Record<string, number> = { en: 0, pt: 1, fr: 2 }
const numberPattern = /[+-]?\d+(?:[.,]\d+)?/g
const datePattern = /\b(\d{2})\/(\d{2})\/(\d{4})\b/

export function translateCatalogText(text: string, locale: string, language: string) {
  const index = languageIndex[locale]
  const date = text.match(datePattern)
  if (date) {
    const [, day, month, year] = date
    const formatted = new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' })
      .format(new Date(`${year}-${month}-${day}T00:00:00Z`))
    const template = index === undefined ? text : phrases[text.replace(numberPattern, '#')]?.[index] ?? text
    return template.replace(datePattern, formatted).replace('#/#/#', formatted)
  }

  return text.split(' · ').map(part => {
    const values = part.match(numberPattern) ?? []
    const key = part.replace(numberPattern, value => /^[+-]/.test(value) ? '±#' : '#')
    const template = index === undefined ? englishEffects[key] : phrases[key]?.[index]
    if (!template || !values.length) return template ?? part

    const number = new Intl.NumberFormat(language, { useGrouping: false, maximumFractionDigits: 2 })
    let offset = 0
    return template.replace(/±?#/g, () => {
      const value = values[offset++] ?? ''
      return (value.startsWith('+') ? '+' : '') + number.format(Number(value.replace(',', '.')))
    })
  }).join(' · ')
}
