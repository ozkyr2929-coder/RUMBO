// Rumbo · contenido del entrenador del Duolingo English Test. Todo original, hecho para esta app.
// Formato del examen comprobado el 17 dic 2026 en el manual técnico oficial (julio de 2026) y en su centro de ayuda.

const L = s => s.trim().split(/\s+/);
export const REALES = L(`abolish abundant accomplice accountable adjacent adverse affluent aggravate alleviate allocate ambiguous amend amiable anguish apprehensive arduous articulate ascertain aspire assertive audacious averse avert backlash baffled barren benevolent bewildered blatant bleak blunt brittle brisk buoyant candid captivate cease chronic clumsy coerce coherent coincide commend compel complacent compliance concise condemn confine conform conscientious consecutive contempt contradict convey copious counterpart covert credible cumbersome curb cursory daunting debris deceptive deem deficit deliberate demise depict deplete deter detrimental devise diligent diminish discard discreet disdain dismantle disperse disrupt distort dormant drawback dubious durable dwindle eligible elusive embark eminent empathy emulate endeavour endorse enhance enigma entail erratic evoke exacerbate exempt exert exhaustive explicit exquisite extinct facilitate famine fathom feasible fierce flaw fledgling flourish foremost forthcoming frugal futile glance gloomy grasp gratitude grievance gullible hamper harsh hasten hazard hectic hinder hollow humble hurdle idle illicit immense imminent impair impartial impede imply inadvertently incentive incessant incur indifferent induce inept inevitable infer inherent inhibit innate insight intricate invoke jeopardy keen lavish leniency linger loathe lucrative ludicrous lukewarm mandatory meagre meticulous mitigate mundane negligible notorious novice nuance obsolete obstinate omit ominous outbreak outweigh overlook overwhelm paramount pending perceive perilous persevere pertinent plausible plight ponder precarious predecessor prevalent prone prosperous provoke prudent quaint quench ravage reckless reconcile refrain reimburse reluctant remorse replenish resent resilient restrain retain retrieve rigorous ruthless scarce scrutiny seldom setback shallow shrewd sluggish soar solemn sparse stagnant stringent stubborn subtle surge susceptible swift tangible tedious tentative thorough thrive thwart tranquil trivial turmoil ubiquitous undermine unprecedented uphold utter vague versatile viable vigorous volatile waive wary weary withhold withstand yearn yield zealous`);
export const FALSAS = L(`abrendant accumble adlorate afforant aggrelate alloster ambrivous amplitive anterage apprond arbitrous ascrition assidate bafferly banglish barrendy belinquent bewalter blandery bolstrous brendible calcifine candiform caprition cerulance chastine clamorate cognifer combustle conflagrous consperity crendle crestive cursitive dampern debrative deceptine declamous demurrent desolven despairant detrimous diffacile discrevant disgrundle dismalty dolorant dormive draughten eclairant efferant emberlish encrustive endeavant equivent erratively evokant exacerant exhorbit fabricious facilous faltery feverand ficklish flagerant flinterly flounderous forthrite fragrative frailence frivolant fulgerate furnitive glimmerate gracement grandiour grievely grumbish hampernal hastible havocate hesitude hindrous horizont humblish illustrant imbellish impelant implorous incessive indolate inexplore ingenant innovous insistible intrepidous irritade justifact keenery labyrint lamentous languorate liberant magnivent malignous mendible mirthen mundacity narrowen nefarion nocturnous nostalgent notorate obdurent offendive ominent opulous outspire pallidous parchery patrionic peculious penitude perceptine perilant placify portentive prodigent profundant prosperant prudentious quarrelant ravishly recalcitous reckonant reflectory refragile relentive remorsity renownable resilious resplenish restlement retrievant ruminous sagacent scornity serenous shabbard shimmerous sincerous slumberly solacent solemnate sparsen spendous squanderly steadive strenuate stubbory subtlen sullenry supplicient swerdle tactify tangive tediant temperous tenacient thornive thriftive timidous tranquive treachant trivion truculous tumultive turbidous unctive uphazard vacillous variegant verbacious vergeful vicinate vigorant vindicious virtuent vividous volatine wanderous warrantive whimserly wistive yearnish zealant zestive`);

// «frase con {palabra}|en español». Sirven para completar, para dictado y como vocabulario.
export const HUECOS = `The company had to {postpone} the launch because of a technical fault.|aplazar
Her argument was so {persuasive} that nobody raised an objection.|convincente
Many coastal towns are {vulnerable} to flooding during winter storms.|vulnerable
The professor asked us to {summarise} the article in one paragraph.|resumir
Regular exercise can {alleviate} the symptoms of stress.|aliviar
The two studies reached {contradictory} conclusions about the same drug.|contradictorio
We were {reluctant} to leave the warm café and walk in the rain.|reacio
The museum has {acquired} several paintings by local artists.|adquirir
A small error in the data can {undermine} an entire experiment.|socavar
The bridge was built to {withstand} strong winds and earthquakes.|resistir
His explanation was {vague}, so I asked him to be more specific.|impreciso
The city plans to {expand} its network of cycle lanes next year.|ampliar
Scientists are trying to {determine} why the bees are disappearing.|determinar
The report {highlights} the need for affordable housing.|destacar
She has a {remarkable} ability to stay calm under pressure.|extraordinario
The price of coffee has risen {steadily} over the past decade.|de forma constante
Volunteers will {distribute} food to families affected by the storm.|repartir
It is {essential} to check the figures before you publish them.|imprescindible
Public transport here is cheap, clean and remarkably {reliable}.|fiable
The new policy had several {unintended} consequences.|no deseado
Researchers {gathered} samples from twelve different rivers.|recoger
He apologised for the {misunderstanding} and offered to pay.|malentendido
The documentary {explores} the relationship between music and memory.|explorar
The board will {evaluate} each candidate on the same criteria.|evaluar
Traffic has {decreased} since the new metro line opened.|disminuir
The ancient walls have been {preserved} in excellent condition.|conservar
She was {awarded} a scholarship to study marine biology.|conceder
The instructions were {ambiguous}, so everyone did something different.|ambiguo
We need a {feasible} plan, not just an ambitious one.|viable
His {enthusiasm} for astronomy inspired the whole class.|entusiasmo
The speaker {emphasised} that small changes add up.|subrayar
Critics praised the novel for its {subtle} humour.|sutil
Lack of sleep can {impair} your ability to concentrate.|perjudicar
The government introduced {strict} limits on water use.|estricto
They {negotiated} for weeks before signing the contract.|negociar
The discovery {challenged} everything we knew about the planet.|poner en duda
He is {accustomed} to working late at night.|acostumbrado
The festival {attracts} visitors from all over the region.|atraer
Her first attempt failed, but she remained {optimistic}.|optimista
Farmers are {increasingly} worried about the lack of rain.|cada vez más
The witness gave a {detailed} description of the car.|detallado
It took months to {persuade} the council to plant more trees.|convencer
The app {enables} users to compare prices in seconds.|permitir
The exhibition runs {throughout} the summer.|durante todo
There is a growing {demand} for electric bicycles.|demanda
The two brothers have completely {opposite} personalities.|opuesto
Her research {focuses} on how children learn a second language.|centrarse
The results were {consistent} with our original hypothesis.|coherente
Please {submit} your assignment before midnight on Sunday.|entregar
The village {relies} on tourism for most of its income.|depender
The pilot landed safely {despite} the thick fog.|a pesar de
The company {denied} that it had misled its customers.|negar
Few people were {aware} of the changes to the timetable.|consciente
You should {acknowledge} your sources at the end of the essay.|reconocer, citar
The old theatre was {converted} into a public library.|transformar
His {perseverance} eventually paid off.|perseverancia
The new software is far more {efficient} than the old version.|eficiente
Experts {predict} that demand will double by 2040.|predecir
The team worked {relentlessly} to finish on time.|sin descanso
The coach gave us some {constructive} criticism after the match.|constructivo
The documents were written in an {unfamiliar} language.|desconocido
It was a {deliberate} attempt to confuse the voters.|intencionado
Many graduates {struggle} to find a job in their field.|tener dificultades
The temperature dropped {dramatically} after sunset.|de forma drástica
The committee reached a {compromise} after a long debate.|acuerdo intermedio
They decided to {abandon} the project for lack of funds.|abandonar
The guide {warned} us not to feed the monkeys.|advertir
The survey {revealed} a surprising lack of trust.|revelar
An {adequate} supply of water is vital for the crops.|suficiente
The young singer has a {distinctive} voice.|característico
Some traditions {vanish} when nobody passes them on.|desaparecer
The school encourages students to think {critically}.|de forma crítica
Both sides agreed to {cooperate} on climate research.|cooperar
The building must {comply} with the new safety rules.|cumplir
A sudden {shortage} of chips delayed the new phone.|escasez
His latest film is {loosely} based on a true story.|libremente
She {overcame} her fear of flying at the age of forty.|superar
The evidence is {insufficient} to support such a claim.|insuficiente
The lake is {surrounded} by mountains on three sides.|rodeado
The council {rejected} the proposal by a single vote.|rechazar
It is difficult to {distinguish} the copy from the original.|distinguir
Plants absorb carbon dioxide and {release} oxygen.|liberar
The journey was long but {worthwhile}.|que merece la pena
The pitch was flooded and {consequently} the match was cancelled.|por consiguiente
The scientist {attributed} her success to curiosity and luck.|atribuir
The heavy snow {prevented} us from reaching the cabin.|impedir
The novel offers a {glimpse} of life in the 1920s.|atisbo
We must {tackle} the problem before it gets worse.|abordar
He gave a {thorough} account of what had happened.|minucioso
Her interest in politics is {genuine}, not a pose.|auténtico
The audience was {captivated} by her performance.|cautivado
The company hopes to {recover} its losses within a year.|recuperar
The trail is {suitable} for beginners and children.|adecuado
Music lessons can {enhance} memory in older adults.|mejorar
The two paintings are {virtually} identical.|prácticamente
The storm caused {widespread} damage along the coast.|generalizado
Their {reluctance} to share data slowed the research down.|reticencia
The charity aims to {eradicate} the disease within a decade.|erradicar
The lecture was so {tedious} that half the room fell asleep.|tedioso
Small firms often {outperform} larger ones in customer service.|superar
The treaty will come into {force} at the beginning of January.|entrar en vigor
The mayor {pledged} to double the number of parks.|comprometerse
The author {draws} heavily on her own childhood.|basarse en
The plan looks simple, but the details are {intricate}.|intrincado
Rising costs have {prompted} many families to move.|empujar a
The two theories are not {mutually} exclusive.|mutuamente
The island remained {uninhabited} until the nineteenth century.|deshabitado
He made a {concerted} effort to improve his accent.|firme, coordinado
The figures should be treated with {caution}.|cautela
The decision was {met} with fierce criticism.|recibir`.split('\n').map(x => { const [t, es] = x.split('|'), m = t.match(/\{(.+?)\}/); return { w: m[1], t, es, f: t.replace(/[{}]/g, '') }; });

