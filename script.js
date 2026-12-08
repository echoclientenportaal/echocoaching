const API_URL = "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
const QUESTIONS = [{"id":1,"text":"Ik heb er moeite mee als dingen in mijn omgeving veranderen, hoe klein ook."},{"id":2,"text":"Ik merk meteen op als er iets is veranderd in een ruimte, zelfs iets kleins."},{"id":3,"text":"Ik raak gedesoriënteerd als ik een bekende plek vanuit een andere kant benader."},{"id":4,"text":"Ik herken mensen soms niet als ze er anders uitzien dan gewoonlijk (ander kapsel, andere kleding, niet in uniform, bvb tandarts)"},{"id":5,"text":"Ik neem visuele informatie heel letterlijk — ik zie wat er werkelijk is, zonder dat mijn brein er automatisch iets anders van maakt."},{"id":6,"text":"Ik kijk voortdurend naar heel kleine details en raap de kleinste stofjes of pluisjes op."},{"id":7,"text":"Ik heb moeite met fel licht of juist met volledige duisternis."},{"id":8,"text":"Plotselinge lichtflitsen (bliksem, flitslampen, koplampen) maken me angstig of oncomfortabel."},{"id":9,"text":"Ik kijk vaak naar de grond als ik me verplaats."},{"id":10,"text":"Bij fel licht knijp ik mijn ogen dicht of scherm ik ze af met mijn hand."},{"id":11,"text":"Ik voel me aangetrokken door lichtbronnen — ik kan er lang naar kijken."},{"id":12,"text":"Ik kan heel intens naar mensen of voorwerpen staren."},{"id":13,"text":"Ik beweeg soms mijn vingers of voorwerpen voor mijn ogen, of merk dat ik dat vroeger deed."},{"id":14,"text":"Ik kan gefascineerd raken door weerspiegelingen, glanzende oppervlakken of felle kleuren."},{"id":15,"text":"Ik volg met mijn vingers de contouren van voorwerpen — ik ‘kijk’ ook met mijn handen."},{"id":16,"text":"In een ruimte houd ik me het liefst aan de rand of tegen de muur."},{"id":17,"text":"Ik word snel gefrustreerd of vermoeid bij tl-verlichting."},{"id":18,"text":"Er zijn kleuren die me onrustig maken, irriteren of vermoeid maken. Vb. je scherm altijd op donkere of juist heldere modus zetten, altijd zwart dragen of juist altijd kleur, bepaalde kleuren vermijden in kleding of inrichting."},{"id":19,"text":"Merk je dat je onbewust vaak kiest voor glanzende, glimmende of kleurrijke voorwerpen — bijvoorbeeld in je kleding, inrichting of spullen die je koopt? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":20,"text":"Gebeurt het dat dezelfde verlichting, ruimte of kleur de ene keer prima voelt, maar een andere keer niet te verdragen is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":21,"text":"Het overkomt me dat ik iets niet kan vinden terwijl het recht voor me ligt. Mensen zeggen soms ook dat ik me vasthoud aan een detail en het grotere geheel mis."},{"id":22,"text":"Ik verdwaal vaak, ook op plekken waar ik al vaker ben geweest."},{"id":23,"text":"Ik heb hoogtevrees, of heb moeite met trappen, roltrappen of hellingen."},{"id":24,"text":"Ik vind het moeilijk om iets te vangen dat naar me wordt gegooid."},{"id":25,"text":"Ik schrik als iemand plots dichtbij is, zonder dat ik die persoon zag aankomen."},{"id":26,"text":"Ik schat afstanden soms verkeerd in — ik grijp naast iets, of ik denk dat iets dichterbij of verder weg is dan het werkelijk is."},{"id":27,"text":"Bij stress, verdriet of pijn merk ik dat mijn zicht wordt beïnvloed. Denk aan: wazig zien, druk achter de ogen, moeite met focussen, niet meer tegen licht kunnen, visuele verstoringen, migraine, of de neiging om ogen te sluiten of af te schermen."},{"id":28,"text":"Ik heb momenten waarop ik wel kijk, maar het niet aankomt — alsof ik even niets verwerk van wat ik zie."},{"id":29,"text":"Ik houd dingen in mijn omgeving graag op dezelfde plek en doe dingen in een vaste volgorde — verandering daarin brengt me van slag."},{"id":30,"text":"Ik reageer soms met vertraging op visuele veranderingen — bijvoorbeeld het duurt even voor ik mijn ogen dichtknijp bij fel licht, of ik registreer pas laat dat er iets veranderd is."},{"id":31,"text":"Situaties die ik al vaak heb meegemaakt kunnen toch aanvoelen alsof ik ze voor het eerst meemaak — alsof de herkenning even niet werkt."},{"id":32,"text":"Het overkomt me dat ik plotseling overbelast raak door visuele prikkels — ik word dan ineens heel prikkelbaar, trek me terug, of klap dicht."},{"id":33,"text":"Als ik ergens aandachtig naar kijk, hoor ik niet wat er gezegd wordt — of omgekeerd. Bijvoorbeeld: als ik tv kijk en iemand praat tegen me, kan ik niet beide tegelijk."},{"id":34,"text":"Ik vermijd direct oogcontact — ik kijk liever net naast iemand, of merk dat oogcontact me veel energie kost."},{"id":35,"text":"Ik merk soms dat ik visueel ergens in meega zonder dat ik het kies — ik volg bijvoorbeeld bewegingen met mijn ogen, loop achter iemand aan, of word meegezogen door iets dat beweegt, zonder dat ik daar bewust voor kies."},{"id":36,"text":"Ik weet soms dingen die ik niet bewust heb gezien of gelezen — bijvoorbeeld ik kan iets navertellen dat op een bord stond, of weet hoe een ruimte eruitzag, terwijl ik er niet bewust naar heb gekeken."},{"id":37,"text":"Ik ruik aan voorwerpen, lik eraan, raak ze aan of tik ertegen — alsof kijken alleen niet genoeg informatie geeft."},{"id":38,"text":"Het overkomt me dat ik zo opga in iets visueels — een vlam, lichtval, kleurenspel — dat ik niet meer merk wat er om me heen gebeurt. Mensen moeten me dan aanspreken of aanraken om me terug te halen."},{"id":39,"text":"Ik herken patronen in gedrag en situaties waardoor ik vaak kan ‘voorspellen’ wat er gaat gebeuren of wat iemand gaat doen — ook zonder dat ik erbij ben. Mijn omgeving vindt dat soms verrassend of onverklaarbaar."},{"id":40,"text":"Ik reageer met mijn ogen (dichtknijpen, wrijven, knipperen) op prikkels die niet visueel zijn — zoals een geluid, aanraking, geur of smaak."},{"id":41,"text":"Dingen die ik hoor, voel, ruik of proef roepen soms iets visueels op — bijvoorbeeld geluiden die een kleur hebben, muziek die ik in kleuren of vormen ‘zie’, dagen of cijfers die voor mij een vaste kleur hebben, of pijn die ik als een kleur ervaar. Misschien heb je altijd gedacht dat dit voor iedereen zo werkt."},{"id":42,"text":"Ik heb een sterk visueel geheugen — ik onthoud beelden, plaatsen en gezichten tot in detail."},{"id":43,"text":"Bepaalde visuele prikkels — een kleur, lichtval of patroon — roepen bij mij automatisch een reactie op, zoals een emotie of herinnering."},{"id":44,"text":"Ik ben heel goed in puzzels of het herkennen van visuele patronen."},{"id":45,"text":"Ik heb een goed geheugen voor routes en plaatsen."},{"id":46,"text":"Ik kan in één oogopslag grote hoeveelheden visuele informatie opnemen."},{"id":47,"text":"Wiskunde vind ik moeilijk."},{"id":48,"text":"Ik leerde als kind eerst zelfstandige naamwoorden."},{"id":49,"text":"Ik heb moeite gehad — of heb nog steeds moeite — met woorden die ik niet kan visualiseren, zoals bijwoorden (bijna, vaak, misschien) of voorzetsels (in, op, naast, onder). Ik heb ze geleerd of onthoud ze door er een beeld bij te maken."},{"id":50,"text":"Ik gebruik soms een verkeerd woord voor iets — niet omdat ik het woord niet ken, maar omdat mijn brein het aan een beeld koppelt. Bijvoorbeeld: ‘doe het licht aan’ terwijl ik de radio bedoel omdat beide een knop hebben, of ik noem iets bij de verkeerde naam omdat het er visueel op lijkt."},{"id":51,"text":"Ik raak snel gefrustreerd als ik iets moet doen in een lawaaierige of volle ruimte."},{"id":52,"text":"Als meerdere mensen tegelijk praten, begrijp ik niet meer wat er gezegd wordt."},{"id":53,"text":"Ik bedek mijn oren bij geluiden die mij te veel zijn."},{"id":54,"text":"Ik slaap heel licht — ik word wakker van kleine geluiden."},{"id":55,"text":"Ik ben bang of oncomfortabel bij dieren — vooral omdat hun geluiden onvoorspelbaar zijn en ik ze niet goed kan ‘lezen’. Bij dieren die ik heb leren kennen, is dat minder."},{"id":56,"text":"Ik heb een hekel aan harde of overweldigende geluidsomgevingen zoals onweer, de zee of mensenmenigten."},{"id":57,"text":"Ik ga niet graag naar de kapper — als kind mogelijk door de geluiden dichtbij mijn oren (schaar, tondeuse), als volwassene eerder door de verplichte smalltalk of het niet kunnen ontsnappen aan de geluidsomgeving."},{"id":58,"text":"Ik blijf uit de buurt van geluiden en lawaai."},{"id":59,"text":"Ik maak soms zelf een geluid of neurie om andere geluiden te blokkeren."},{"id":60,"text":"Ik sla soms op voorwerpen of met deuren — het harde geluid voelt prettig of geeft ontlading."},{"id":61,"text":"Ik houd van trillingen of vibraties — bijvoorbeeld van een wasmachine, motor of muziek met zware bas."},{"id":62,"text":"Ik ben graag in ruimtes met achtergrondgeluiden zoals de keuken of badkamer."},{"id":63,"text":"Ik houd van drukke geluidsomgevingen zoals mensenmenigten of druk verkeer."},{"id":64,"text":"Ik scheurt of verkreukel graag papier — het geluid ervan voelt prettig."},{"id":65,"text":"Ik voel me aangetrokken door geluid — ik zoek het actief op."},{"id":66,"text":"Ik maak graag luide of ritmische geluiden — tikken, kloppen, neuriën."},{"id":67,"text":"Er zijn specifieke geluiden die me irriteren, frustreren of fysiek oncomfortabel maken. Denk aan: smakgeluiden, tikken, ademhaling, bepaalde stemmen, of achtergrondmuziek in winkels."},{"id":68,"text":"Ik heb de neiging om geluidsbronnen die me storen uit te schakelen, weg te halen of te willen stoppen — een tikkende klok, een zoemend apparaat, een telefoon die rinkelt."},{"id":69,"text":"Merk je dat je onbewust bepaalde geluiden opzoekt of er lang naar blijft luisteren — bijvoorbeeld het tikken van regen, het zoemen van een apparaat, of een bepaald muziekstuk op repeat? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":70,"text":"Gebeurt het dat hetzelfde geluid de ene keer prima voelt maar een andere keer niet te verdragen is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":71,"text":"Ik hoor soms maar losse woorden in plaats van de hele zin — alsof stukken wegvallen en ik zelf moet invullen wat er gezegd werd."},{"id":72,"text":"Ik heb soms moeite om het juiste woord uit te spreken of te kiezen — niet omdat ik het niet ken, maar omdat er te veel opties tegelijk komen, het er anders uitkomt dan in mijn hoofd, of omdat ik dingen anders benoem dan gangbaar is."},{"id":73,"text":"Ik heb moeite om bepaalde geluiden uit elkaar te houden — bijvoorbeeld stemmen die op elkaar lijken, of geluiden die ik niet goed kan plaatsen."},{"id":74,"text":"Bij stress, verdriet of pijn merk ik dat ik op of rond mijn oren druk, wrijf of ze bedek."},{"id":75,"text":"Ik heb momenten waarop ik geluid wel hoor maar het niet verwerk — alsof het niet binnenkomt of geen betekenis heeft."},{"id":76,"text":"Ik reageer soms met vertraging op wat er gezegd wordt — ik heb even nodig om het te laten landen voordat ik kan antwoorden."},{"id":77,"text":"Ik herhaal soms woorden of zinnen die ik net heb gehoord, of merk dat ik dat vroeger deed."},{"id":78,"text":"Het overkomt me dat ik plotseling overbelast raak door geluiden — ik word dan ineens heel prikkelbaar, trek me terug, of klap dicht."},{"id":79,"text":"Als ik ergens in verdiept ben — lezen, werken, iets bekijken — komt geluid vertraagd of helemaal niet binnen. Iemand kan me aanspreken zonder dat ik het hoor, of ik reageer pas seconden later. Dit kan ook bij hyperfocus: ik ben zo opgegaan in iets dat de rest wegvalt"},{"id":80,"text":"Ik begrijp wat er gezegd wordt beter als iemand niet rechtstreeks tegen mij praat — bijvoorbeeld als ik het opvang uit een gesprek dat niet aan mij gericht is."},{"id":81,"text":"Ik zoek vaak uit waar een geluid vandaan komt — ik moet het lokaliseren, bijvoorbeeld door rond te kijken of ernaartoe te lopen, alsof horen alleen niet genoeg informatie geeft."},{"id":82,"text":"Het overkomt me dat ik zo opga in een geluid of muziek dat ik niet meer merk wat er om me heen gebeurt. Mensen moeten me dan aanspreken of aanraken om me terug te halen."},{"id":83,"text":"Ik pik heel snel nuances op in iemands stem — ik hoor aan de toon, ademhaling of woordkeuze hoe iemand zich voelt, vaak voordat diegene het zelf heeft uitgesproken."},{"id":84,"text":"Ik hoor soms geluiden of stemmen die er niet lijken te zijn — of ik ben niet zeker of een geluid echt is of niet."},{"id":85,"text":"Ik reageer met mijn oren (bedekken, druk, ongemak) op prikkels die niet auditief zijn — zoals fel licht, een aanraking, geur of smaak."},{"id":86,"text":"Dingen die ik zie, voel, ruik of proef roepen soms iets auditief op — bijvoorbeeld een kleur die een geluid oproept, of een aanraking die een toon of zoemen veroorzaakt."},{"id":87,"text":"Ik heb een sterk auditief geheugen — ik onthoud melodieën, stemmen, gesprekken of geluiden tot in detail."},{"id":88,"text":"Bepaalde geluiden of woorden roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."},{"id":89,"text":"Ik heb een vaste, eigen manier van reageren op bepaalde geluiden of woorden — altijd hetzelfde patroon."},{"id":90,"text":"Ik gebruik soms flarden van liedjes, reclameteksten of uitdrukkingen om te reageren op situaties — de tekst vat voor mij precies wat ik bedoel."},{"id":91,"text":"Ik verlies soms de draad in een gesprek — niet door desinteresse maar omdat het tempo of de hoeveelheid woorden te snel gaat."},{"id":92,"text":"Ik maak of componeer graag muziek, geluidsfragmenten of ‘geluidsbeelden’ in mijn hoofd — of merk dat ik dat als kind deed."},{"id":93,"text":"Ik kan geen onderscheid maken tussen verschillende gradaties van aanraking — een lichte aanraking voelt hetzelfde als een stevige, of ik merk het verschil niet goed op."},{"id":94,"text":"Ik word niet graag aangeraakt — onverwachte of lichte aanrakingen zijn het moeilijkst."},{"id":95,"text":"Ik verdraag moeilijk nieuwe kleren, labels of bepaalde stoffen — ik draag het liefst dezelfde vertrouwde kledingstukken en draag liefst geen schoenen."},{"id":96,"text":"Ik reageer heel sterk op warmte, kou of pijn — zelfs milde temperatuurverschillen of kleine verwondingen voelen intens."},{"id":97,"text":"Ik maak niet graag mijn handen vuil — het gevoel van bepaalde substanties op mijn huid is heel onprettig."},{"id":98,"text":"Ik heb een hekel aan voedingsmiddelen met een bepaalde textuur — het mondgevoel is belangrijker dan de smaak."},{"id":99,"text":"Ik houd afstand van mensen of loop bij hen weg — fysieke nabijheid is snel te veel."},{"id":100,"text":"Ik sta erop steeds dezelfde kleren te dragen — of koop hetzelfde kledingstuk meerdere keren."},{"id":101,"text":"Ik houd van stevige aanraking of strakzittende kleding — lichte aanraking voelt juist onprettig."},{"id":102,"text":"Ik zoek situaties op waarin gewicht of druk op mijn lichaam rust — onder een zware deken liggen, iets zwaars op schoot, of ergens onderkruipen."},{"id":103,"text":"Ik omarm mensen stevig — een lichte omhelzing voelt onaf of onbevredigend."},{"id":104,"text":"Ik houd van stoeien, fysiek spel of stevige fysieke interactie."},{"id":105,"text":"Ik bezeer me vaak zonder het meteen te merken — ik ontdek blauwe plekken of schrammen pas achteraf."},{"id":106,"text":"Ik heb een hoge tolerantie voor pijn en temperatuur — ik merk pas laat dat iets te heet, te koud of pijnlijk is."},{"id":107,"text":"Er zijn specifieke stoffen of texturen die ik absoluut niet kan verdragen. Denk aan: wol, synthetisch materiaal, naden, labels, of bepaalde oppervlakken."},{"id":108,"text":"Merk je dat je onbewust bepaalde stoffen of texturen opzoekt om aan te raken — bijvoorbeeld altijd over een zacht kussen strijken, een gladde steen in je zak, of steeds dezelfde stof betasten? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":109,"text":"Gebeurt het dat dezelfde aanraking, kleding of temperatuur de ene keer prima voelt maar een andere keer ondraaglijk is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":110,"text":"Ik word gestoord door specifieke delen van kleding — een naad, een label, een zoomrand — terwijl de rest van het kledingstuk prima voelt."},{"id":111,"text":"Bij verdriet of pijn sla ik mezelf, ik heb ook aan automutilatie gedaan— alsof het lichaam via impact probeert iets te reguleren."},{"id":112,"text":"Ik heb momenten waarop mijn lichaam gevoelloos lijkt — alsof aanraking niet binnenkomt of ik mijn lichaam niet voel."},{"id":113,"text":"Het overkomt me dat ik plotseling overbelast raak door tactiele prikkels — kleding, aanraking of temperatuur worden ineens ondraaglijk en ik word heel prikkelbaar, trek me terug, of klap dicht."},{"id":114,"text":"Ik voel een aanraking niet goed als ik tegelijk naar iets kijk of luister — ik kan niet alles tegelijk verwerken."},{"id":115,"text":"Als iets mijn huid raakt, kan ik niet tegelijk voelen wat het voorwerp is én welk lichaamsdeel wordt aangeraakt — ik verwerk het één voor één."},{"id":116,"text":"Ik verdraag alleen functionele aanraking (een handdruk, een medisch onderzoek) maar geen ‘sociale’ aanraking (een aai, een arm om de schouder)."},{"id":117,"text":"Ik reageer soms helemaal niet op aanraking — alsof het signaal niet doorkomt."},{"id":118,"text":"Het overkomt me dat ik zo opga in een bepaalde textuur of stof dat ik niet meer merk wat er om me heen gebeurt. Mensen moeten me dan aanspreken of aanraken om me terug te halen."},{"id":119,"text":"Ik lijk soms de pijn van andere mensen fysiek te voelen — als iemand zich bezeert, voel ik het in mijn eigen lichaam."},{"id":120,"text":"Ik heb soms het gevoel aangeraakt te worden, bepaalde kleding te dragen, of hitte of kou te voelen — terwijl die prikkels er niet zijn."},{"id":121,"text":"Ik ervaar een gevoel van kleur of geluid wanneer iemand me aanraakt — alsof de aanraking iets oproept in een ander zintuig."},{"id":122,"text":"Ik voel een lichamelijke sensatie wanneer iemand me aankijkt — alsof de blik fysiek voelbaar is."},{"id":123,"text":"Ik ervaar pijn, druk of temperatuurveranderingen in mijn lichaam als ik me in een kleurrijke, drukke of bewegende omgeving bevind — zonder fysieke aanleiding."},{"id":124,"text":"Ik heb een sterk tactiel geheugen — ik onthoud hoe dingen aanvoelen, welke textuur iets had, of hoe een aanraking voelde, tot in detail."},{"id":125,"text":"Bepaalde texturen, aanrakingen of temperaturen roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."},{"id":126,"text":"Ik kan geen onderscheid maken tussen sterke en zwakke geuren — alles ruikt even intens, of ik merk het verschil in intensiteit niet goed op."},{"id":127,"text":"Ik ga niet graag buitenshuis naar het toilet — gedeeltelijk door de geuren die daarbij horen."},{"id":128,"text":"Ik loop weg van sterke geuren — ze zijn fysiek onverdraaglijk."},{"id":129,"text":"Ik ruik aan mezelf, andere mensen of voorwerpen — ik gebruik geur actief om informatie te verzamelen."},{"id":130,"text":"Ik word niet afgeschrikt door sterke of onaangename geuren die anderen walgelijk vinden."},{"id":131,"text":"Ik ga af op sterke geuren — ik zoek ze actief op."},{"id":132,"text":"Ik heb moeite met zindelijkheid gehad als kind, of heb als volwassene soms moeite om lichaamssignalen rond toiletgang tijdig op te merken."},{"id":133,"text":"Er zijn specifieke geuren die ik absoluut niet kan verdragen. Denk aan: parfum, schoonmaakmiddelen, bepaalde etenswaren, of lichaamsgeur."},{"id":134,"text":"Merk je dat je onbewust bepaalde geuren opzoekt of er lang bij stilstaat — bijvoorbeeld steeds aan dezelfde kaars ruiken, een bepaald wasmiddel kiezen om de geur, of kleding vasthouden vanwege de geur? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":135,"text":"Gebeurt het dat dezelfde geur de ene keer prima voelt maar een andere keer niet te verdragen is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":136,"text":"Als er iets op mijn bord ligt wat niet goed ruikt, kan ik de rest niet meer eten — die ene geur overheerst alles."},{"id":137,"text":"Bij verdriet of pijn druk of sla ik op mijn neus."},{"id":138,"text":"Ik heb moeite met het interpreteren of herkennen van geuren — ik ruik iets maar weet niet goed wat het is."},{"id":139,"text":"Mijn reactie op geuren is vertraagd — ik merk een geur pas op nadat anderen er al op hebben gereageerd."},{"id":140,"text":"Het overkomt me dat ik plotseling overbelast raak door geuren — ik word dan ineens heel prikkelbaar, misselijk, trek me terug, of klap dicht."},{"id":141,"text":"Ik neem geuren niet waar als ik tegelijk met iets anders bezig ben — kijken, luisteren of aanraken overschaduwt mijn reukvermogen."},{"id":142,"text":"Ik vermijd plekken waar sterke geuren zijn — ik loop de keuken uit als er gekookt wordt, of vermijd parfumeriezaken."},{"id":143,"text":"Ik reageer soms helemaal niet op geuren — alsof mijn reukvermogen even uitstaat."},{"id":144,"text":"Ik inspecteer voedsel visueel heel grondig voordat ik het opeet — alsof ruiken of proeven alleen niet genoeg informatie geeft."},{"id":145,"text":"Het overkomt me dat ik zo opga in een geur dat ik niet meer merk wat er om me heen gebeurt. Mensen moeten me dan aanspreken of aanraken om me terug te halen."},{"id":146,"text":"Ik ruik soms geuren die er niet zijn — of ik praat over geuren terwijl er geen bron voor is."},{"id":147,"text":"Ik reageer met mijn neus (dichtknijpen, wrijven, druk) op prikkels die niet met geur te maken hebben — zoals een geluid, beeld, aanraking, smaak of beweging."},{"id":148,"text":"Dingen die ik zie, hoor, voel of proef roepen soms een geur op — bijvoorbeeld een kleur die een geur oproept, of muziek die ik als een geur ervaar."},{"id":149,"text":"Ik heb een sterk geheugen voor geuren — ik herken geuren tot in detail en koppel ze aan plaatsen, mensen of momenten."},{"id":150,"text":"Bepaalde geuren roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."},{"id":151,"text":"Ik kan geen onderscheid maken tussen sterke en flauwe smaken — alles smaakt even intens, of ik merk het verschil in intensiteit niet goed op."},{"id":152,"text":"Ik heb problemen met eten — veel smaken zijn te intens of overweldigend."},{"id":153,"text":"Ik proef met het puntje van mijn tong — ik breng voedsel voorzichtig naar mijn mond om eerst te testen."},{"id":154,"text":"Ik kokhals of word misselijk bij geringe aanleiding — bepaalde smaken of texturen triggeren een sterke fysieke reactie."},{"id":155,"text":"Ik heb een sterke voorkeur voor bepaalde soorten eten — ik eet het liefst steeds hetzelfde."},{"id":156,"text":"Ik eet soms dingen die eigenlijk niet bedoeld zijn om te eten, of het maakt me niet uit wat ik eet."},{"id":157,"text":"Ik stop voorwerpen in mijn mond of lik eraan — of deed dit als kind opvallend lang."},{"id":158,"text":"Ik eet verschillende smaken door elkaar die normaal niet gecombineerd worden — bijvoorbeeld zoet en zuur, of zoet en zout tegelijk."},{"id":159,"text":"Ik heb last van het terugkomen van voedsel — reflux of het gevoel dat ik eten terug omhoog krijg."},{"id":160,"text":"Er zijn specifieke soorten voedsel die ik absoluut niet kan verdragen. Denk aan: bepaalde texturen, smaken, temperaturen of combinaties."},{"id":161,"text":"Merk je dat je onbewust steeds dezelfde smaken of voedingsmiddelen opzoekt — bijvoorbeeld altijd iets zuurs willen, steeds hetzelfde comfort food kiezen, of een bepaalde smaak nodig hebben? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":162,"text":"Gebeurt het dat hetzelfde voedsel de ene keer prima smaakt maar een andere keer niet te eten is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":163,"text":"Ik raak in verwarring over eten dat ik vroeger lekker vond — het smaakt anders, ik herken de smaak niet meer, of ik lust het niet meer."},{"id":164,"text":"Ik heb moeite met het herkennen of benoemen van smaken — ik proef iets maar weet niet goed wat het is."},{"id":165,"text":"Mijn reactie op smaken is vertraagd — ik proef pas na een paar happen hoe iets smaakt, of het duurt even voor ik een smaak kan plaatsen."},{"id":166,"text":"Het overkomt me dat ik plotseling overbelast raak door smaken — ik word dan ineens misselijk, prikkelbaar, trek me terug, of kan niet meer eten."},{"id":167,"text":"Ik proef minder of niets als ik tegelijk naar iets kijk of luister — eten voor de tv of tijdens een gesprek vermindert mijn smaakvermogen."},{"id":168,"text":"Ik eet heel voorzichtig — kleine hapjes, langzaam proeven, of een vaste volgorde van eten."},{"id":169,"text":"Ik reageer soms helemaal niet op smaak — alsof mijn smaakvermogen even uitstaat."},{"id":170,"text":"Het overkomt me dat ik zo opga in een bepaalde smaak dat ik niet meer merk wat er om me heen gebeurt — ik ben dan helemaal in het eten verzonken."},{"id":171,"text":"Ik heb soms een smaak in mijn mond zonder dat ik iets heb gegeten — de smaak komt uit het niets."},{"id":172,"text":"Ik maak slikbewegingen of ervaar smaaksensaties in reactie op prikkels die niets met smaak te maken hebben — zoals een beeld, geluid, geur, aanraking of beweging."},{"id":173,"text":"Dingen die ik zie, hoor, voel of ruik roepen soms een smaak op — bijvoorbeeld een kleur die een smaak oproept, of een geluid dat ik als een smaak ervaar."},{"id":174,"text":"Ik heb een sterk geheugen voor smaken — ik herken smaken tot in detail en koppel ze aan momenten, plaatsen of mensen."},{"id":175,"text":"Bepaalde smaken roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."},{"id":176,"text":"Ik ben onhandig of beweeg me stijf — mijn lichaamsbewegingen voelen niet vloeiend aan."},{"id":177,"text":"Ik neem een vreemde of ongewone lichaamshouding aan — of anderen merken dit vaker op dan ikzelf."},{"id":178,"text":"Ik heb moeite met het hanteren van kleine voorwerpen — knopen dichtmaken, kleine schroefjes vastdraaien, of precisiewerk."},{"id":179,"text":"Ik draai met mijn hele lichaam om ergens naar te kijken, in plaats van alleen mijn hoofd te draaien."},{"id":180,"text":"Ik heb weinig spierkracht, of mijn spierkracht wisselt sterk."},{"id":181,"text":"Ik houd voorwerpen niet stevig vast en laat dingen uit mijn handen vallen."},{"id":182,"text":"Ik heb weinig besef van mijn lichaamspositie in een ruimte — ik weet niet goed waar mijn lichaam zich bevindt zonder te kijken."},{"id":183,"text":"Ik ben niet altijd bewust van mijn eigen lichaamssignalen — ik voel bijvoorbeeld geen honger, dorst of toiletdrang tot het heel urgent wordt."},{"id":184,"text":"Ik loop tegen voorwerpen of mensen aan — ik mis ze in mijn ruimtelijke waarneming."},{"id":185,"text":"Ik maak een hangerige indruk of leun vaak tegen meubilair, muren of mensen aan."},{"id":186,"text":"Ik struikel vaak of heb een sterke neiging om te vallen."},{"id":187,"text":"Ik beweeg mijn bovenlichaam heen en weer — wiegen of schommelen, bewust of onbewust."},{"id":188,"text":"Er zijn bepaalde bewegingen of lichaamshoudingen die ik niet kan verdragen — ze voelen heel oncomfortabel of zelfs pijnlijk."},{"id":189,"text":"Merk je dat je onbewust vaak herhalende, ingewikkelde bewegingen maakt — vooral bij verveling of frustratie? Denk aan friemelen, draaien, tikken met vingers, of steeds dezelfde beweging herhalen. Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in."},{"id":190,"text":"Mijn spierkracht kan sterk wisselen — het ene moment ben ik sterk, het andere moment heb ik nauwelijks kracht."},{"id":191,"text":"Mijn handschrift of tik-druk is wisselend — soms te hard, soms te zacht, of het wisselt binnen één tekst."},{"id":192,"text":"Ik heb het gevoel dat bepaalde ledematen of lichaamsdelen niet bij mij horen — of ik voel ze anders dan de rest."},{"id":193,"text":"Ik vind het moeilijk om te huppelen, springen, fietsen, of andere gecoördineerde bewegingen te maken — of ik heb dat als kind lang moeilijk gevonden."},{"id":194,"text":"Ik heb soms geen idee wat mijn lichaam aan het doen is — ik merk pas achteraf dat ik in een bepaalde houding zat of een bepaalde beweging maakte."},{"id":195,"text":"Ik presteer heel slecht bij sport — niet door gebrek aan motivatie maar omdat mijn lichaam niet goed meewerkt."},{"id":196,"text":"Ik raak heel snel vermoeid, vooral in een lawaaierige of fel verlichte omgeving, of wanneer ik lang moet staan."},{"id":197,"text":"Ik verlies het contact met mijn lichaam als ik tegelijk naar iets kijk of luister — ik merk niet meer hoe ik zit, sta of beweeg."},{"id":198,"text":"Ik vind het moeilijk om bewegingen na te doen — als iemand me voordoet wat ik moet doen, lukt het niet goed om dat met mijn eigen lichaam te kopiëren."},{"id":199,"text":"Ik weet soms niet hoe ik mijn lichaam moet bewegen — ik kan een houding niet aanpassen om een taak beter uit te voeren, of ik doe het verkeerd zonder het te merken."},{"id":200,"text":"Ik kijk naar mijn voeten als ik loop — alsof ik visueel moet checken wat mijn lichaam doet."},{"id":201,"text":"Ik kijk naar mijn handen tijdens een activiteit — ik moet zien wat ze doen om de beweging goed uit te voeren."},{"id":202,"text":"Het overkomt me dat ik volledig in beslag genomen word door een lichaamsbeweging — ik ben dan helemaal opgegaan in de beweging en merk de rest niet meer."},{"id":203,"text":"Ik heb soms fysieke ervaringen die niet kloppen met de werkelijkheid — bijvoorbeeld het gevoel te zweven, vallen of bewegen terwijl ik stillig."},{"id":204,"text":"Ik neem onwillekeurig een bepaalde lichaamshouding aan in reactie op prikkels die niets met mijn lichaam te maken hebben — zoals een geluid, beeld, geur of smaak."},{"id":205,"text":"Ik heb een sterk proprioceptief geheugen — ik begrijp instructies beter wanneer de exacte bewegingen worden voorgedaan, en ik onthoud dingen via lichaamsgevoel."},{"id":206,"text":"Bepaalde lichaamshoudingen of bewegingen roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."},{"id":207,"text":"Ik doe bepaalde handelingen na wanneer instructies worden gegeven — ik moet het zien en nadoen om het te begrijpen."},{"id":208,"text":"Ik verzet me tegen bewegingen of houdingsveranderingen van mijn hoofd — mijn hoofd bewegen voelt onprettig of desoriënterend."},{"id":209,"text":"Ik reageer schrikachtig op gewone bewegingsactiviteiten — schommelen, glijden, of draaien voelt bedreigend."},{"id":210,"text":"Ik vind het moeilijk om op oneffen of instabiele ondergrond te lopen — zand, gras, kinderkopjes of een wankel oppervlak."},{"id":211,"text":"Ik houd er niet van om met mijn hoofd naar beneden te hangen."},{"id":212,"text":"Wordt angstig of raakt overstuur wanneer voeten de grond niet meer raken."},{"id":213,"text":"Ik houd van schommelen, draaien of draaimolens — dat type beweging voelt prettig of kalmerend."},{"id":214,"text":"Ik draai om mijn eigen as of loop in rondjes of over en weer — bewust of onbewust, soms als vorm van regulatie."},{"id":215,"text":"Ik ben bang om te vallen en heb hoogtevrees — zelfs bij geringe hoogte voel ik me onveilig."},{"id":216,"text":"Merk je dat je onbewust gaat draaien, springen of wiegen — vooral bij verveling of frustratie? Misschien was dit als kind duidelijker aanwezig, maar zit het er stiekem nog steeds in. Denk ook aan subtielere vormen: wiebelen op een stoel, schommelen met je been, of steeds heen en weer bewegen."},{"id":217,"text":"Gebeurt het dat dezelfde bewegingsactiviteit (schommelen, autorijden, draaien) de ene keer prima voelt maar een andere keer niet te verdragen is — afhankelijk van hoe je dag is, hoe moe je bent, of hoeveel je al hebt moeten verwerken?"},{"id":218,"text":"Ik verzet me tegen nieuwe of onbekende bewegingsactiviteiten — ik moet precies weten wat er gaat gebeuren voor ik meedoe."},{"id":219,"text":"Ik loop op mijn tenen — of deed dit als kind opvallend lang."},{"id":220,"text":"Ik raak gedesoriënteerd bij een verandering in de positie van mijn hoofd — als ik bukken, achterover leunen of opzij kijk, verlies ik even mijn oriëntatie"},{"id":221,"text":"Ik lijk me niets aan te trekken van de risico’s van hoogte of gevaarlijke situaties — ik merk het gevaar niet op of het roept geen angst op."},{"id":222,"text":"Ik houd mijn hoofd altijd recht omhoog, ook wanneer mijn lichaam scheef of voorovergebogen is — alsof mijn hoofd los staat van de rest."},{"id":223,"text":"Ik word misselijk of moet braken bij te veel beweging — in een auto, op een schommel, in een draaimolen, of bij het scrollen op een scherm."},{"id":224,"text":"Ik merk beweging om me heen niet op wanneer ik tegelijk naar iets kijk of luister — ik verlies het besef van wat er fysiek om me heen beweegt."},{"id":225,"text":"Ik vermijd activiteiten waarbij ik mijn evenwicht moet bewaren — balanceren, fietsen op oneffen terrein, of sporten met snelle richtingsveranderingen."},{"id":226,"text":"Ik verlies mijn oriëntatiegevoel op lawaaierige of fel verlichte plaatsen — ik weet even niet meer waar ik ben of welke kant ik op moet."},{"id":227,"text":"Ik beweeg mijn bovenlichaam heen en weer tijdens andere activiteiten — bijvoorbeeld bij het kijken naar een video, lezen, of aan tafel zitten."},{"id":228,"text":"Ik inspecteer een oppervlak visueel voordat ik erop ga staan of lopen — ik moet eerst zien of het veilig en stabiel is."},{"id":229,"text":"Ik lijk voortdurend in beweging te zijn — wiebelen, tikken, schommelen, draaien — alsof mijn lichaam niet tot stilstand komt."},{"id":230,"text":"Ik maak onwillekeurige bewegingen in reactie op prikkels die niets met beweging te maken hebben — zoals een geluid, beeld, geur of smaak."},{"id":231,"text":"Ik ervaar soms beweging die er niet is — bijvoorbeeld het gevoel te vliegen, draaien of vallen terwijl ik stillig."},{"id":232,"text":"Bepaalde bewegingen of evenwichtservaringen roepen bij mij automatisch een reactie op — een emotie, herinnering of lichamelijke reactie."}];
const OPTIONS = [{"value":"NZ","label":"NZ"},{"value":"WW","label":"WW"},{"value":"W","label":"W"},{"value":"N","label":"N"}];
const CACHE_KEY = "echoQuestionnaireDraftV1";
const QUEUE_KEY = "echoQuestionnaireQueueV1";
const RETRY_BASE_MS = 5000;
const RETRY_MAX_MS = 300000;

