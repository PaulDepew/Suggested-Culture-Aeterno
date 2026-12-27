// Story questions. Each answer: [text, 'peoples it fits best', 'peoples it also fits']. Best fit = 3 points, also = 1.5.
// To stay fair: every question uses all 21 peoples exactly once, and in each group of three questions
// every people is a best fit exactly once. Each quiz uses three whole groups.
const Q=[
// group 1
['Where would you feel most at home?',[
 ['In a quiet library full of old knowledge.','exion','elenel aerie whistle'],
 ['In a small town where everybody knows each other.','banner','dova caledoni rock'],
 ['On the open sea, or somewhere close to it.','salt gill','river meren'],
 ['In the wild, far from any city.','hird sun','pride frontier vanwa'],
 ['In a busy city full of deals, art and secrets.','eprosi','empire velkin shadow']]],
['What matters most to you?',[
 ['Living by my own rules, and being remembered for it.','frontier pride','salt eprosi meren'],
 ['Doing my duty, whatever it costs.','empire caledoni','exion'],
 ['Taking care of the people around me.','dova','banner river'],
 ['Learning the truth, however long it takes.','whistle aerie','sun velkin elenel'],
 ['Surviving, and holding on to who I am.','vanwa','shadow hird gill rock']]],
['A stranger is watching you from across the room. What do you do?',[
 ['Smile and start a conversation.','river','whistle salt banner'],
 ['Stay out of sight and watch them back.','shadow velkin','vanwa gill sun'],
 ['Walk over and ask what they want.','','pride caledoni frontier hird'],
 ['Hold my head high. Let them look.','meren elenel','empire aerie eprosi'],
 ['Ignore them and get on with what I was doing.','rock','dova exion']]],
// group 2
['You find something valuable on the road, and nobody is around. What do you do?',[
 ['Keep it. It was left there, so it is mine now.','velkin river','salt eprosi'],
 ['Find the owner, or hand it to someone in charge.','empire','banner caledoni dova'],
 ['Study it. I want to know what it is and where it came from.','exion','aerie elenel whistle'],
 ['Leave it alone. It could be a trap or a test.','sun','vanwa shadow gill hird'],
 ['Use it, or sell it for something I need.','frontier','rock pride meren']]],
['How would you like to be remembered?',[
 ['In songs and stories that people tell for years.','salt whistle','pride eprosi'],
 ['By the things I made or built.','rock','velkin aerie'],
 ['By the family and friends I looked after.','banner','frontier river hird'],
 ['As someone who made my house or my nation great.','caledoni meren','empire elenel'],
 ['I do not need to be remembered.','dova gill','sun vanwa shadow exion']]],
['How do you settle a serious argument?',[
 ['With a fair fight, and no hard feelings afterward.','pride hird','caledoni rock frontier'],
 ['By listening to both sides and looking at the facts.','aerie','exion banner dova velkin'],
 ['With charm, a joke or a bet.','eprosi','river salt whistle'],
 ['I walk away. It is safer.','vanwa shadow','sun gill'],
 ['I remind them who they are talking to.','elenel','empire meren']]],
// group 3
['What is your idea of a perfect evening?',[
 ['A long dinner with friends and far too much food.','banner','rock dova frontier'],
 ['Music, dancing and a little trouble.','eprosi salt','river'],
 ['Stories around a campfire.','whistle hird','pride sun vanwa'],
 ['Time to myself, with something interesting to work on.','velkin exion','aerie shadow gill'],
 ['A grand event where everyone is dressed their best.','empire meren','elenel caledoni']]],
['Someone in power gives you an order that you believe is wrong. What do you do?',[
 ['Refuse openly, whatever happens.','pride aerie','salt hird'],
 ['Obey. Order matters more than my opinion.','caledoni','empire exion'],
 ['Pretend to obey, then quietly do the right thing.','river','velkin shadow whistle vanwa'],
 ['Explain why it is wrong, and try to change their mind.','dova','elenel banner meren'],
 ['Leave. They have no power over me.','frontier','sun gill eprosi rock']]],
['What is the heaviest thing you carry?',[
 ['A secret that I cannot share.','sun gill','velkin exion'],
 ['The memory of a home that is gone.','vanwa elenel','pride'],
 ['A loss or a mistake that I am trying to make right.','shadow','caledoni hird dova'],
 ['The expectations of my family or my people.','rock','meren aerie banner empire'],
 ['Nothing much. I travel light.','','salt eprosi river whistle frontier']]],
// group 4
['How do you feel about magic?',[
 ['It is a craft, to be studied and improved.','aerie velkin','exion rock'],
 ['It belongs to the land and its spirits. I ask politely.','hird dova','pride whistle sun vanwa gill'],
 ['It is a gift. My people were chosen for it.','elenel','empire caledoni shadow'],
 ['I do not quite trust it.','frontier','banner salt'],
 ['It is useful. Anything can be bought, sold or borrowed.','meren','eprosi river']]],
['Your enemy is stronger than you are. How do you win?',[
 ['I meet them head-on, and I do not back down.','pride caledoni','hird rock'],
 ['I hide, and let them walk into a trap.','river','velkin shadow vanwa frontier'],
 ['I wait. Time is on my side.','gill','elenel exion sun dova'],
 ['I bring my friends. We are stronger together.','banner','whistle salt'],
 ['I outsmart them with a plan they never expected.','empire','aerie meren eprosi']]],
['What would you never sell?',[
 ['A family heirloom.','rock','elenel meren'],
 ['A secret or a story that was trusted to me.','whistle sun exion','gill velkin'],
 ['My freedom.','salt eprosi','frontier pride river aerie'],
 ['My word. A promise is a promise.','','caledoni dova empire banner hird'],
 ['The last thing I have left from my old life.','vanwa shadow','']]],
// group 5
['You meet someone whose way of life is nothing like yours. What do you do?',[
 ['Invite them to eat with me.','banner','dova eprosi'],
 ['Ask them a hundred questions.','whistle aerie','exion velkin'],
 ['Stay polite, but keep my distance.','gill elenel','sun vanwa empire'],
 ['See what we could trade.','meren','river salt'],
 ['Judge them by what they do, not where they are from.','hird frontier','pride shadow rock caledoni']]],
['What kind of work makes you happiest?',[
 ['Making something with my own hands.','rock velkin','banner frontier aerie'],
 ['Healing, teaching or helping others learn.','dova exion',''],
 ['Traveling, trading or exploring.','salt','gill whistle vanwa meren river'],
 ['Competing or performing, and winning.','eprosi','pride'],
 ['Guarding something or someone important.','caledoni','sun empire hird elenel shadow']]],
['How do you earn somebody\u2019s trust?',[
 ['By fighting at their side.','pride','hird caledoni salt'],
 ['By keeping their secrets.','sun','whistle'],
 ['By being useful to them.','river','exion rock frontier dova velkin'],
 ['I usually do not. Trust takes me a very long time.','shadow vanwa','elenel gill'],
 ['With respect and good manners.','empire','meren banner aerie eprosi']]],
// group 6
['There is an ancient ruin ahead. What draws you inside?',[
 ['Its history. Somebody has to remember it.','exion whistle','elenel'],
 ['Treasure, of course.','river salt','meren eprosi'],
 ['Lost inventions and strange machines.','velkin aerie','rock'],
 ['The spirits that may still live there.','vanwa','dova hird pride sun'],
 ['Nothing. Some places are best left alone.','','banner frontier caledoni gill empire shadow']]],
['What do you believe about fate?',[
 ['It is coming, whether we like it or not.','gill shadow','vanwa'],
 ['It is an unfinished story, and I write my own part.','frontier','pride eprosi aerie salt whistle'],
 ['Something greater than me is showing me the way.','caledoni dova','hird velkin sun'],
 ['My people were meant for greatness.','elenel','meren empire'],
 ['I do not think about it. There is work to be done.','banner rock','river exion']]],
['What kind of leader would you follow?',[
 ['The strongest, if they earned it.','pride hird','shadow rock'],
 ['The one with the rightful claim.','empire','elenel caledoni'],
 ['The wisest, who looks after their people.','sun','dova exion whistle banner'],
 ['The boldest, who dares to dream big.','meren','salt aerie river'],
 ['Nobody. I follow myself.','eprosi','frontier vanwa velkin gill']]]];

