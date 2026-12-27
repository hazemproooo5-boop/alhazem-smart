// Curated fallback classification for directory brands without catalog products.
// Catalog-linked product categories are authoritative and override these fallbacks.
const groupedBrandIds: Record<string, string[]> = {
  ac: ['aux','aura-ac','carrier','gree','haier','midea','kelvinator','unionaire','white-whale','white-point','trane','s-p','tesy','thermoflow','ferroli','cointra','rheem','grundfos','clage','ariston','clima'],
  appliances: ['beko','bosch','bompani','candy','frigidaire','gorenje','hisense','hitachi','ignis','indesit','kiriazi','lg','miele','samsung','sharp','siltal','tornado','toshiba','zanussi','whirlpool','universal','elba','fagor','simfer','smeg','white-point','haier','midea','ariston'],
  tv: ['caixun','hisense','hitachi','lg','samsung','sharp','tcl','toshiba','thomson','sony','viewsonic','syinix','panasonic','hyundai'],
  audio: ['jbl','sony','qcy','bigben-interactive','cardoo','riversong','philips','panasonic'],
  mobile: ['apple','motorola','lenovo','inoi','riversong','samsung-mobile','samsung','kieslect','qcy','iconz','mediatech'],
  computing: ['dell','brother','pantum','viewsonic','lenovo','apple','deli','casio'],
  networking: ['tp-link','apc','schneider-electric'],
  kitchen: ['arzum','ariete','beko','bosch','delonghi','elica','franke','la-germania','nardi','smeg','technogas','tecnogas','turbo-air','fagor','simfer','kumtel','kenwood','moulinex','philips','tefal','fresh','mienta','tornado','home'],
  'small-appliances': ['ariete','arzum','braun','delonghi','fakir','kenwood','moulinex','philips','russell-hobbs','sokany','solac','sonifer','taurus','tefal','black-decker','fresh','mienta','okka','tornado','toshiba','nutricook','beurer','wahl','remington','oral-b','panasonic'],
  cookware: ['aboud','alahram-cookware','alma','berghoff','borcam','cookin','evelin','hascevher','karaca','korkmaz','lava','magefesa','neoflam','nouval','nouval-cookware','nutricook','pasabahce','pyrex','rosa','saflon','tefal','top-chef','tramontina','zahran','elzenouki','primanova','master','trueval','marrouf','femas','klass','korina','pkoregy'],
  'kitchen-tools': ['deli','franke','karaca','kenwood','metaltex','neoflam','nouval','pasabahce','pyrex','tefal','tramontina','vileda','wood-more','weber','coleman'],
  household: ['homztown','home','vileda','metaltex','mark-plast','max-plast','wood-more','primanova','luminarc','pasabahce','borcam','pyrex','rak','domani'],
  plastics: ['mark-plast','max-plast','intex','homztown'],
  'kitchen-racks': ['metaltex','mark-plast','max-plast','wood-more'],
  'dining-sets': ['luminarc','pasabahce','borcam','pyrex','rak','rosa','domani'],
  lighting: ['radialight','lumi','aurora','varta','zippo','schneider-electric','smart'],
  water: ['i-filter','purity','penguin','ocean','tank','clage','grundfos','rheem'],
  heating: ['tesy','thermoflow','heat-flow','heiss','heller','radialight','kumtel','fakir','fresh','ariston','cointra','ferroli'],
  tools: ['bosch-tools','black-decker','dremel','karcher','deli','master','claber'],
  'personal-care': ['beurer','braun','oral-b','philips','remington','wahl','solac','panasonic'],
  fitness: ['nordictrack','pro-form','top-fit','one-life','olympic-electric'],
  baby: ['avent'],
  outdoor: ['campingaz','coleman','intex','weber'],
  'home-automation': ['home-automation','yale','tp-link','schneider-electric','apc','lumi'],
  'fashion-accessories': ['hugo-boss','zippo','varta','coral-high','casio','g-shock','citizen','kieslect','valerio','armadillo','case-mate','araree','cardoo','iconz','teva'],
  'office-supplies': ['brother','pantum','deli','bigben-interactive'],
  kitchen: ['acropol','cemsan','ch-be','cico','flyon','fulgor','glem-gas','jet-air','kajito','kitchen-line','ma-vib','manilotti','meneghetti','norshire','royal-gas','salter','smash','uni-hamberg','tec-vera'],
  ac: ['atlantic','bradford','ecomatic','ideal','koldair','wellsun'],
  appliances: ['aksa','amir','aura','benz','boman','bomann','maxel','levon','must-team','pluto','tesla-sha','ultra','zinox'],
  'small-appliances': ['bexel','bissell','ferrari','galanz','hoover','momenta','neoklein','pluto','sokany','sonai','taurus','maxel'],
  household: ['ariika','armadillo','bergen','black-white','eldahan','hans','ido','must-team','sandway','zinnia','valerio','wellsun'],
  'personal-care': ['beurer','oral-b','remington','wahl'],
  mobile: ['araree','case-mate','insta'],
  'fashion-accessories': ['citizen','coral-high','g-shock','hugo-boss','teva','valerio'],
  outdoor: ['bergen','titan'],
  'home-automation': ['armadillo','yale'],
  heating: ['atlantic','ecomatic','ideal','koldair'],
  cookware: ['ch-be','cemsan','kajito','manilotti','smash','tec-vera','uni-hamberg'],
  'kitchen-tools': ['kitchen-line','passap','sandway'],
  tv: ['tesla-sha','ultra'],
  audio: ['sonai'],
  fitness: ['entercise'],
  tools: ['zinox','titan']
};
export const brandCategoryAssignments: Record<string, string[]> = {};
for (const [category, ids] of Object.entries(groupedBrandIds)) {
  for (const id of ids) {
    const assigned = brandCategoryAssignments[id] ?? [];
    if (!assigned.includes(category)) assigned.push(category);
    brandCategoryAssignments[id] = assigned;
  }
}