const state = { answers: {}, currentIndex: 0, submittedId: null, respondentName: "", sending: false, retryTimer: null };
const el = {
  intro: document.getElementById("intro"),
  questionnaire: document.getElementById("questionnaire"),
  completion: document.getElementById("completion"),
  start: document.getElementById("start-button"),
  count: document.getElementById("question-count"),
  respondentName: document.getElementById("respondent-name"),
  progressLabel: document.getElementById("progress-label"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-fill"),
  questionText: document.getElementById("question-text"),
  answerList: document.getElementById("answer-list"),
  validation: document.getElementById("validation-message"),
  previous: document.getElementById("previous-button"),
  next: document.getElementById("next-button"),
  saveStatus: document.getElementById("save-status"),
  deliveryStatus: document.getElementById("delivery-status"),
  deliveryText: document.getElementById("delivery-text"),
  spinner: document.getElementById("submission-spinner"),
  edit: document.getElementById("edit-button"),
  restart: document.getElementById("restart-button"),
  restartDialog: document.getElementById("restart-dialog"),
  cancelRestart: document.getElementById("cancel-restart-button"),
  confirmRestart: document.getElementById("confirm-restart-button")
};

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function getQueue() {
  return readJson(QUEUE_KEY, []);
}

function saveQueue(queue) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  updateUnloadProtection();
}