// Narrowing rounds: drawn from whichever peoples are still closest. Each has two versions, with one line per people.
const F=[
{k:6,p:3,v:[
{q:'Which of these sounds the most like you?',a:{pride:'I would rather lose standing than win by kneeling.',empire:'I like things done properly, by the right person, in the right order.',elenel:'I would rather wait a year than do something badly.',vanwa:'I always know where the exits are.',banner:'I feel better when everyone has eaten.',river:'I can talk my way into, or out of, almost anything.',rock:'I do one thing at a time, and I do it well.',dova:'I am happiest when I am useful to somebody.',exion:'I remember things that everyone else has forgotten.',gill:'I watch and listen long before I speak.',caledoni:'I keep my promises, even when it hurts.',aerie:'I always ask whether there is a better way.',meren:'I like fine things, and I intend to earn more of them.',frontier:'I would rather do it myself.',eprosi:'I say yes first and think about it later.',sun:'I answer questions with better questions.',hird:'I do not waste words.',salt:'I would rather have a good story than a safe life.',whistle:'I pick up stories the way others pick up coins.',shadow:'I have been through something that changed me.',velkin:'I take things apart to see how they work.'}},
{q:'Which rule would you live by?',a:{pride:'Never pick on the weak.',empire:'Know your place, and serve it perfectly.',elenel:'Protect what is beautiful and rare.',vanwa:'Do not let them know who you really are.',banner:'Leave every place better than you found it.',river:'Never swim alone.',rock:'Be patient, and the hardest problem will soften.',dova:'Give yourself to something greater than you.',exion:'Preserve what others would lose.',gill:'Everything returns in time, so do not hurry.',caledoni:'Stand between danger and the innocent.',aerie:'Rise by merit, then help others climb.',meren:'Always reach for what is over the Horizon.',frontier:'Nobody owes you anything. Go and earn it.',eprosi:'Live as you please, and let others do the same.',sun:'Some truths are too dangerous to share.',hird:'Endure, and honor the old spirits.',salt:'Never be boring.',whistle:'Share what you learn.',shadow:'Finish what you came back for.',velkin:'A locked door is only a question.'}}]},
{k:4,p:3,v:[
{q:'What would your friends gently warn people about?',a:{pride:'\u201cThey will turn anything into a contest.\u201d',empire:'\u201cThey never say what they are really thinking.\u201d',elenel:'\u201cThey can seem cold until you know them.\u201d',vanwa:'\u201cThey may disappear without saying goodbye.\u201d',banner:'\u201cYou will not be allowed to leave hungry.\u201d',river:'\u201cCount your change.\u201d',rock:'\u201cThey are stubborn, and they are usually right.\u201d',dova:'\u201cThey forget to look after themselves.\u201d',exion:'\u201cThey will protect you, even if you ask them not to.\u201d',gill:'\u201cThey stare. You get used to it.\u201d',caledoni:'\u201cThey take everything very seriously.\u201d',aerie:'\u201cThey will correct you.\u201d',meren:'\u201cThey care a great deal about appearances.\u201d',frontier:'\u201cThey will not ask for help, even when they need it.\u201d',eprosi:'\u201cDo not make a bet with them.\u201d',sun:'\u201cYou will never get a straight answer.\u201d',hird:'\u201cSilence means that they like you.\u201d',salt:'\u201cHalf of that story is not true.\u201d',whistle:'\u201cAnything you say may end up in a song.\u201d',shadow:'\u201cSomething follows them.\u201d',velkin:'\u201cCheck your pockets.\u201d'}},
{q:'What would you fight for?',a:{pride:'The freedom that my people bled for.',empire:'An orderly world where everything has its place.',elenel:'The last pieces of something beautiful.',vanwa:'The right to live without hiding.',banner:'My home, my fields and my neighbors.',river:'My crew.',rock:'The work of my ancestors.',dova:'The ideal I have given my life to.',exion:'Knowledge, and the people in my care.',gill:'A way back home.',caledoni:'My faith, and everyone behind me.',aerie:'Outcasts who have nobody else to defend them.',meren:'Glory, and a place in history.',frontier:'My land, and to be left alone on it.',eprosi:'Everybody\u2019s right to live as they choose.',sun:'A secret that keeps the world in balance.',hird:'My clan, and the land that made us.',salt:'The next Horizon.',whistle:'The truth, especially if someone tried to bury it.',shadow:'A second chance.',velkin:'The freedom to invent, and never to be owned again.'}}]},
{k:3,p:3,v:[
{q:'You are leaving on a long journey. What do you pack first?',a:{pride:'A shield painted with the marks of my ancestors.',empire:'My finest robe, and a letter bearing the right seal.',elenel:'A relic from a golden age.',vanwa:'A plain cloak, and an old blade hidden under it.',banner:'A basket of food, enough for everyone.',river:'A good knife and a waterproof coat.',rock:'The hammer that my grandmother used.',dova:'One small bag with everything I own.',exion:'A book that must never be lost.',gill:'A shell that sounds like home.',caledoni:'My sword and my prayers.',aerie:'My notes, my instruments and a warm coat.',meren:'Three good outfits and a map with blank edges.',frontier:'Flint, rope, a knife and a week of food.',eprosi:'My jewelry, and something to dance in.',sun:'A piece of desert glass, and water.',hird:'Furs, a spear and a charm carved from bone.',salt:'My lucky charm. All right, all six of them.',whistle:'A cloak sewn from pieces of everywhere I have been.',shadow:'The one thing that I was buried with.',velkin:'My tools, my other tools and a small thing that ticks.'}},
{q:'Which place would you most like to see?',a:{pride:'A golden savanna where the tribes gather to test themselves.',empire:'A lacquered palace where every bow has a meaning.',elenel:'A hidden island under a sky full of stars.',vanwa:'The ruins of a city that my people once built.',banner:'A green valley with a brewery and a very good inn.',river:'A crowded river port at dawn.',rock:'A glittering cavern deep beneath the hills.',dova:'A quiet village carved into a sacred mountainside.',exion:'The oldest library in the world.',gill:'A drowned city at the bottom of the ocean.',caledoni:'A white cathedral filled with the banners of heroes.',aerie:'A city in the peaks where griffons fly between the towers.',meren:'A golden harbor full of crystal-powered ships.',frontier:'A lonely valley that nobody has claimed.',eprosi:'A bright city square in the middle of a festival.',sun:'A desert of glass that shines like a mirror.',hird:'An ancient tree standing alone in the snow.',salt:'A chain of wild islands where no king rules.',whistle:'A circle of painted wagons around a fire.',shadow:'A crossroads at midnight, where people like me meet.',velkin:'A secret workshop full of impossible machines.'}}]},
{k:2,p:4,v:[
{q:'Two stories are open in front of you. Which one is yours?',a:{pride:'A warrior breaks the last chain and roars.',empire:'A perfect courtier hides a dangerous secret behind a perfect bow.',elenel:'The last heir of a fallen empire steps into a strange new world.',vanwa:'An exile hides a famous name and keeps walking.',banner:'A farmer picks up a halberd because somebody has to.',river:'A smuggler takes one last job for the crew.',rock:'A master smith opens a door that has been sealed for centuries.',dova:'A humble healer walks into a war to keep a promise.',exion:'A machine finds a memory that it was never meant to have.',gill:'A quiet sailor hears the deep calling, and must choose.',caledoni:'A knight stands alone on a bridge and does not step back.',aerie:'An inventor and a griffon do what everyone said was impossible.',meren:'A captain sails off the edge of the map to win a great name.',frontier:'A settler builds a home where nobody has survived before.',eprosi:'A duelist risks everything on one dazzling performance.',sun:'A guide leads strangers past the truth, and hopes they never notice.',hird:'A hunter follows an old spirit into the endless winter.',salt:'A sailor steals a ship and becomes a legend.',whistle:'A wanderer gathers the scattered pieces of a forgotten song.',shadow:'Someone returns from the dead with one thing left to do.',velkin:'A tiny genius steals the one part that could finish the machine.'}},
{q:'Two people offer to take you in. Whose life do you choose?',a:{pride:'A warrior chief: trials, honor and open grassland.',empire:'A noble of an ancient court: silk, sorcery and intrigue.',elenel:'A keeper of the stars: beauty, magic and a hidden island.',vanwa:'A lone wanderer: the road, a faithful spirit and an old secret.',banner:'A village family: good work, good ale and a full table.',river:'A riverboat crew: trade, tricks and friends for life.',rock:'A mountain artisan: stone, patience and lasting craft.',dova:'A gentle healer: service, simplicity and peace with the spirits.',exion:'An ancient archivist: books, memory and a steady purpose.',gill:'A quiet navigator: deep water, strange omens and long silences.',caledoni:'A sworn knight: faith, steel and a cause.',aerie:'A brilliant scholar: invention, debate and flight.',meren:'A merchant prince: ships, silk and ambition.',frontier:'A trailblazer: hard work, wide skies and nobody\u2019s orders.',eprosi:'A celebrated artist: pleasure, color and total freedom.',sun:'A desert mystic: riddles, silence and hidden truth.',hird:'A clan hunter: snow, courage and the old ways.',salt:'A pirate captain: adventure, luck and the open sea.',whistle:'A traveling storyteller: wagons, songs and secrets.',shadow:'A haunted sellsword: dark gifts and unfinished business.',velkin:'A hidden inventor: gadgets, puzzles and clever mischief.'}}]}];