// ---------- Escribir y hablar ----------
export const ESCRIBE = [ // [tema, seguimiento]
  ['Some people believe that students should have a part-time job while they are at university. Do you agree? Give reasons and examples.', 'You have explained your view. Now consider the students who cannot find a job. How could universities support them?'],
  ['Describe a place in your town that has changed over the years. What was it like before, and how do you feel about the change?', 'If you could decide the future of that place, what would you do with it, and why?'],
  ['Is it better to have a few close friends or a large circle of acquaintances? Explain your opinion.', 'How has technology changed the way people make and keep friends?'],
  ['Many cities are closing their centres to cars. What are the advantages and disadvantages of this policy?', 'Imagine you own a small shop in one of those streets. How would the change affect you?'],
  ['Write about a skill you learned outside school. How did you learn it, and why was it worth the effort?', 'What advice would you give to someone who wants to learn the same skill?'],
  ['Should governments limit the use of artificial intelligence in schools? Support your answer.', 'Describe one task that you think should always be done by a person, and explain why.'],
  ['Think of a mistake that taught you something important. What happened, and what did you learn?', 'Do schools punish mistakes too much? Explain your view.'],
  ['Some companies let employees work only four days a week. Do you think this is a good idea?', 'Which jobs could not work with this system, and what could be done for those workers?'],
  ['What makes a good leader? Use examples from real life, sport or fiction.', 'Can leadership be taught, or are people born with it?'],
  ['Tourism brings money but can also damage the places people love. How should popular destinations manage it?', 'As a traveller, what could you personally do to reduce your impact?'],
  ['Do you think everyone should learn a second language at school? Why or why not?', 'What is the most effective way to learn a language, in your experience?'],
  ['Describe a person who has influenced the way you think. What did they say or do?', 'In what ways do you hope to influence other people?'],
  ['Is it more important to be right or to be kind? Discuss with examples.', 'Describe a situation in which being honest was difficult.'],
  ['Some people prefer to plan their lives; others like to improvise. Which are you, and what are the consequences?', 'How do you react when a plan goes wrong?'],
];
export const LEE_HABLA = [ // [tema, preguntas]
  ['Talk about a book or film that surprised you.', 'What was it about?', 'What did you expect before you started?', 'What surprised you, and would you recommend it?'],
  ['Describe a journey you remember well.', 'Where did you go, and who were you with?', 'What went wrong or right?', 'Why do you still remember it?'],
  ['Talk about a problem in your city.', 'What is the problem?', 'Who is affected by it?', 'What could be done to solve it?'],
  ['Describe a tradition in your family.', 'When does it take place?', 'What does everyone do?', 'Would you like to keep it in the future?'],
  ['Talk about something you would like to learn.', 'What is it, and why does it interest you?', 'How would you start?', 'What might be difficult?'],
  ['Describe a time when you helped someone.', 'Who was it, and what did they need?', 'What did you do?', 'How did you feel afterwards?'],
  ['Talk about the role of sport in your life.', 'What do you play or follow?', 'What has it taught you?', 'Should schools give it more time?'],
  ['Describe an object you would save from a fire.', 'What is it, and where did you get it?', 'Why does it matter to you?', 'What does it say about you?'],
  ['Talk about social media.', 'How do you use it?', 'What are its benefits and risks?', 'Would you give it up for a year?'],
  ['Describe your ideal job.', 'What would a normal day be like?', 'What skills would you need?', 'Would you accept it if the salary were low?'],
  ['Talk about a law you would change.', 'What does the law say now?', 'Why is it unfair or useless?', 'What would you replace it with?'],
  ['Describe a meal that is important in your culture.', 'What is in it, and how is it prepared?', 'When do people eat it?', 'How would you explain it to a foreigner?'],
];
export const HABLA = [ // conversación: 6 preguntas de 35 segundos
  ['Studying', 'Where do you usually study, and why there?', 'What distracts you most when you are working?', 'Do you prefer to study alone or with other people?', 'How do you prepare for an important exam?', 'Should homework be banned?', 'What will you miss about school?'],
  ['Food', 'What did you eat yesterday?', 'Who cooks at home, and what do they cook best?', 'Is fast food always bad?', 'Why do people take photos of their food?', 'Should schools teach children to cook?', 'How have eating habits changed since your grandparents were young?'],
  ['Cities', 'What do you like best about where you live?', 'What annoys you about it?', 'Would you rather live in the centre or on the outskirts?', 'How could public transport be improved?', 'Why are young people leaving small towns?', 'What will cities look like in fifty years?'],
  ['Technology', 'Which app could you not live without?', 'How old were you when you got your first phone?', 'Do screens make families talk less?', 'What job will disappear because of technology?', 'Would you trust a robot doctor?', 'How can people protect their privacy online?'],
  ['Time', 'Are you usually early, on time or late?', 'What would you do with three extra hours a day?', 'Why do people feel so busy?', 'Is it possible to have too much free time?', 'What is the best age to be, and why?', 'How do you decide what to do first?'],
  ['Nature', 'When were you last in the countryside?', 'Which animal do you find most interesting?', 'What do you do to protect the environment?', 'Should zoos still exist?', 'Who is more responsible for climate change, companies or individuals?', 'What can children learn from nature?'],
  ['Money', 'What was the last thing you bought?', 'Are you better at saving or at spending?', 'Should parents pay children for doing chores?', 'Does money make people happy?', 'Why do some people buy things they do not need?', 'What would you do with a million dollars?'],
  ['Work', 'What kind of work would you never do?', 'Is it better to work for yourself or for a company?', 'What makes a good boss?', 'Should internships always be paid?', 'How important is salary compared with interest?', 'Will people work more or less in the future?'],
];
export const MUESTRA = [
  'Some people say that failure is more useful than success. To what extent do you agree? Use specific examples.',
  'Describe a decision that changed your life. What were the alternatives, and would you choose the same again?',
  'Should universities choose students only by their grades? Discuss what else, if anything, should count.',
  'Technology connects us, yet many people feel lonely. How do you explain this, and what could be done?',
  'What does it mean to be educated today? Explain with reasons and examples.',
  'If you could spend a year anywhere in the world, where would you go and what would you do there?',
  'Is it ever right to break a rule? Support your answer with examples.',
  'Describe a community you belong to and what you contribute to it.',
];