function hasPendingSubmissions() {
  return getQueue().length > 0 || state.sending;
}

function updateUnloadProtection() {
  window.onbeforeunload = hasPendingSubmissions() ? event => {
    event.preventDefault();
    event.returnValue = "";
    return "";
  } : null;
}

function saveDraft() {
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    answers: state.answers,
    currentIndex: state.currentIndex,
    respondentName: state.respondentName,
    updatedAt: new Date().toISOString()
  }));
  el.saveStatus.textContent = "Op dit toestel bewaard";
}

function loadDraft() {
  const draft = readJson(CACHE_KEY, null);
  if (!draft || !draft.answers) return;
  state.answers = draft.answers;
  state.currentIndex = Math.min(Math.max(Number(draft.currentIndex) || 0, 0), QUESTIONS.length - 1);
  state.respondentName = draft.respondentName || "";
  el.respondentName.value = state.respondentName;
}

function renderQuestion() {
  const question = QUESTIONS[state.currentIndex];
  const number = state.currentIndex + 1;
  const percent = Math.round((state.currentIndex / QUESTIONS.length) * 100);
  el.progressLabel.textContent = `VRAAG ${number} VAN ${QUESTIONS.length}`;
  el.progressPercent.textContent = `${percent}%`;
  el.progressFill.style.width = `${percent}%`;
  el.questionText.textContent = question.text;
  el.answerList.querySelectorAll(".answer-option").forEach(node => node.remove());

  OPTIONS.forEach(option => {
    const label = document.createElement("label");
    label.className = "answer-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `answer-${question.id}`;
    input.value = option.value;
    input.checked = state.answers[String(question.id)] === option.value;
    input.addEventListener("change", () => selectAnswer(option.value));
    const text = document.createElement("span");
    text.className = "answer-code";
    text.textContent = option.label;
    label.append(input, text);
    el.answerList.appendChild(label);
  });

  el.previous.disabled = state.currentIndex === 0;
  el.previous.style.opacity = state.currentIndex === 0 ? ".45" : "1";
  el.next.innerHTML = state.currentIndex === QUESTIONS.length - 1 ? 'Afronden <span aria-hidden="true">✓</span>' : 'Volgende <span aria-hidden="true">→</span>';
  el.validation.textContent = "";
  saveDraft();
}