// ---------- Lecturas ----------
// p[0] lleva huecos {bien|mal|mal}; [[+]] marca dónde va la frase que falta. En falta, idea y tit la primera opción es la buena.
// res: [pregunta, trozo exacto del texto que la contesta].
export const TEXTOS = [
  { id: 'faro', k: 'narr', p: [
    "When Ines inherited her grandfather's lighthouse, she had {never|often|rarely} slept a single night by the sea. The building had been {abandoned|crowded|painted} for nearly a decade, and the salt had eaten {through|above|beside} most of the iron railings. Her friends advised her to sell it at once. Instead, she packed two suitcases and moved in at the end of October, just as the first storms were {arriving|apologising|shrinking}.",
    "The first weeks were miserable. The roof leaked, the heating failed, and the nearest shop was an hour away on foot. [[+]] She began to write down every ship she saw from the window, as her grandfather had done for forty years. Little by little the notebook filled with names, dates and small drawings of sails.",
    "In spring, a historian knocked on the door. He was looking for the original records of a ferry that had disappeared in 1961, and the old notebooks on the shelf turned out to contain the last confirmed sighting. Ines never did sell the lighthouse. Today the ground floor is a tiny museum, and visitors are invited to add one line to the notebook before they leave."],
    falta: ['What kept her there was a habit she had not planned.', 'She sold the lighthouse to a historian that same week.', 'Her friends moved in with her to repair the building.'],
    res: [['What did her friends think she should do?', 'Her friends advised her to sell it at once.'], ['Why were the old notebooks valuable to the historian?', 'the old notebooks on the shelf turned out to contain the last confirmed sighting']],
    idea: ['A routine inherited from her grandfather gave the place, and Ines, a new purpose.', 'Living near the sea is unhealthy and expensive.', 'Historians should be more careful with private property.'],
    tit: ['The Keeper of the Notebook', 'How to Repair a Roof', 'The Ferry Company of 1961'] },
  { id: 'sueno', k: 'expo', p: [
    "For most of history, people believed that sleep was simply a {pause|meal|journey} in which nothing happened. Research over the past fifty years has shown the {opposite|same|colour}. While we sleep, the brain sorts the experiences of the day, {strengthening|selling|forgetting} some memories and letting others fade. Sleep is, in other words, an {active|empty|illegal} process.",
    "This has clear consequences for students. In several experiments, people who studied a list of words and then slept remembered more of them than people who stayed awake for the same number of hours. [[+]] Staying up all night before an exam may therefore feel productive, but it removes the very process that would fix the material in memory.",
    "Not all sleep is equally useful. Deep sleep, which is most common in the first half of the night, seems to help with facts, while the dreaming phase near morning is linked to skills and creative problem solving. Cutting the night short at either end means losing one of the two. The practical advice is dull but reliable: a regular bedtime does more for learning than any last-minute effort."],
    falta: ['The difference did not depend on how hard each group had worked.', 'As a result, the words were removed from the dictionary.', 'None of the participants had ever studied anything before.'],
    res: [['What does the brain do with the experiences of the day?', 'the brain sorts the experiences of the day'], ['Which kind of sleep is linked to creative problem solving?', 'the dreaming phase near morning is linked to skills and creative problem solving']],
    idea: ['Sleep is an active part of learning, so shortening it harms memory.', 'Dreams are impossible to study scientifically.', 'Students should study only in the first half of the night.'],
    tit: ['Learning While You Sleep', 'Why Dreams Are Meaningless', 'The History of the Bed'] },
  { id: 'mercado', k: 'narr', p: [
    "Every Saturday, Tomas sold honey at the edge of the market, next to a woman who sold {hardly|exactly|politely} anything at all. Her stall {displayed|swallowed|delayed} three chipped plates and a radio that did not work. {Nevertheless|Therefore|Meanwhile}, she arrived before everyone else and left last, and she always wore a {smart|broken|liquid} green coat.",
    "After a month, curiosity got the better of him. [[+]] She laughed and explained that the plates were not really for sale. Her husband had run that same stall for thirty years, and she had discovered that the hours passed more quickly there than in her silent kitchen.",
    "The following Saturday, Tomas moved his table closer and asked her to look after his honey while he fetched coffee. She sold eleven jars in twenty minutes, mostly by telling customers stories about bees that were only partly true. By summer they shared one long table. The radio was still broken, but nobody seemed to notice the silence any more."],
    falta: ['He offered her a jar of honey and asked how business was going.', 'He reported her to the manager of the market.', 'He decided to buy the green coat for his sister.'],
    res: [['Why did the woman keep coming to the market?', 'the hours passed more quickly there than in her silent kitchen'], ['How did she manage to sell so much honey?', 'mostly by telling customers stories about bees that were only partly true']],
    idea: ['A small act of curiosity turned two lonely stalls into a friendship.', 'Selling honey is more profitable than selling plates.', 'Markets should have stricter rules about what is sold.'],
    tit: ['Three Plates and a Radio', 'A Guide to Keeping Bees', 'The Closing of the Market'] },
  { id: 'arboles', k: 'expo', p: [
    "City planners used to treat trees as {decoration|medicine|traffic}: pleasant, but easy to remove when a road had to be widened. That view is {changing|sleeping|singing}. Measurements taken during heatwaves show that a street with mature trees can be several degrees {cooler|louder|older} than a bare street only two blocks away. For older residents, that gap can be a matter of {survival|fashion|grammar}.",
    "Trees cool the air in two ways. Their shade prevents asphalt from storing heat, and the water that evaporates from their leaves absorbs energy. [[+]] A young tree planted today will take around twenty years to offer the same benefit as the old one that was cut down last week.",
    "For this reason, several cities now protect existing trees before they plant new ones. Some have even calculated a price for each tree, based on the shade, clean air and flood protection it provides. Critics object that nature should not be reduced to money. Supporters reply that a number, however imperfect, is harder to ignore at a budget meeting than a poem."],
    falta: ['However, size matters a great deal.', 'In addition, leaves are usually green.', 'Consequently, roads produce more oxygen than forests.'],
    res: [['How does shade help to cool a street?', 'Their shade prevents asphalt from storing heat'], ['Why do some people dislike putting a price on trees?', 'Critics object that nature should not be reduced to money.']],
    idea: ['Mature trees protect cities from heat, so keeping them matters more than replacing them.', 'Planting trees is too expensive for most cities.', 'Older residents prefer streets without trees.'],
    tit: ['The Value of an Old Tree', 'How to Widen a Road', 'Poems About Nature'] },
  { id: 'carta', k: 'narr', p: [
    "The letter had been lying behind the cupboard for so long that the paper had turned the {colour|price|speed} of tea. Marta found it while she was clearing her aunt's flat, {folded|shouted|boiled} inside an envelope with no stamp. It was {addressed|allergic|opposed} to a man called Henrik, and it had clearly {never|nearly|finally} been sent.",
    "Marta hesitated. Reading it felt like listening at a door. [[+]] The letter was short. It thanked Henrik for teaching her aunt to swim, and it asked him, rather formally, whether he would like to have dinner when the summer course ended.",
    "It took Marta three weeks to find him. He was eighty-four and lived two streets from the swimming pool. When she handed him the envelope, he read it twice, folded it carefully and looked out of the window for a while. Then he told her that he had spent that whole summer trying to find the courage to ask the same question."],
    falta: ['In the end she decided that a letter without a stamp could not be a secret for ever.', 'She threw the envelope away without opening it.', 'She remembered that her aunt had never learned to write.'],
    res: [['What had Henrik done for her aunt?', 'It thanked Henrik for teaching her aunt to swim'], ["What did Henrik reveal about that summer?", 'he had spent that whole summer trying to find the courage to ask the same question']],
    idea: ['An unsent letter reveals that two people had shared the same hidden feeling.', 'Old furniture often contains valuable documents.', 'Swimming lessons are best taken in summer.'],
    tit: ['A Question Without a Stamp', 'Moving House in Three Weeks', 'How to Write a Formal Letter'] },
  { id: 'vino', k: 'expo', p: [
    "In a well-known type of experiment, volunteers taste two glasses of wine and are told that one is {cheap|silent|square} and the other expensive. Most people {prefer|borrow|translate} the expensive one, even when both glasses come from the same {bottle|planet|family}. The price has not changed the liquid, but it has changed the {experience|weather|alphabet} of drinking it.",
    "Psychologists call this an expectation effect. Our brains do not wait passively for information; they predict what is about to happen and then adjust the prediction. [[+]] A label, a uniform or a confident voice can therefore shape what we taste, see and even remember.",
    "Knowing about the effect does not make us immune to it, but it does suggest some sensible habits. Scientists hide labels from both volunteers and researchers for exactly this reason. Orchestras that ask musicians to play behind a screen have reported hiring a wider range of players. When a judgement really matters, it is worth asking what we expected before we looked."],
    falta: ['When the signal is weak or ambiguous, the prediction tends to win.', 'For that reason, wine should only be sold in restaurants.', 'Nobody has managed to repeat the experiment since then.'],
    res: [['Why do some orchestras use a screen?', 'have reported hiring a wider range of players'], ['What do our brains do before information arrives?', 'they predict what is about to happen and then adjust the prediction']],
    idea: ['What we expect influences what we perceive, so important judgements need safeguards.', 'Expensive wine is always better than cheap wine.', 'Musicians play better when nobody can see them.'],
    tit: ['Tasting the Price', 'A History of Orchestras', 'How Wine Is Made'] },
  { id: 'tren', k: 'narr', p: [
    "The train stopped in the middle of a field, {without|beyond|among} any explanation, at ten past nine in the evening. At first the passengers only {sighed|danced|cooked} and looked at their phones. After an hour, the lights went out, and the carriage became so {dark|cheap|polite} that people started using their screens as candles. {Somebody|Nobody|Everything} laughed, rather nervously.",
    "Then a boy of about nine opened a box and announced that he had a chess set with two missing pieces. [[+]] Within minutes there was a tournament, with a bottle cap for a queen and a button for a bishop. A nurse who had not played since school beat a man who claimed to be the champion of his village.",
    "When the engine finally started again, shortly after midnight, there was an odd moment of disappointment. People gathered their coats slowly. The boy counted the pieces twice and found that he now had one too many: somebody had left him a small silver coin, with a note that said it would make a better queen."],
    falta: ['He asked whether anyone was brave enough to play him.', 'He complained to the driver about the delay.', 'He said that he hated games and wanted to sleep.'],
    res: [['What replaced the missing queen at first?', 'a bottle cap for a queen'], ['How did passengers feel when the train started moving?', 'there was an odd moment of disappointment']],
    idea: ['An unexpected delay allowed a group of strangers to enjoy one another’s company.', 'Trains should carry more candles.', 'Chess is too difficult for young children.'],
    tit: ['The Midnight Tournament', 'Railway Safety Rules', 'The Champion of the Village'] },
  { id: 'pulpo', k: 'expo', p: [
    "An octopus has about as many nerve cells as a dog, but they are {arranged|invited|punished} in a very different way. {Roughly|Angrily|Legally} two thirds of them are in its arms. Each arm can taste, touch and even make simple {decisions|promises|sandwiches} without {consulting|painting|insulting} the brain, rather like an employee who does not need to ask the manager about everything.",
    "This unusual design has made the animal a favourite of researchers who study intelligence. Octopuses have learned to open jars, to recognise individual people and to escape from tanks that were supposed to be secure. [[+]] Most species live for only one or two years and receive no teaching from their parents.",
    "That last fact is perhaps the most surprising. In mammals and birds, intelligence usually goes together with long lives and close families, because learning takes time. The octopus does almost everything alone and in a hurry. It reminds us that there may be more than one road to a clever mind, and that ours is simply the one we know best."],
    falta: ['What is more, they manage all this without a long childhood.', 'However, they are unable to learn anything new.', 'For this reason, they are often kept as pets by children.'],
    res: [['Where are most of the nerve cells of an octopus?', 'two thirds of them are in its arms'], ['Why is intelligence usually linked to long lives?', 'because learning takes time']],
    idea: ['The octopus shows that intelligence can develop in ways very different from ours.', 'Dogs are more intelligent than octopuses.', 'Animals with short lives cannot solve problems.'],
    tit: ['A Different Kind of Clever', 'How to Keep an Octopus at Home', 'Why Dogs Love Their Families'] },
  { id: 'panadero', k: 'narr', p: [
    "Nobody in the village could {remember|measure|invent} a morning without the smell of bread, so when the bakery stayed {closed|fresh|hungry} one Tuesday, half the street gathered outside. Mr Olsen had {sprained|sold|whispered} his wrist. He stood in the doorway with his arm in a scarf and {apologised|competed|evaporated} as if he had committed a crime.",
    "It was the schoolteacher who spoke first. She said that she had two hands, no experience and an hour before class. [[+]] By the end of the week there was a list on the door with fourteen names, including the postman and a retired judge who insisted on weighing everything twice.",
    "The bread was uneven, and on Thursday it was frankly terrible. Mr Olsen, who had always worked alone, sat on a stool and gave instructions. He discovered that he liked talking about his work, and that he had been doing it in silence for thirty-one years. When his wrist healed, the list stayed on the door."],
    falta: ['Others quickly offered what time they had.', 'Everyone else went home to wait for the bus.', 'The bakery was sold to a company from the city.'],
    res: [['How did the judge behave in the bakery?', 'insisted on weighing everything twice'], ['What did Mr Olsen discover about himself?', 'He discovered that he liked talking about his work']],
    idea: ['An accident led a solitary baker to enjoy sharing his work with his neighbours.', 'Teachers should learn how to bake bread.', 'Bread is healthier when it is made by hand.'],
    tit: ['Fourteen Names on the Door', 'A Recipe for Perfect Bread', 'The Judge Who Became a Postman'] },
  { id: 'mapas', k: 'expo', p: [
    "Every flat map of the world is, in a sense, a {lie|song|meal}. The Earth is round, and a curved surface cannot be flattened without {stretching|whispering|hiring} some part of it. The map that hangs in many classrooms was {designed|eaten|forgiven} in the sixteenth century to help sailors, because a straight line on it {corresponds|complains|belongs} to a constant compass direction.",
    "For navigation, it was a brilliant solution. As a picture of the world, however, it has a serious weakness. The further a country lies from the equator, the larger it appears. [[+]] Generations of pupils have grown up with a mistaken idea of which places are big and which are small.",
    "Other maps preserve area but distort shape, so that the continents look as if they were melting. There is no perfect answer, only a choice about which error to accept. The useful question is not whether a map is true, but what it was made for. Once we know that, we can decide whether it is the right map for us."],
    falta: ['Greenland, for example, looks similar in size to Africa, although Africa is about fourteen times larger.', 'The equator, for example, was discovered by a sixteenth-century teacher.', 'Sailors, for example, no longer need to travel by sea.'],
    res: [['Who was the classroom map originally made for?', 'in the sixteenth century to help sailors'], ['What question should we ask about a map?', 'what it was made for']],
    idea: ['All flat maps distort reality, so we should judge them by their purpose.', 'Modern maps no longer contain errors.', 'Sailors prefer maps without straight lines.'],
    tit: ['Choosing the Right Error', 'The Melting of the Continents', 'A Day in a Classroom'] },
  { id: 'taxi', k: 'narr', p: [
    "On his first night as a taxi driver, Samir got {lost|paid|tall} three times. The fourth passenger, an elderly man with a {violin|volcano|verdict} case, noticed the panic in his eyes and {calmly|rarely|illegally} told him to turn off the machine that was giving directions. 'I have lived here for seventy years,' he said. 'Let me {show|owe|lend} you the city.'",
    "They drove slowly past the theatre where he had played his first concert, and past a car park that had once been an orchard. [[+]] Samir forgot to start the meter. When they arrived, the old man counted out the fare anyway, and added that a good driver should know what a street used to be.",
    "Samir kept that advice. He began to ask each passenger for one story about the place where they got out, and he wrote the best ones on the back of old receipts. After two years he no longer needed directions, and he had a shoebox full of a city that did not appear on any screen."],
    falta: ['At each corner there was a name, a joke or a small tragedy.', 'At each corner the police asked them to stop the car.', 'At each corner the old man asked to get out and walk.'],
    res: [['What had the car park been in the past?', 'had once been an orchard'], ['Where did Samir write the stories?', 'he wrote the best ones on the back of old receipts']],
    idea: ['A passenger taught a new driver to know the city through its stories.', 'Taxi drivers earn more money at night.', 'Machines that give directions are always wrong.'],
    tit: ['What a Street Used to Be', 'Violin Lessons for Beginners', 'The End of the Orchards'] },
  { id: 'elecciones', k: 'expo', p: [
    "It seems obvious that more choice is better. A supermarket that {offers|hides|paints} forty kinds of jam should sell more than one that offers six. Yet when researchers {tested|tasted|trusted} this idea, they found something {unexpected|unpaid|unwashed}: in some situations, people who faced the larger display were more likely to stop and look, but {less|more|equally} likely to buy anything.",
    "One explanation is that every option we reject has a cost. With six jams, we compare and decide; with forty, we begin to imagine the better jam that we might have missed. [[+]] The result can be delay, regret or no decision at all.",
    "The effect does not appear everywhere, and later studies have produced mixed results. It seems to be strongest when the options are difficult to compare and when we have no clear preference in advance. This offers a modest piece of advice. Before facing a long list, whether of jams, courses or careers, it helps to write down the two or three things that matter most."],
    falta: ['The more alternatives there are, the easier it is to picture that mistake.', 'The more jams we eat, the healthier we become.', 'The more shops there are, the lower the price of sugar.'],
    res: [['What can happen when there are too many options?', 'The result can be delay, regret or no decision at all.'], ['When is the effect strongest?', 'when the options are difficult to compare and when we have no clear preference in advance']],
    idea: ['Too many options can make deciding harder, so it helps to set priorities first.', 'Supermarkets should stop selling jam.', 'Researchers agree that choice is always harmful.'],
    tit: ['The Cost of Forty Jams', 'How to Open a Supermarket', 'The Perfect Breakfast'] },
  { id: 'invierno', k: 'narr', p: [
    "The research station had {been|gone|made} without sunlight for nine weeks when the argument about the kettle {began|ended|rained}. Looking back, everyone {agreed|arrived|argued} that it had nothing to do with the kettle. Twelve people had been living in four rooms, and the same joke had been told so many times that it had lost its {beginning|passport|temperature}.",
    "Dr Amara, who was in charge, did not raise her voice. She put a calendar on the wall and asked each person to choose one evening. [[+]] The geologist taught them to fold paper birds. The cook, who hardly ever spoke, recited a poem in a language that nobody else knew.",
    "On the day the sun returned, it stayed above the horizon for barely four minutes. They all stood outside in the cold to watch it, and nobody said a word. The calendar was nearly full by then. Years later, what they remembered best was not the light but the evenings, and a long row of paper birds hanging above a perfectly ordinary kettle."],
    falta: ['On that evening, they would have to teach the others something.', 'On that evening, they would be allowed to leave the station.', 'On that evening, the heating would be turned off to save fuel.'],
    res: [['What was the real cause of the argument?', 'Twelve people had been living in four rooms'], ['What did the group remember best?', 'what they remembered best was not the light but the evenings']],
    idea: ['Sharing what they knew helped an isolated group to live together.', 'Scientific stations need better kettles.', 'The sun is not necessary for human health.'],
    tit: ['Evenings Without Sun', 'How to Fold Paper', 'The Geology of the Pole'] },
  { id: 'lenguas', k: 'expo', p: [
    "About seven thousand languages are spoken today, but they are far from {equal|edible|early} in size. A few dozen are used by {billions|bicycles|buildings} of people, while thousands survive in a single valley or on a single island. Linguists {estimate|celebrate|imitate} that a large share of them could {disappear|dissolve|disagree} within this century.",
    "A language rarely dies because its speakers forget it. It usually fades when parents decide that another language will give their children a better future. [[+]] Within two generations, a whole way of naming plants, winds and relatives can be gone.",
    "Some communities have managed to reverse the process. They have opened nursery schools where only the old language is spoken, created radio programmes and added missing words for modern objects. These efforts work best when the language is useful in daily life and not only admired in ceremonies. A language, it seems, is less like a monument than like a garden: it stays alive only if somebody keeps using it."],
    falta: ['The choice is understandable, but its effects are difficult to undo.', 'The choice is made by linguists at a yearly meeting.', 'The choice has no effect on the way people speak.'],
    res: [['Why do languages usually fade?', 'when parents decide that another language will give their children a better future'], ['When do efforts to save a language work best?', 'when the language is useful in daily life']],
    idea: ['Languages survive when people have practical reasons to use them every day.', 'Small languages are easier to learn than large ones.', 'Radio programmes have destroyed many languages.'],
    tit: ['A Garden, Not a Monument', 'Plants of a Single Valley', 'The Best Language for Business'] },
  { id: 'partido', k: 'narr', p: [
    "With ten minutes {left|lost|late}, the coach looked along the bench and {pointed|prayed|painted} at Leo, who had not played a single minute all season. For a second he assumed there had been a {mistake|medal|museum}. Then he stood up so quickly that he {knocked|voted|boiled} over a bottle of water.",
    "He would like to be able to say that he scored. In fact, he touched the ball four times and lost it once. [[+]] When the opposing striker fell, Leo was the nearest player, and he stopped to help him up instead of running back to defend. The crowd whistled.",
    "They lost by one goal. In the changing room, nobody mentioned it, and Leo wished the floor would open. The next morning there was a message from a number he did not know. The striker had broken a bone in his foot, and the doctor had told him that another step would have made it far worse. Leo has never framed a medal, but he has kept that message."],
    falta: ['What people remember is something else.', 'After that, the referee cancelled the match.', 'As a result, he was named player of the season.'],
    res: [['How did the crowd react to what Leo did?', 'The crowd whistled.'], ['What did the doctor say about the injury?', 'another step would have made it far worse']],
    idea: ['A decision that looked like a mistake turned out to be the one that mattered.', 'Coaches should let every player take part.', 'Broken bones are common in winter.'],
    tit: ['The Nearest Player', 'How to Win in Ten Minutes', 'A Season of Medals'] },
  { id: 'reparar', k: 'expo', p: [
    "Twenty years ago, a broken toaster was {taken|told|taught} to a repair shop. Today it is usually thrown away, because a new one costs {less|louder|lesser} than an hour of a technician's time. {Multiplied|Married|Melted} by millions of homes, this simple calculation has produced one of the fastest-growing kinds of {waste|wealth|weather} in the world.",
    "Design is part of the problem. Batteries are glued in place, cases have no visible screws, and spare parts are sold only to official services. [[+]] In response, several governments have passed laws that oblige manufacturers to offer parts and instructions for a number of years after a product is sold.",
    "Volunteers have not waited for the law. In many towns, so-called repair cafés open once or twice a month, and neighbours bring lamps, radios and trousers to be mended for free. Organisers say that the objects matter, but that the conversations matter more. People who have once opened a broken machine, they argue, never look at a shop window in quite the same way."],
    falta: ['Even people who would like to fix their own devices often find it impossible.', 'Even so, batteries have become much cheaper to eat.', 'Even children know how to build a toaster nowadays.'],
    res: [['Why are broken toasters usually thrown away?', "a new one costs less than an hour of a technician's time"], ['What do some new laws require?', 'oblige manufacturers to offer parts and instructions for a number of years']],
    idea: ['Cheap, sealed products discourage repair, but laws and volunteers are pushing back.', 'Repairing objects is dangerous and should be forbidden.', 'New toasters last longer than old ones.'],
    tit: ['The Return of the Screwdriver', 'The Best Toasters of the Year', 'Cafés Around the World'] },
];

// ---------- Conversaciones ----------
// esc: la situación (se oye). gaps: huecos sobre la situación. t: [lo que oyes, respuesta buena, mala, mala]. res: resumen modelo.
export const DIALOGOS = [
  { id: 'trabajo', n: 'Extra time for an essay', con: 'Professor Lane',
    esc: "You are talking to Professor Lane after her history class. Your essay is due on Friday, but the book you need has been borrowed by another student until next week. You want to ask whether you can have more time or use a different source.",
    gaps: ['Your essay is due on {Friday}.', 'The book you need has been {borrowed} by another student.', 'You want to ask for more time or a different {source}.'],
    t: [['Hello. You look a little worried. Is it about the essay?', "Yes, it is. I can't get hold of the main book before the deadline.", 'No, I really enjoyed the lecture on Monday.', 'Yes, I handed it in last Friday.'],
      ["I see. Have you checked whether the library has an electronic copy?", "I have, but they only offer the first two chapters online.", 'Yes, the library opens at nine in the morning.', 'No, I prefer to read novels on paper.'],
      ["That's a pity. Which chapter do you actually need?", 'The fifth one, on trade routes, because it is the basis of my argument.', 'I need a chapter that is short and easy.', 'I think chapters are usually numbered.'],
      ["I could lend you my own copy until tomorrow, or give you an extension until Monday. Which would help more?", 'Borrowing your copy would be ideal. I can photograph the chapter tonight and return it first thing tomorrow.', 'An extension is a kind of document.', 'Either way, I would rather not write it.'],
      ['Fine. Come to my office at four and it will be on the desk.', "Thank you so much. I'll be there at four, and I'll hand in the essay on time.", "Great, I'll see you at your house then.", 'Sorry, I do not have a desk.']],
    res: "I talked to Professor Lane because the book I needed for my essay was on loan. The library only had two chapters online, so she offered either an extension or her own copy. I chose to borrow her copy, which I will collect from her office at four, photograph and return tomorrow, so I can still meet Friday's deadline." },
  { id: 'piso', n: 'A noisy flatmate', con: 'Maya, your flatmate',
    esc: "You share a flat with Maya, who has started to practise the drums every evening. You have exams in two weeks and cannot concentrate. You like Maya and do not want to argue, but you need to find a solution.",
    gaps: ['Maya has started to practise the {drums} every evening.', 'You have exams in two {weeks}.', 'You need to find a solution without starting an {argument}.'],
    t: [['Hey! Did you hear the new rhythm I was working on last night?', 'I did, and you are getting better. Actually, could we talk about the practice times?', 'No, I was at the cinema all week.', 'Yes, and I have already sold my drums.'],
      ["Oh no. Have I been disturbing you?", "A little. My exams start in two weeks, and I study best in the evening.", 'Not at all, I have never lived with anyone.', 'Yes, you should stop playing for ever.'],
      ["I'm sorry, I had no idea. The problem is that I work in the mornings.", 'What about the late afternoon? I am usually at the library until seven.', 'Then you should look for a different job.', 'Mornings are the first part of the day.'],
      ["Late afternoon could work from Monday to Thursday, but I finish late on Fridays.", "That's fine. I don't study on Fridays, so you can play as late as you like.", 'In that case, Fridays should be cancelled.', 'I finished my exams last Friday.'],
      ["Perfect. And I could borrow some practice pads, which are much quieter.", "That would be wonderful. I'll cook on Friday to thank you.", "I don't think you need to practise.", 'I would rather have louder ones.']],
    res: "I told my flatmate Maya that her drum practice was making it hard for me to study for my exams. She had not realised and apologised. As she works in the mornings, we agreed that she will play in the late afternoon from Monday to Thursday, while I am at the library, and on Friday evenings. She will also borrow quieter practice pads." },
  { id: 'beca', n: 'Joining a research project', con: 'Dr Osei',
    esc: "You have seen a notice about a research project on urban bees. Dr Osei is looking for two student assistants for the spring term. You have no laboratory experience, but you have kept bees with your family for years.",
    gaps: ['The research project is about urban {bees}.', 'Dr Osei is looking for two student {assistants}.', 'You have no {laboratory} experience.'],
    t: [['Good morning. How can I help you?', 'Good morning. I saw your notice about the bee project, and I would like to know more about the position.', "I'm fine, thanks. And you?", 'I lost my keys near your office.'],
      ['Certainly. Do you have any experience in a laboratory?', "Not in a laboratory, but I've looked after my family's hives since I was ten.", 'Yes, I have seen one on television.', 'No, because laboratories are dangerous.'],
      ["That's more useful than you might think. Are you comfortable recording data every week?", 'Very. I already keep a notebook with temperatures and the weight of each hive.', 'I am more comfortable on the sofa.', 'Data is the plural of datum.'],
      ["Impressive. The visits are on Saturday mornings, and they start at seven. Is that a problem?", "Not at all. I'm an early riser, and I don't have any classes at the weekend.", 'Yes, seven is an odd number.', 'I usually have lunch on Saturdays.'],
      ["Excellent. Send me a short email with your notebook attached, and I'll reply by Thursday.", "I'll send it this afternoon. Thank you for your time, Dr Osei.", "I'm afraid I don't know how to read.", "Thursday is a good day for cleaning."]],
    res: "I asked Dr Osei about the student positions on her urban bee project. Although I have no laboratory experience, she was interested in the years I have spent looking after my family's hives and recording data about them. The visits take place on Saturdays at seven, which suits me. I will email her my notebook today, and she will answer by Thursday." },
  { id: 'viaje', n: 'A change of plans', con: 'Leo, a friend from class',
    esc: "You and your friend Leo are organising a weekend trip for the hiking club. The weather forecast has just changed: there will be heavy snow in the mountains on Saturday. Twenty students have already paid.",
    gaps: ['You are organising a trip for the {hiking} club.', 'There will be heavy {snow} on Saturday.', 'Twenty students have already {paid}.'],
    t: [["Have you seen the forecast? It's a disaster!", "I have. I don't think it would be responsible to take twenty people up there in heavy snow.", 'Yes, I love the beach in summer.', 'No, I have never organised anything.'],
      ['I agree, but they have already paid. Should we cancel and give the money back?', "Let's not cancel yet. We could move the trip to the valley, which is much lower.", 'We should keep the money and say nothing.', 'Money is usually made of paper.'],
      ['The valley? Is there anything interesting to do there?', 'There is a marked path along the river and a small museum in case it rains.', 'Yes, the valley is between two mountains.', 'No, and that is why I suggested it.'],
      ['That sounds good. What about the bus? We booked it to the top station.', "I'll phone the company this morning. The valley is closer, so it may even be cheaper.", 'We can walk to the top station instead.', 'The bus has four wheels and a driver.'],
      ["Great. Then I'll write to the group. What should I tell them?", 'Explain the change and the reason, and offer a refund to anyone who prefers not to come.', 'Tell them that snow is frozen water.', 'Tell them that the trip was your idea.']],
    res: "Leo and I discussed our hiking trip, because heavy snow is forecast for Saturday and twenty students have already paid. Instead of cancelling, we decided to move it to the valley, where there is a river path and a museum. I will ask the bus company to change the booking, and Leo will inform the group and offer refunds to those who prefer not to come." },
  { id: 'horario', n: 'Choosing a course', con: 'Ms Ferreira, an academic adviser',
    esc: "You are a first-year student and you want to take an introduction to economics next term. However, it takes place at the same time as your compulsory writing course. You have an appointment with Ms Ferreira, your academic adviser.",
    gaps: ['You want to take an introduction to {economics}.', 'It clashes with your {compulsory} writing course.', 'Ms Ferreira is your academic {adviser}.'],
    t: [['Come in and take a seat. What can I do for you today?', "I'd like to take economics next term, but it clashes with my writing course.", 'I would like a coffee with milk, please.', 'I have come to repair the seat.'],
      ['Let me look. You are right: both are on Tuesday at ten. Is there a reason to take economics now?', 'Yes. I need it before I can choose business as my main subject next year.', 'No, Tuesday comes after Monday.', 'Because ten is my favourite number.'],
      ["In that case, it makes sense. We do have an evening group for the writing course, on Wednesdays.", "That could work. Do you know whether there are any places left?", 'I usually write with my right hand.', 'Then I will leave the university.'],
      ['There are two, but I have to warn you that it finishes at nine at night.', "That's all right. I live on campus, so getting home late isn't a problem.", 'Two is not enough for the whole class.', 'I go to bed every night.'],
      ["Good. Shall I make the change now, or would you like to think it over?", 'Please make the change now, before the last places go.', 'I think with my brain.', 'Yes, I would like both of them to be cancelled.']],
    res: "I met my adviser, Ms Ferreira, because the economics course I need in order to choose business clashes with my compulsory writing course. She suggested the evening writing group on Wednesdays, which still has two places, although it finishes at nine. As I live on campus, that is not a problem, so I asked her to make the change straight away." },
  { id: 'presentacion', n: 'Preparing a presentation', con: 'Aiko, your partner in a seminar',
    esc: "You and Aiko have to give a presentation on renewable energy next Monday. You have done the research, but the slides are not ready, and Aiko has just told you that she feels nervous about speaking in public.",
    gaps: ['The presentation is about renewable {energy}.', 'The {slides} are not ready yet.', 'Aiko feels {nervous} about speaking in public.'],
    t: [["I can't sleep. I keep imagining that I forget every word on Monday.", "I used to feel exactly like that. What part worries you most?", 'You should buy a more comfortable bed.', 'Monday is the day of the presentation.'],
      ['The beginning. If I get through the first minute, I am usually all right.', 'Then let me do the introduction, and you can start with the part you know best.', 'The beginning comes before the end.', 'In that case, you should speak for longer.'],
      ["Really? That would help a lot. I know the section on wind power almost by heart.", "Perfect. You take wind power, and I'll cover solar energy and the conclusion.", 'Wind power comes from the heart.', 'I have never heard of wind.'],
      ["And the slides? I'm quite good at design.", "Brilliant. I'll send you my notes tonight, so you can work on them tomorrow.", "Slides are in the children's park.", 'I would prefer them to be ugly.'],
      ["Deal. Could we rehearse once before Monday?", "Of course. Let's meet on Sunday at five and practise it twice, with a timer.", 'No, rehearsing brings bad luck.', 'We rehearsed it last month in another country.']],
    res: "Aiko told me that she was anxious about our presentation on renewable energy, especially the first minute. To help her, I will give the introduction, solar energy and the conclusion, while she will explain wind power, which she knows very well. I will send her my notes tonight so that she can design the slides, and we will rehearse on Sunday at five." },
  { id: 'museo', n: 'A summer job', con: 'Mr Novak, the museum manager',
    esc: "You have applied for a summer job as a guide in a science museum. The manager, Mr Novak, has invited you to a short interview. The job involves explaining experiments to groups of children.",
    gaps: ['You have applied for a job as a {guide}.', 'The interview is with the museum {manager}.', 'You would explain {experiments} to children.'],
    t: [['Thank you for coming. Why would you like to work with us?', 'Because I enjoy explaining science, and I have helped younger students with their homework for two years.', 'Because it is raining and I needed a roof.', 'Because I do not like working.'],
      ['Good. Imagine that a child keeps interrupting you. What would you do?', "I would give that child a small role in the experiment, so the energy goes into something useful.", 'I would ask the parents for money.', 'I would finish the visit at once.'],
      ["I like that. How would you explain electricity to a group of seven-year-olds?", "I'd use a balloon and their own hair: they can see it before I give it a name.", "I'd ask them to read a university textbook.", "I'd explain that electricity is expensive."],
      ["Clever. The job requires working two weekends a month. Would you be available?", 'Yes. I would only need to know the dates a couple of weeks in advance.', 'Weekends have two days.', 'No, I was available last year.'],
      ["That's reasonable. Is there anything you would like to ask me?", 'Yes. Is there a training period before guides lead their first group?', 'Yes. What is your favourite colour?', 'No, I have forgotten who you are.']],
    res: "I had an interview with Mr Novak for a summer job as a guide in a science museum. He asked why I wanted the job, how I would deal with a child who interrupts and how I would explain electricity to young children. The job includes two weekends a month, which I accepted if I am told in advance. Finally, I asked him about training." },
  { id: 'huerto', n: 'A garden on campus', con: 'Ravi, the president of the student council',
    esc: "You would like to turn an empty car park on campus into a community garden. You have asked Ravi, the president of the student council, to support the idea. He thinks it is interesting, but he is worried about the cost.",
    gaps: ['You want to create a community {garden}.', 'The place is an {empty} car park.', 'Ravi is worried about the {cost}.'],
    t: [["So, tell me about this garden. Why that car park?", "It has been empty since the new one opened, and it gets sunlight for most of the day.", 'Because I need to park my car there.', 'Because gardens are usually green.'],
      ["Fair enough. But who would pay for the soil, the tools and the water?", "A local garden centre has offered us tools, and we could use rainwater from the gym roof.", 'You would, because you are the president.', 'Nobody pays for the sun.'],
      ['And what happens in summer, when the students go home?', "The staff and the neighbours would take turns. Eleven people have already signed up.", 'In summer the weather is warmer.', 'The garden would go home as well.'],
      ["You have clearly thought about it. What do you need from the council?", 'A letter of support, and ten minutes at your next meeting to present the plan.', 'I need a holiday and a new phone.', 'I need you to dig the garden tonight.'],
      ["The next meeting is on the twelfth. Can you bring a budget by then?", "Yes. I'll send it to you two days before, so you have time to read it.", 'No, I would rather bring a cake.', 'The twelfth comes after the eleventh.']],
    res: "I asked Ravi to support my plan to turn an empty car park into a community garden. He was worried about money and about the summer holidays. I explained that a garden centre will provide tools, that we can use rainwater, and that staff and neighbours will help in summer. I will present the plan and a budget at the council meeting on the twelfth." },
];