function selectAnswer(value) {
  const question = QUESTIONS[state.currentIndex];
  state.answers[String(question.id)] = value;
  el.validation.textContent = "";
  saveDraft();
}

function moveQuestion(direction) {
  if (direction < 0 && state.currentIndex === 0) return;
  if (direction > 0) {
    const question = QUESTIONS[state.currentIndex];
    if (!state.answers[String(question.id)]) {
      el.validation.textContent = "Kies een antwoord om verder te gaan.";
      return;
    }
    if (state.currentIndex === QUESTIONS.length - 1) {
      finishQuestionnaire();
      return;
    }
  }
  state.currentIndex += direction;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cycleAnswer(direction) {
  const question = QUESTIONS[state.currentIndex];
  const currentValue = state.answers[String(question.id)];
  const currentIndex = OPTIONS.findIndex(option => option.value === currentValue);
  const nextIndex = currentIndex === -1
    ? (direction > 0 ? 0 : OPTIONS.length - 1)
    : (currentIndex + direction + OPTIONS.length) % OPTIONS.length;
  const nextOption = OPTIONS[nextIndex];
  selectAnswer(nextOption.value);
  const radio = el.answerList.querySelector(`input[value="${nextOption.value}"]`);
  if (radio) radio.focus();
}

function showQuestionnaire() {
  el.intro.classList.add("hidden");
  el.completion.classList.add("hidden");
  el.questionnaire.classList.remove("hidden");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createSubmission() {
  const answers = QUESTIONS.map(question => state.answers[String(question.id)] || "");
  return {
    submissionId: crypto.randomUUID(),
    respondentName: state.respondentName.trim(),
    submittedAt: new Date().toISOString(),
    questionCount: QUESTIONS.length,
    answers
  };
}

function finishQuestionnaire() {
  const unanswered = QUESTIONS.find(question => !OPTIONS.some(option => option.value === state.answers[String(question.id)]));
  if (unanswered) {
    state.currentIndex = unanswered.id - 1;
    renderQuestion();
    el.validation.textContent = "Beantwoord eerst deze vraag om verder te gaan.";
    return;
  }

  const submission = createSubmission();
  const queue = getQueue();
  queue.push({ payload: submission, attempts: 0, nextAttemptAt: 0, createdAt: Date.now() });
  saveQueue(queue);
  state.submittedId = submission.submissionId;
  el.questionnaire.classList.add("hidden");
  el.completion.classList.remove("hidden");
  el.completion.querySelector("#completion-copy").textContent = "Je antwoorden zijn op dit toestel bewaard. Laat deze pagina open tot de synchronisatie met de spreadsheet bevestigd is.";
  setDeliveryState("queued", "Inzending lokaal bewaard. Verbinding wordt geprobeerd…");
  window.scrollTo({ top: 0, behavior: "smooth" });
  processQueue();
}

async function sendSubmission(item) {
  if (!API_URL || API_URL.includes("PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    throw new Error("API_URL_NOT_CONFIGURED");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "submit", ...item.payload }),
    redirect: "follow"
  });

  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const result = await response.json();
  if (!result || result.success !== true) {
    throw new Error(result && result.error ? result.error : "SERVER_REJECTED");
  }
  return result;
}

async function processQueue() {
  if (state.sending) return;

  const queue = getQueue();
  if (!queue.length) {
    if (state.submittedId) setDeliveryState("sent", "Inzending ontvangen door de spreadsheet.");
    updateUnloadProtection();
    return;
  }

  const item = queue[0];
  const delay = Math.max(0, item.nextAttemptAt - Date.now());
  if (delay > 0) {
    clearTimeout(state.retryTimer);
    state.retryTimer = setTimeout(processQueue, delay);
    updateUnloadProtection();
    return;
  }

  state.sending = true;
  updateUnloadProtection();
  setDeliveryState("sending", "Bezig met verzenden…");

  try {
    const result = await sendSubmission(item);
    const currentQueue = getQueue().filter(entry => entry.payload.submissionId !== item.payload.submissionId);
    saveQueue(currentQueue);
    state.sending = false;

    if (state.submittedId === item.payload.submissionId) {
      if (currentQueue.length) {
        setDeliveryState("sending", "Je inzending is ontvangen. Andere openstaande gegevens worden nog gesynchroniseerd…");
      } else {
        setDeliveryState("sent", result.duplicate ? "Deze inzending was al ontvangen. Alles is in orde." : "Inzending ontvangen door de spreadsheet.");
      }
    }

    updateUnloadProtection();
    if (currentQueue.length) processQueue();
  } catch (error) {
    const currentQueue = getQueue();
    const index = currentQueue.findIndex(entry => entry.payload.submissionId === item.payload.submissionId);
    if (index >= 0) {
      currentQueue[index].attempts = (currentQueue[index].attempts || 0) + 1;
      const delayMs = Math.min(RETRY_BASE_MS * Math.pow(2, Math.min(currentQueue[index].attempts - 1, 6)), RETRY_MAX_MS);
      currentQueue[index].nextAttemptAt = Date.now() + delayMs;
      saveQueue(currentQueue);
    }

    state.sending = false;
    const message = error.message === "API_URL_NOT_CONFIGURED"
      ? "De API-URL moet nog worden ingevuld. Je inzending blijft lokaal bewaard."
      : "Nog niet bevestigd. Je inzending blijft bewaard en wordt opnieuw geprobeerd.";
    setDeliveryState("error", message);
    updateUnloadProtection();

    clearTimeout(state.retryTimer);
    const attempts = index >= 0 ? currentQueue[index].attempts : 1;
    const retryDelay = Math.min(RETRY_BASE_MS * Math.pow(2, Math.min(attempts - 1, 6)), RETRY_MAX_MS);
    state.retryTimer = setTimeout(processQueue, retryDelay);
  }
}

function setDeliveryState(status, message) {
  el.deliveryStatus.dataset.state = status;
  el.deliveryText.textContent = message;
  const pending = hasPendingSubmissions();
  el.spinner.classList.toggle("hidden", !pending);
  el.deliveryStatus.classList.toggle("is-pending", pending);
}

function startQuestionnaire() {
  const name = el.respondentName.value.trim();
  if (!name) {
    el.respondentName.setCustomValidity("Vul je naam in om te starten.");
    el.respondentName.reportValidity();
    return;
  }
  el.respondentName.setCustomValidity("");
  state.respondentName = name;
  saveDraft();
  showQuestionnaire();
}

function restartQuestionnaire() {
  clearTimeout(state.retryTimer);
  localStorage.removeItem(CACHE_KEY);
  localStorage.removeItem(QUEUE_KEY);
  state.answers = {};
  state.currentIndex = 0;
  state.submittedId = null;
  state.respondentName = "";
  state.sending = false;
  el.respondentName.value = "";
  el.restartDialog.close();
  el.questionnaire.classList.add("hidden");
  el.completion.classList.add("hidden");
  el.intro.classList.remove("hidden");
  el.start.textContent = "Start de vragenlijst ↗";
  setDeliveryState("sent", "Geen openstaande inzendingen.");
  updateUnloadProtection();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

el.start.addEventListener("click", startQuestionnaire);
el.respondentName.addEventListener("input", () => {
  el.respondentName.setCustomValidity("");
  state.respondentName = el.respondentName.value;
  saveDraft();
});

el.previous.addEventListener("click", () => moveQuestion(-1));
el.next.addEventListener("click", () => moveQuestion(1));
el.edit.addEventListener("click", () => {
  state.currentIndex = 0;
  showQuestionnaire();
});
el.restart.addEventListener("click", () => el.restartDialog.showModal());
el.cancelRestart.addEventListener("click", () => el.restartDialog.close());
el.confirmRestart.addEventListener("click", restartQuestionnaire);

document.addEventListener("keydown", event => {
  if (el.questionnaire.classList.contains("hidden")) return;
  if (el.restartDialog.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;

  const target = event.target;
  const tagName = target && target.tagName ? target.tagName.toLowerCase() : "";
  if (["textarea", "select"].includes(tagName) || (tagName === "input" && !target.matches('input[type="radio"]'))) return;
  if (target && target.isContentEditable) return;

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveQuestion(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveQuestion(1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    cycleAnswer(-1);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    cycleAnswer(1);
  }
});

window.addEventListener("online", processQueue);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) processQueue();
});

loadDraft();
el.count.textContent = `${QUESTIONS.length} vragen`;
if (Object.keys(state.answers).length) el.start.textContent = "Verdergaan met de vragenlijst ↗";

const pendingQueue = getQueue();
if (pendingQueue.length) {
  const latestPending = pendingQueue[pendingQueue.length - 1].payload;
  state.submittedId = latestPending.submissionId;
  state.respondentName = latestPending.respondentName || state.respondentName;
  el.intro.classList.add("hidden");
  el.completion.classList.remove("hidden");
  el.completion.querySelector("#completion-copy").textContent = "Er staat nog een inzending klaar om naar de spreadsheet te synchroniseren. Laat deze pagina open tot de synchronisatie bevestigd is.";
  setDeliveryState("queued", "Er staat nog een inzending klaar om te synchroniseren…");
}

updateUnloadProtection();
processQueue();