// ---------- Escenas para describir (dibujos propios) ----------
// Muñeco: x,y = pies; s = escala; c = color de la ropa; p = piel; h = pelo; b = brazos [izq, der] en dx,dy desde el hombro; si = sentado
const gente = (x, y, s, c, p, h, b = [[-14, 34], [14, 34]], o = {}) => {
  const L = (x1, y1, x2, y2, col, w) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pier = o.si ? L(-7, -44, 16, -42, o.pan || '#33475B', 11) + L(16, -42, 17, -4, o.pan || '#33475B', 10) : L(-7, -46, o.paso ? -15 : -8, -3, o.pan || '#33475B', 10) + L(7, -46, o.paso ? 16 : 8, -3, o.pan || '#33475B', 10);
  return `<g transform="translate(${x} ${y}) scale(${s * (o.gira ? -1 : 1)} ${s})">${L(-12, -88, -12 + b[0][0], -88 + b[0][1], p, 8)}${pier}<rect x="-17" y="-98" width="34" height="58" rx="13" fill="${c}"/>${L(12, -88, 12 + b[1][0], -88 + b[1][1], p, 8)}<circle cx="0" cy="-116" r="15" fill="${p}"/><path d="M-16-114a16 17 0 0 1 32 0c-5-8-12-10-19-9-6 1-10 4-13 9Z" fill="${h}"/>${o.largo ? `<path d="M-16-116c-5 12-4 22-1 29l7-4c-3-8-2-16 0-24Z" fill="${h}"/>` : ''}${o.mas || ''}</g>`;
};
const arbol = (x, y, s, c = '#4F7F2A') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0L-3-60H4L6 0Z" fill="#7A5236"/><circle cx="0" cy="-86" r="34" fill="${c}"/><circle cx="-24" cy="-68" r="22" fill="${c}"/><circle cx="24" cy="-70" r="23" fill="${c}"/></g>`;
const P1 = '#F1C9A5', P2 = '#8D5B3C', P3 = '#D9A37A', N = '#2B2320', R = '#8A4B2A', G = '#C9C4BA';
const lluvia = Array.from({ length: 34 }, (_, i) => `<path d="M${(i * 53) % 480} ${(i * 37) % 210}l-5 14" stroke="#B9D3E3" stroke-width="2"/>`).join('');
export const ESCENAS = [
  { id: 'mercado', n: 'Un mercado', svg: `<rect width="480" height="300" fill="#FBE3AE"/><rect y="232" width="480" height="68" fill="#D8B78A"/><path d="M60 96h250l16 40H44Z" fill="#C93C1C"/><path d="M110 96h46l4 40h-54Zm96 0h46l8 40h-50Z" fill="#fff"/><path d="M62 136v110M308 136v110" stroke="#7A5236" stroke-width="7"/>${gente(180, 250, 1, '#2A6C70', P2, N, [[-20, 18], [40, 14]], { largo: 1 })}<rect x="52" y="198" width="266" height="50" fill="#8A5A34"/>${[70, 96, 122].map(x => `<circle cx="${x}" cy="192" r="12" fill="#E8792B"/>`).join('')}${[222, 246, 270, 294].map(x => `<circle cx="${x}" cy="193" r="11" fill="#5E9B3C"/>`).join('')}${gente(382, 270, 1.08, '#1D5C8F', P1, G, [[-40, 14], [16, 36]])}<path d="M388 190h34l-5 44h-24Z" fill="#EAD9B8"/>`,
    modelo: "The picture shows a busy market stall on what appears to be a sunny morning. A young woman in a green top is handing something to an elderly man, who is holding a cloth bag. The counter is covered with oranges and apples, neatly arranged under a red and white awning. Judging by their gestures, they probably know each other well." },
  { id: 'lluvia', n: 'Una calle con lluvia', svg: `<rect width="480" height="300" fill="#7F95A6"/><rect x="20" y="50" width="120" height="190" fill="#5D7182"/><rect x="150" y="20" width="110" height="220" fill="#4C6072"/><rect x="330" y="40" width="130" height="200" fill="#5D7182"/>${[[36, 70], [86, 70], [36, 120], [166, 46], [214, 46], [166, 100], [214, 150], [350, 64], [400, 64], [350, 118]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="32" fill="#F8D384"/>`).join('')}<rect y="240" width="480" height="60" fill="#3B4A57"/>${lluvia}${gente(280, 276, 1.1, '#C93C1C', P3, R, [[-12, 30], [18, -22]], { largo: 1, paso: 1 })}<path d="M232 118a72 56 0 0 1 144 0Z" fill="#F2B33D"/><path d="M304 62v92" stroke="#2B2320" stroke-width="4"/><g fill="#7A5236"><rect x="180" y="242" width="46" height="20" rx="9"/><circle cx="176" cy="240" r="12"/><path d="M186 258v18M196 258v18M212 258v18M222 258v18M226 246l12-12" stroke="#7A5236" stroke-width="6" stroke-linecap="round"/></g><path d="M188 246Q232 226 264 214" stroke="#EAF0EE" stroke-width="2.5" fill="none"/>`,
    modelo: "This image depicts a person walking a small brown dog along a wet street in the pouring rain. She is sheltering under a bright yellow umbrella, which stands out against the grey buildings behind her. Several windows are lit, so it is probably late afternoon. Despite the awful weather, she seems determined to finish the walk." },
  { id: 'cocina', n: 'Una cocina', svg: `<rect width="480" height="300" fill="#EAF0EE"/><rect y="246" width="480" height="54" fill="#C6A77E"/><rect x="24" y="36" width="130" height="60" rx="4" fill="#2A6C70"/><rect x="330" y="36" width="126" height="60" rx="4" fill="#2A6C70"/><rect x="184" y="30" width="116" height="84" fill="#A9D3EA"/><path d="M242 30v84M184 72h116" stroke="#fff" stroke-width="6"/>${gente(170, 262, 1.1, '#E8792B', P1, N, [[-8, 34], [34, 34]])}${gente(312, 262, .86, '#5E9B3C', P1, R, [[-30, 26], [26, 24]], { largo: 1 })}<rect x="60" y="188" width="370" height="20" fill="#F7F3EA"/><rect x="70" y="208" width="350" height="54" fill="#8FB3B0"/><path d="M196 164h60v24h-60Z" fill="#6B7680"/><path d="M186 166h80" stroke="#48636C" stroke-width="5"/><path d="M212 154q8-10 0-20M236 154q8-10 0-20" stroke="#B9C6C9" stroke-width="4" fill="none"/><circle cx="352" cy="180" r="9" fill="#C93C1C"/><circle cx="372" cy="181" r="8" fill="#C93C1C"/><rect x="96" y="182" width="56" height="7" rx="3" fill="#C79A63"/>`,
    modelo: "In this picture, an adult and a child are cooking together in a bright, tidy kitchen. The adult is stirring a steaming pot, while the child is reaching for some tomatoes on the counter. They could be a father and his daughter preparing lunch. What strikes me most is how concentrated they both look, as if it were a family tradition." },
  { id: 'parque', n: 'Un parque', svg: `<rect width="480" height="300" fill="#A9D3EA"/><circle cx="410" cy="54" r="26" fill="#F2B33D"/><path d="M0 190Q120 150 250 184T480 176V300H0Z" fill="#8DBB63"/><path d="M0 236Q200 206 480 240V300H0Z" fill="#6FA548"/>${arbol(96, 236, 1.7)}<path d="M138 230h120M138 212h120M150 230v24M246 230v24" stroke="#7A5236" stroke-width="8"/>${gente(196, 256, .95, '#6B4FA0', P2, N, [[12, 26], [14, 24]], { si: 1 })}<path d="M196 190l20-6 4 20-20 6Z" fill="#fff"/>${gente(366, 266, .78, '#C93C1C', P3, N, [[-12, 28], [18, -26]], { paso: 1 })}<path d="M392 174L440 92" stroke="#48636C" stroke-width="1.5"/><path d="M440 60l20 26-20 26-20-26Z" fill="#E8792B"/><path d="M440 112q-8 10 0 18t-4 16" stroke="#C93C1C" stroke-width="3" fill="none"/>`,
    modelo: "The photo was taken in a park on a clear day. In the foreground, a woman is sitting on a bench in the shade of a large tree, absorbed in a book. On the right, a child is running with an orange kite. Although they are close to each other, they seem to be enjoying the afternoon in completely different ways." },
  { id: 'biblioteca', n: 'Una biblioteca', svg: `<rect width="480" height="300" fill="#F3E6CF"/>${[30, 78, 126].map(y => `<rect x="20" y="${y + 34}" width="440" height="6" fill="#7A5236"/>${Array.from({ length: 27 }, (_, i) => `<rect x="${26 + i * 16}" y="${y + (i % 3) * 3}" width="${11 + (i % 2) * 2}" height="${34 - (i % 3) * 3}" fill="${['#1D5C8F', '#C93C1C', '#1B7A6E', '#F2B33D', '#6B4FA0'][(i * 7 + y) % 5]}"/>`).join('')}`).join('')}<rect y="250" width="480" height="50" fill="#B98C5C"/>${gente(170, 268, 1.1, '#1B7A6E', P3, N, [[10, 30], [26, 28]], { si: 1 })}${gente(392, 270, 1.12, '#A62F5B', P1, G, [[-18, -24], [14, 34]], { largo: 1 })}<rect x="150" y="206" width="170" height="10" fill="#7A5236"/><path d="M160 216v60M310 216v60" stroke="#7A5236" stroke-width="8"/><path d="M208 204h56l10-40h-56Z" fill="#48636C"/><rect x="282" y="190" width="30" height="6" fill="#C93C1C"/><rect x="280" y="198" width="34" height="7" fill="#F2B33D"/>`,
    modelo: "This is a scene in a library, with shelves full of colourful books covering the whole wall. A student is sitting at a desk and typing on a laptop, next to a small pile of books. Behind him, a grey-haired woman, possibly the librarian, is reaching for a volume. The atmosphere is quiet, which suggests that exams may be approaching." },
  { id: 'estacion', n: 'Una estación', svg: `<rect width="480" height="300" fill="#D7E3E6"/><path d="M0 20H480L440 52H40Z" fill="#48636C"/><rect y="236" width="480" height="64" fill="#B8B2A6"/><rect y="236" width="480" height="7" fill="#F2B33D"/><rect x="0" y="112" width="300" height="118" rx="16" fill="#C93C1C"/>${[18, 74, 206].map(x => `<rect x="${x}" y="130" width="44" height="38" rx="5" fill="#BFE0EE"/>`).join('')}<rect x="130" y="126" width="62" height="100" rx="4" fill="#A52F15"/><path d="M161 126v100" stroke="#7C2210" stroke-width="3"/><circle cx="372" cy="88" r="26" fill="#fff" stroke="#10303C" stroke-width="5"/><path d="M372 88V70M372 88l12 8" stroke="#10303C" stroke-width="4" stroke-linecap="round"/>${gente(352, 280, 1.12, '#1D5C8F', P2, N, [[-26, 40], [18, -14]], { paso: 1 })}<rect x="288" y="222" width="38" height="54" rx="5" fill="#A8690A"/><path d="M296 222v-14h22v14" stroke="#7A5236" stroke-width="4" fill="none"/>${gente(438, 276, .96, '#F2B33D', P1, R, [[-18, -20], [12, 34]], { largo: 1 })}`,
    modelo: "The picture shows a railway platform where a red train is waiting with its doors closed. A man is walking along the platform, pulling a brown suitcase and raising one hand, perhaps to greet the woman standing on the right. The clock above them suggests that it is mid-afternoon. It could be either a reunion or a farewell." },
  { id: 'musico', n: 'Un músico en la calle', svg: `<rect width="480" height="300" fill="#F5C35E"/><path d="M0 60h110v180H0ZM370 40h110v200H370Z" fill="#C97B4A"/><path d="M24 90h36v50H24ZM400 74h40v54h-40ZM400 150h40v54h-40Z" fill="#7A3E22"/><rect y="236" width="480" height="64" fill="#A6785A"/>${gente(186, 272, 1.18, '#10303C', P3, N, [[10, 24], [22, 22]])}<g transform="rotate(-18 190 190)"><ellipse cx="178" cy="196" rx="22" ry="18" fill="#B5562A"/><ellipse cx="204" cy="196" rx="15" ry="13" fill="#B5562A"/><rect x="214" y="192" width="56" height="7" fill="#7A3E22"/><circle cx="182" cy="196" r="6" fill="#2B2320"/></g><path d="M136 276h64l-8 12h-48Z" fill="#2B2320"/><circle cx="158" cy="277" r="4" fill="#F2B33D"/><circle cx="172" cy="276" r="4" fill="#F2B33D"/>${gente(320, 276, 1, '#A62F5B', P1, R, [[10, 20], [-6, 20]], { largo: 1 })}${gente(368, 278, .72, '#1B7A6E', P1, R, [[-16, -18], [16, -18]])}`,
    modelo: "In this image, a street musician is playing the guitar while a woman and a little girl listen to him. A few coins are lying in the case in front of his feet. The warm light on the buildings suggests that the sun is about to set. The girl has raised both arms, so she may well be dancing to the music." },
  { id: 'acampada', n: 'Una acampada', svg: `<rect width="480" height="300" fill="#163561"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 71) % 480}" cy="${(i * 43) % 130}" r="${1 + (i % 3) * .6}" fill="#FFE9B8"/>`).join('')}<circle cx="396" cy="60" r="24" fill="#FFE9B8"/><path d="M0 200L90 96l70 84 70-104 96 120 60-58 94 90V300H0Z" fill="#0F2747"/><path d="M0 226Q240 200 480 230V300H0Z" fill="#20463A"/><path d="M50 262L120 156l72 106Z" fill="#F2743F"/><path d="M120 156l-20 106h42Z" fill="#8A2216"/><path d="M290 272l44-8M290 264l44 8" stroke="#7A5236" stroke-width="8" stroke-linecap="round"/><path d="M312 264c-20-12-6-28 0-44 8 14 22 30 0 44Z" fill="#F2B33D"/><path d="M312 264c-9-7-3-15 0-23 4 8 9 16 0 23Z" fill="#FFF1C9"/>${gente(248, 276, .95, '#6B4FA0', P1, N, [[10, 24], [24, 10]], { si: 1 })}${gente(384, 276, .95, '#1B7A6E', P2, N, [[10, 24], [24, 10]], { si: 1, gira: 1 })}`,
    modelo: "The scene takes place at night, under a sky full of stars. Two friends are sitting on either side of a campfire, stretching out their hands to keep warm. Behind them there is an orange tent, and dark mountains rise in the distance. It must be cold, yet the whole picture conveys a feeling of calm and companionship." },
];

// ---------- El examen, parte a parte ----------
// [tarea, cuántas, tiempo, destreza, consejo]
export const PARTES = [
  ['Read and Select', '15 a 18', '5 s cada una', 'Reading', 'Si dudas más de dos segundos, decide por cómo suena y sigue.'],
  ['Fill in the Blanks', '6 a 9', '20 s', 'Reading', 'Lee la frase entera antes de escribir. Las casillas te dicen cuántas letras faltan.'],
  ['Read and Complete', '3 a 6', '3 min', 'Reading', 'Primero las palabras cortas (the, of, with). Comprueba plurales y pasados.'],
  ['Interactive Reading', '2 textos', '7 a 8 min', 'Reading', 'Contesta cada pregunta volviendo al texto, no de memoria.'],
  ['Listen and Type', '6 a 9', '1 min', 'Listening', 'Puedes oírla tres veces. Una palabra que falta resta más que una mal escrita: pon siempre algo.'],
  ['Interactive Listening', '2 charlas', '6 min 30 s y 75 s', 'Listening', 'Toma notas mientras oyes: luego hay que resumir.'],
  ['Write About the Photo', '3', '1 min', 'Writing', 'Qué se ve, un detalle y una suposición: «It looks as if…».'],
  ['Interactive Writing', '1', '5 min y 3 min', 'Writing', 'La segunda parte te pide ampliar: usa una idea que no hayas contado.'],
  ['Speak About the Photo', '1', '90 s', 'Speaking', 'Ve de lo general a lo concreto. Habla al menos 60 segundos.'],
  ['Read, Then Speak', '1', '20 s y 90 s', 'Speaking', 'En los 20 segundos, decide tu ejemplo. Contesta a todas las preguntas.'],
  ['Interactive Speaking', '6 a 8 preguntas', '35 s cada una', 'Speaking', 'Respuesta, motivo y ejemplo. No puedes volver a oír la pregunta.'],
  ['Writing Sample', '1', '5 min', 'Writing', 'La universidad la lee. Plan de 30 segundos y dos párrafos.'],
  ['Speaking Sample', '1', '30 s y 3 min', 'Speaking', 'La universidad la ve. Habla como a una persona, mirando a la cámara.'],
];
// Autocorrección: lo que miran los criterios oficiales, en preguntas de sí o no.
export const CRITERIOS = {
  writing: ['He contestado a todo lo que pregunta', 'Hay un ejemplo concreto, no solo opiniones', 'Las ideas están unidas (however, as a result, for instance)', 'He variado las frases: alguna condicional, pasiva o de relativo', 'He usado al menos tres palabras que no usaría con un niño', 'He repasado los verbos en tercera persona, los tiempos y los artículos'],
  speaking: ['He contestado a todo lo que pregunta', 'He hablado casi todo el tiempo, sin silencios largos', 'Hay un ejemplo concreto', 'He unido las ideas (the main reason is, on top of that)', 'Se me entiende: final de las palabras y acento en su sitio', 'He usado al menos tres palabras de nivel alto'],
};
export const CONECTORES = ['however', 'therefore', 'moreover', 'nevertheless', 'although', 'whereas', 'for instance', 'for example', 'as a result', 'consequently', 'in addition', 'on the other hand', 'despite', 'unless', 'meanwhile', 'furthermore', 'in contrast', 'as long as', 'even though', 'instead'];
export const DIA = ['Habitación tranquila, con luz y la puerta cerrada: no puede entrar nadie.', 'Aplicación de escritorio del Duolingo English Test instalada y actualizada.', 'Móvil cargado: hace de segunda cámara.', 'DNI o pasaporte en vigor a mano. Que sea el mismo nombre que en la solicitud.', 'Sin auriculares: se usan el altavoz y el micrófono del ordenador. Pruébalos antes.', 'Una sola pantalla, un teclado y un ratón. Sin VPN ni texto predictivo.', 'Los demás programas, cerrados. Ordenador enchufado y wifi estable.', 'Agua, baño y 10 minutos de calentamiento en inglés.', 'No apartes la mirada de la pantalla ni te tapes las orejas: pueden anular el examen.'];
export const FUENTES = [['Estructura del examen', 'https://testcenter.zendesk.com/hc/en-us/articles/39104891663245-Test-Structure'], ['Cómo se puntúa cada tarea', 'https://testcenter.zendesk.com/hc/en-us/articles/39104960626189-How-the-Items-Are-Scored'], ['Normas del examen', 'https://testcenter.zendesk.com/hc/en-us/articles/360052828331-Test-Policies-Rules-and-Requirements'], ['Test de práctica oficial y guía', 'https://englishtest.duolingo.com/readiness'], ['Criterios de writing y speaking (PDF)', 'http://go.duolingo.com/DET_speaking_and_writing_rubrics'], ['Qué nota pide USF', 'https://www.usfca.edu/admission/undergraduate/english-language-proficiency']];
