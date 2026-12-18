# VitaComp – utviklingsinstruksjoner
Les også [STATUS.md](STATUS.md) før arbeid. Disse filene er prosjektets overlevering mellom utviklingsøkter og chatter.

## Arbeidsmåte
- Norsk bokmål. Direkte, konkrete svar. Gjør avtalte oppgaver, ikke gjenta planer uten å gjennomføre.
- Enkelhet: brukerhandlinger bør normalt være 1–2 klikk og under ett minutt. Forklar på forhånd dersom et oppsett krever mer.
- Behold eksisterende arkitektur. Ikke innfør nye kontoer, abonnementer, hostingleverandører eller betalte API-er uten uttrykkelig godkjenning.
- Hent gjeldende main fra GitHub før endring. Les koden; ikke bygg videre på en gammel chat eller en lokal kopi uten å sammenligne.
- Oppdater STATUS.md i samme commit som funksjonsendringer. Registrer hva som er implementert, hva som faktisk er testet, hva som er utestående, og neste konkrete oppgave.
- Bruk små, sammenhengende commits. Bevar eksisterende funksjoner, data, bilder og animasjoner. Ikke overskriv hele appen eller gamle brukerdata.
- Skill mellom kodekontroll, simulert funksjonstest, nettlesertest, publisering og test på fysisk iPhone. Ikke påstå at en test er utført uten belegg.
- Kontroller GitHub-commit og Cloudflare-publisering hver for seg. Ved problemer: beskriv den konkrete hindringen, og ikke be brukeren gjenta trinn som allerede er utført.
- Offentlig repo inneholder bare appkode, felles referansedata og generiske utviklingsnotater. Aldri legg inn personlige helseopplysninger, økonomi, matplaner, treningsplaner, sikkerhetskopier eller private nøkler. Brukerdata tilhører brukeren, ikke appens kildekode.

## Arkitektur og sikkerhet
- Aktivt repo: hakonkavli-ux/Vitacomp-offline-mode, branch main. Aktiv app: https://v.vitacomp.workers.dev/
- Cloudflare Workers publiserer fra GitHub. Netlify og Dropbox OAuth er ikke aktiv driftsarkitektur. Ikke bytt plattform uten avtale.
- Firebase Authentication (Google) og Firestore for privat synkronisering, localStorage for offline bruk. Brukerdata skal være isolert per UID. Bekreft tilgangsregler med faktiske tester før deling utenfor egen enhet.
- Felles matvarer og øvelser er statiske biblioteker. Nye brukere skal få disse, men aldri en annen brukers personlige opplysninger eller planer.
- Appens aktive filer er index.html, manifest.json, sw.js, css/, js/, assets/ og ikoner i rot. Eldre kopier i rot og VitaComp-revisjon-4-lokal-dropbox/ er ikke aktive og skal ikke overskrives ved ordinære oppdateringer.
- Ved endring av statiske appfiler: kontroller referanser i index.html og service worker, oppdater cacheversjon, test både oppstart og offline-funksjon.
- GitHub-tilgang er gitt til aktivt repo. Bruk connector til å lese og oppdatere; unngå manuell filopplasting dersom tilgangen virker.

## Regresjonskrav
- Oppdateringer skal bevare eksisterende brukerdata, funksjoner og design på tvers av kosthold, økonomi, trening og helse. Ikke endre lagringsnøkler eller datastruktur uten bakoverkompatibilitet og kontrollert migrering. Test bevaring av data og eksisterende funksjoner ved relevante endringer; oppgi hva som ikke er verifisert. Eldre appinstanser skal ikke overskrive nyere registreringer.

## Kontinuerlig overlevering mellom chatter
- Oppdater STATUS.md fortløpende som en obligatorisk del av arbeidet, uten at bruker skal måtte be om det. Registrer også avtalte, utestående oppgaver og brukerbekreftede observasjoner selv om implementering ikke er ferdig. Oppdater AGENTS.md ved nye varige arbeidskrav.
- Ved ny chat: les AGENTS.md og STATUS.md fra gjeldende main før endringer. Bruk siste kode som fasit, ikke antakelser fra tidligere samtaler. Marker utestående arbeid tydelig og fortsett derfra.
- Bruker har observert at oppdateringer kan bruke omtrent to minutter før de vises på mobilen. Dette er en observasjon, ikke en garantert publiseringstid. Kontroller versjon, Cloudflare-publisering og eventuell offline-cache før samme feil rettes på nytt. Ikke slett lokal lagring eller tving omstart av et aktivt registreringsskjema for å hente ny kode.
- Overleveringsfiler er offentlig prosjektinformasjon, ikke sikkerhetskopier av private brukerdata. Behold personlige opplysninger i privat lagring.

## Personvern og automatisk synkronisering
- Google-valg i velkomst skal aktivere synkronisering uten separat oppsett. Ingen løpende manuell kontroll ved normal bruk. Ved nettutfall beholdes lokale data; prøv igjen automatisk. Vis tydelig beskjed ved vedvarende feil eller konflikt.
- Firestore-regler i firestore.rules er ønsket policy, ikke bevis for aktiv serverpolicy. Før videre deling: verifiser publiserte regler og test med to separate testkontoer og uten innlogging, kun syntetiske testdata.
## Forenkling og import
- Avansert under panseret, enkelt på skjermen. Vis relevante felter, skjul valgfrie detaljer. Import i ordinær registrering. Nettlenke først der pålitelig, bilde/tekst som alternativ. Ikke gjett mengder. Veiledningsmotor separat fra fagmodulene, tåler manglende mål. Ikke presenter uimplementert import som tilgjengelig.

- Felles grunnveiledning: fremhev én eksisterende knapp direkte i grensesnittet, liten tekstboble med pil og én kort setning, separat fast navigasjon nederst med store Neste/Hopp over og trinnteller. Korte kontekstuelle guider for underfaner, ikke lange modaler. Hopp over og manuell gjenåpning; ikke blokker andre dialoger eller registreringer.

## Faste krav til skanning av matvarer og tilskudd
- Behold to separate bildevalg: produktets forside (eller skjermbilde med produktinformasjon) og næringsdeklarasjon (eller skjermbilde med deklarasjon). Begge kan velges fra bildebibliotek eller kamera.
- Automatisk skanning starter først når begge bilder er valgt. Ett bilde skal aldri starte automatisk skanning.
- Ved manuelt trykk på Les etikett med bare ett bilde skal en bekreftelsesdialog opplyse nøyaktig hvilken side som mangler. Avbryt skal ikke sende bilder, bruke AI-kvote eller endre skjemaet. Fortsett kan lese det ene bildet. Ikke fjern eller omgå denne kontrollen ved støtte for skjermbilder eller andre importmetoder.
- Avleste produktopplysninger og næringsverdier med entydig grunnlag fylles i redigerbare registreringsfelt. Uklart grunnlag krever valg før næringsverdier fylles. Behold manuelt utfylte verdier. Bruker kontrollerer skjemaet og lagrer selv; ingen automatisk lagring.
- Endringer i skanneflyt, validering eller etablerte brukerbeskyttelser krever uttrykkelig godkjenning. En feilrapport om én del av flyten er ikke godkjenning til å fjerne andre kontroller. Før endring, kontroller disse kravene mot faktisk kode og test både ett og to bilder samt avbryt.

## Mengdesystem for tilskudd
- Tilskudd beholder dose som intern beregningsenhet. Tilby gram/mg når entydig masse per dose er deklarert, og ts/ss når entydig skjemål per dose er deklarert. Ikke anta tetthet, dosevekt eller næringsinnhold ut fra produktnavn. Vis alltid enhet, også når bare én er tilgjengelig. Oppskrifter og matplan skal bruke samme mengdesystem; eksisterende næringsgrunnlag og historikk beholdes.

- Egne tilskudd skal kunne redigeres fra produktdetaljen. Behold produkt-ID, pris-/butikkhistorikk og historiske måltidssnapshots. Ikke opprett duplikat ved redigering. Vis næring og pris per registrert dose i editoren.

- Behold dose som valg. Vis deklarert mengde per dose ved produktnavnet i mengdedialog og ingrediensredigering, samt beregnet fysisk mengde ved siden av antall doser. Oppdater omregningen når mengde endres. Bruk kun deklarert dosegrunnlag, ikke antatt masse. Samme visning i oppskrift og matplan; ingen endring av intern doseberegning eller historiske data.

- Legg til måltid skal gi direkte tilgang til lagrede oppskrifter. I nytt/redigert måltid skal ingrediensvelgeren tilby matvarer, oppskrifter og tilskudd, med tydelige kategorier. Behold måltidsmaler og eksisterende mengdeberegning. Oppskriftsredigering skal fortsatt hindre rekursive oppskrifter.

- Kalenderens dag-/ukeknapp Legg til måltid skal også ha tilgang til oppskrifter via den generelle hurtigvelgeren, ikke bare via en separat oppskriftsknapp eller måltidsmal. Test alle innganger ved endring av velgeren.

- Vis registrert mengde for hver ingrediens i både dagvisning og utvidet ukedag. Oppskrift viser porsjon/stykk etter registrert inndeling og gram bare når ferdigvekten er målt. Mengdedialog viser andel av hele oppskriften. Ikke endre historiske mengder eller anta ferdigvekt.

## Næringsmål og kalender
- Vis antall oppnådde mål av alle konfigurerte næringsmål (uten energimål som allerede vises separat), og avvik med prosent i rød tekst. Trykk på mål åpner rubrikker i samme stil som profilens BMR/vekt, med registrert inntak og mål: gult underskudd, rødt over maksimum, grønt innenfor, nøytralt ufullstendig grunnlag. Del beregning mellom start og matplan, bruk registrerte dager og ikke behandle manglende næringsdata som null. Ikke oppfinn øvre grenser. Oppskrifter med bare porsjonsgrunnlag skal uttrykkelig vise at ferdigvekt ikke er målt, ikke angi estimert beregningsvekt som faktisk gram.

- Alle RS1–RS5 vises og registreres i gram, også under 1 g og i andre virkestoffer. Konverter eksplisitte enheter ved visning/summering, ikke omskriv brukerdata. Målpopup har kompakte kvadratiske rubrikker med underskudd først, deretter overskudd, uavklarte og oppnådde. Prosentavvik under måltidene vises på én kompakt horisontal linje, med utvidbart valg for flere avvik. Behold statusfarger og felles beregning.

- Næringsmålpopup skal være svært kompakt: små kvadratiske rubrikker, ca. 78 px minimumsbredde, tett avstand og tydelige inntaks-/måltall. Underskudd først. Ikke fjern status eller måltall for å spare plass.

- Månedskalender: behold dato, kalorier og kostnad; marker næringsmål med dempet grønn, olivengul, grønnblandet jordrød og grå. Fargeforklaring innledes med Næringsmål. Rødt prioriteres ved overskridelse; gult ved bekreftet underskudd; grønt bare når alle mål bekreftet; grått ved uavklart/planlagt, tomme dager uten farge. År: behold månedskort med eksisterende energi/kostnad, legg til fordelingslinje og andel dager med alle mål oppnådd; trykk åpner måned. Ikke bruk fremtidige planer som bekreftet inntak.

- Enkeltdager har null slingringsmonn. Uke/måned: minst 1/3 av vurderte dager med samme dagsavvik gir gul/rød periode, rødt prioriteres. År viderefører månedsstatus og beholder fordeling. Manglende/fremtidige dager regnes ikke som oppnådd; minst 2/3 av forløpte dager må kunne vurderes før periodefarge gis, ellers grå. Pågående eller ufullstendige perioder merkes foreløpige. Legenden bruker små, fullfargede, sterkere sirkler enn kalenderflaten. Vis 1/3-regelen ved periodeoversikten, ikke påfør den enkeltdager.

- Måltidseditorens ingredienslinje skal ha direkte enhetsvalg ved mengdefeltet, ikke bare fast tekst eller skjult valg bak produktnavnet. Oppskrifter med målt ferdigvekt åpnes i gram som standard, porsjoner er fortsatt valgbart. Vis omregning når grunnlag finnes; uten målt ferdigvekt vises dette tydelig. Enhetsbytte alene skal ikke endre faktisk mengde, næring eller pris.

- Kompakt næringsstatus: kort teller «20/23 mål» på høyre side, uten «oppnådd». Uavklarte mål har liten klikkbar tekst som åpner forklaring med aktuelle næringsstoffer og matvarer/oppskrifter som mangler verdi. Bruk samme forklaring på start og matplan; ikke endre målberegning eller anta null.

- Teksten «N mål kan ikke vurderes» plasseres ved siden av høyrestilt målteller, på samme linje når plassen tillater det, og vises bare når antallet er større enn null. Behold klikkbar forklaring og avvikslinje.

- Næringsstatus og prosentavvik skal stå på samme linje, uten separat Avvik-overskrift. Teller helt til høyre og eventuell klikkbar uavklart-tekst ved siden av. Komprimer på både start og matplan; behold horisontal rulling og utvidbart valg for flere avvik.

- Måltellerens eksempel 20/23 er ikke en fast verdi: tell oppnådde og alle konfigurerte mål dynamisk. Ved smal skjerm kan uavklart-teksten brytes til neste linje for å unngå overlapp.

- Ikke vis forklaringssetningen om 1/3-regel og dagsmargin under ukefanen; behold selve beregningen og øvrig status.

- Hver utvidet enkeltdag i ukefanen skal vise samme kompakte næringsstatus under egne måltider, med dagsavvik, dynamisk teller og klikkbar forklaring. Alle popup-handlinger må avgrenses til datoen, ikke ukesgjennomsnitt. Behold samlet ukestatus separat.

- Ukefanens dagsoverskrifter (dato, kalorier, kostnad) skal beholde ordinær stil uten næringsstatus-farget kant, strek eller bakgrunn. Næringsstatus vises under måltidene; måneds-/årsmarkeringene beholdes.

- Uavklart-tekst skal stå FØR måltelleren, som står ytterst til høyre. Næringsstatus direkte under måltider og før Matvarer i perioden; dagstatus i utvidet ukedag beholdes. Forklaringsteksten om 1/3-regelen skal ikke vises noe sted i brukergrensesnittet; beregningen beholdes.

- Månedskort i årsoversikten viser kun månedsnavn, kalorier og dynamisk næringsmålteller (oppnådde/konfigurerte mål, samme beregning som månedens næringsstatus). Fjern kostnad, fordelingslinje, dagsprosenter og tekst om foreløpig/uavklart på selve kortet. Behold periodens farge, legendemarkører og navigasjon til måned.

- Næringsstatus skal være en egen tydelig avgrenset kompakt rubrikk, både i dagsfanen og som separat søskenrubrikk rett etter hver utvidet ukedags måltidskort. Ikke la teksten flyte uinnrammet på dagskortets bakgrunn. Dagsfanens rubrikk skal være etter Legg til måltid, men før Matvarer i perioden; ukedagens rubrikk direkte etter egne måltider. Behold lys/mørk kontrast.

- Fargeforklaring i uke/måned: vis aktuell periodes tilleggsstatus (foreløpig og vurderte dager) direkte etter den tilsvarende fargens eksisterende etikett. Ikke gjenta sirkel eller statusord på egen linje. Årslegenden beholdes uten periodetall.

- Ingen rubrikk-i-rubrikken: ukedagens næringsstatus skal ligge utenfor dagskortets avsluttende section, med samme ordinære kortstil og bredde som øvrige rubrikker. Vis bare når dagen er utvidet; behold datoavgrenset popup.

- Rekkefølge i dagsfanen: måltider, Legg til måltid, separat næringsstatus, Matvarer i perioden. Ukefanens dagskort beholder Legg til måltid over separat næringsstatus.

- Ikke vis forklaringsteksten «Kalorier og matkostnad per dato · * enkelte verdier mangler» i månedskalenderen. Behold tall og øvrig funksjon.

- Årsfanen skal ikke ha egen samlet næringsstatus-rubrikk under månedskortene. Næringsmål vises på hvert månedskort; behold månedsnavigasjon og øvrige faners status.

- Ukefanens samlede næringsstatus og fargeforklaring skal være én rubrikk, med statuslinjen øverst og fargekodene under, uten ekstra ramme. Enkeltdagenes separate rubrikker beholdes.

- Målrubrikkene skal ha innvendig luft og tekst som ikke overlapper rammen. Bruk egen tile-stil uten profilkortets vkmetric-regler, kompakt avrunding ved visning (ikke i beregninger), prosent samlet, og tillat høydevekst dersom innholdet ellers ikke får plass. Enkeltnæringsstoff vises i en kompakt ca. 120 px rubrikk.

- Næringsstoffpanelet skal i sammenfoldet tilstand vise energi, protein og fett, med uttoning fra fett og kun en liten uttonet forhåndsvisning av karbohydrat. Vis alle åpner hele listen. Samme løsning for alle matplanperioder.
- Ikke vis Matvarer i perioden i dagsfanen. Behold rubrikken for uke, måned og år.

- Andre virkestoffer skal ikke ha separat rubrikk i matplanen. Vis dem som ordinære rader nederst i den utvidbare næringsstofflisten i alle perioder, med eksisterende enheter og summering.

- Bruker godkjente kompakte næringsinntaksrubrikker i stedet for liste: fire makrorubrikker med inntak/mål og nøytral fremdriftslinje som sammenfoldet forhåndsvisning, deretter ved Vis alle små rubrikker for vitaminer/mineraler og øvrige næringsstoffer/virkestoffer. Næringsmålpopup beholdes separat med statusfarger. Ikke mist enheter eller registrerte stoffer. Samme panel på alle matplanperioder; gjennomsnitt per registrert dag beholdes.

- Næringsinntaksrubrikker: navn i halvfet skrift og full kontrast; mengder i normal skrift med roligere kontrast, bortsett fra makrotall som fortsatt fremheves. Overskriften Næringsstoffer og Vis alle skal ikke ha egen knapp-ramme eller bakgrunn; behold klikkfunksjonen og ytre panel.

- Sammenfoldet næringsstoffpanel: makrorubrikkene vises fullt, med en kort uttonet forhåndsvisning av første vitamin-/mineralrad under. Utvidelse fjerner klipping og fade og viser alle grupper.

- Oksalsyre og RS1–RS5 beholdes i datamodell, registreringsfelter og målinnstillinger, men vises i periodens næringsinntak og målstatus bare når minst én ikke-hoppet-over ingrediens med positiv mengde har en positiv registrert verdi for det aktuelle stoffet. Skjulte valgfrie mål teller ikke i periodens målteller. Ingen antakelse om null eller sletting av data. Samme regel for start og matplan.
- Matvarer i perioden i uke/måned/år vises som kompakte horisontale klikkbare etiketter på én rullbar linje, med mengder og eksisterende bibliotekknapp. Dagsfanen fortsatt uten denne rubrikken.

## Økonomi på start
- Samme sirkeldiameter og strektykkelse som kaloriringen. Vis nettoinntekt grønn (negative korrigerte nettoinntekter røde) og netto utgående beløp rødt (netto innbetaling grønn). Ingen prosenter. Del ringen i samlet inngående og faktiske utgifter (uten interne spareoverføringer), relativt til summen av disse. Inngående deles i grønt og registrert positiv sparing i lysere grønt; utgående deles i rødt og låneterminer i blått. Delene skal ikke øke totalen eller dobbelttelle; avgrens til respektive nettoandel ved korreksjoner. Disponibelt overskudd beregnes fortsatt etter sparing/uttak. Behold øvrige utgifter, låneterminer, periodens registrerte sparing og disponibelt overskudd i de separate detaljradene. Ikke tell lån to ganger; ikke bruk total restgjeld eller sparesaldo som periodens utgående beløp. Vis overskudd/underskudd ved siden av, disponibelt etter registrert sparing. Skjul sparing i dashboardet helt ved netto null; vis netto uttak som positivt beløp. Behold økonomifanens registreringsmuligheter og opprinnelige budsjettberegning. Kategorier skal kunne åpnes i aktuell periode.

- Startsiden (nyere krav, erstatter tidligere énlinjekrav kun på start): utnytt plassen til høyre for kaloriringen ved å midtstille måltider/periodesammendrag og klikkbare avvik samlet, med avvik direkte under måltidene i opptil to rader og +N for resten. Ingen gjentakelse av avvik nederst; behold kompakt Næringsstatus-bolk med manglertekst før høyrestilt målteller. Matplanens visning og felles beregning beholdes.

- På dashboard i Kosthold: ikke gjenta kcal, «snitt per registrert dag» eller antall registrerte dager til høyre for sirkelen i Uke/Måned/År. Vis kaloriene i sirkelen; høyre felt brukes til avvik (og registrerte måltider i Dag). Nederste kompakte målstatus beholdes.

- Nyeste godkjente dashboard-layout for Kosthold: ingen separat næringsstatusbolk nederst. Hele næringsstatusen (uendret overskrift, målteller, avvik og «N mål ikke vurdert») plasseres sammen med måltider midtstilt vertikalt til høyre for kaloriringen. Behold klikkfunksjon og farger; ikke gjenta kalorier/dagtelling. Dette erstatter eldre krav om nederste bolk kun på startsiden.

- Treningskortet på start: ingen permanent symbolforklaring under dagene. Vis diskret midtstilt «ⓘ Symbolforklaring» nederst etter ukens økter og utvikling; åpner alle symbolforklaringer ved trykk. Behold øvrig informasjon og navigasjon.

- Dialogen «Manglende næringsdata»: felles forklaring én gang, næringsstoff som overskrift og berørte matvarer/oppskrifter som klikkbare produktnavn under. Ikke gjenta «Mangler verdi for:». Bruk eksisterende produktdetalj, avgrens til valgt periode og behold historiske snapshots; slettet/ukjent produkt vises uten klikk.

- Dashboardets dagvisning av Kosthold: overskrift «Måltider», eksisterende klikkbare måltider, og diskrete tomme streker opp til tre rader ved færre registreringer. Skillelinje mot næringsstatus beholdes også når måltidsområdet er tomt. Strekene er kun visuelle, ikke registreringer. Ingen måltidsplassholdere i Uke/Måned/År.

- Økonomikortet på start: ikke vis «Enkelte utgifter mangler»; detaljer om ufullstendige beløp beholdes i økonomifanen. Sirkeletikett «Utgående» uten kr.

- Nyeste treningskortlayout: «ⓘ Symbolforklaring» midt på samme linje som Ukens økter (venstre) og Utvikling (høyre), ingen separat linje. Åpner symbolforklaringen som før.

## Blodprøver
- Importer Fürsts CSV eller JSON lokalt med forhåndsvisning og eksplisitt lagring. Én fil er nok; ikke send prøvesvar til AI eller annen importserver. Følg eksisterende private synk etter lagring. Behold rå tekstsvar, ulikhetstegn, oppgitt enhet, referanseområde, dato og laboratorieflagg. Ikke oppfinn grenser eller tolkning. Dedupliser prøve-ID/analyse/dato, ikke overskriv konflikter. Graf kun ved minst to ulike datoer med eksakte numeriske svar i samme analyse/enhet; vis referenceområde per prøve der entydig. Manuell historikk beholdes. PDF-/bildeskanning er separat utestående.

- Blodprøver skal bruke kompakte næringsinntaksrubrikker per analyse/enhet med siste svar, referanse og status. Trykk åpner historikk og graf bare ved tilstrekkelige sammenlignbare data. Behold import og manuell redigering.

- Blodprøver: seks sammenleggbare kategorier (Blod og immunforsvar, Vitaminer og mineraler, Hormoner og stoffskifte, Organfunksjon, Blodsukker og kolesterol, Øvrige prøver). Filtre Alle, Avvik, Favoritter. Vis antall siste avvik i kategorioverskrift. Valgt kategori har sveip/piler mellom prøver, graf ved minst to sammenlignbare numeriske datoer, sammenfoldbar historikk, kompakte prøverubrikkene og klikkbar informasjon med originalnavn, forklaring der tilgjengelig og lenke til analysehåndbok. Forenkling av visningsnavn endrer aldri originalnavn, måleenhet eller serieidentitet.

- Vis alle seks blodprøvekategorier som standard også når de er tomme. Importer prøvesvar og + Registrer er kompakte knapper nederst i panelet. Målingers separate Historikk-rubrikk fjernes; behold vis/skjul historikk under valgt målings graf og klikkbar redigering av enkeltregistreringer.

- Nyeste blodprøvelayout erstatter sammenleggbare kategorirubrikkene med én rullgardin som alltid inneholder alle seks kategorier. Vis graf for én prøve i valgt kategori og sveip/piler innen samme kategori og filter. Under grafen kompakt liste med første tre prøver, uttonet forhåndsvisning av neste rad og Vis alle/Vis mindre ved flere; kun synlige rubrikker er klikkbare i sammenfoldet tilstand. Behold filter, favoritt, info, historikk og små import-/registreringsknapper nederst.
- Flytt eksisterende tannhjul for målerubrikkinnstillinger fra Helse-tittelen til målerubrikkoverskriften, slik at brukeren enkelt kan velge hvilke rubrikker som vises. Behold øvrige måleinnstillinger og + Målinger.

- Blodprøver: sju kategorier i rullgardin, inkludert egen Allergi. Fjern Alle/Avvik/Favoritter som faner; behold favorittmarkering og antall avvik ved valgt kategori. Kort faglig forklaring under valgt prøvenavn der kjent; ellers henvisning til analysehåndbok. Gjør celletall-enheter lesbare uten å endre verdier eller originalenhet i lagring. Graf: lesbare avrundede aksetall, to korte datoetiketter, prøvetall over punkter der de ikke kolliderer, klikk/tastatur på punkt åpner dato, svar, referanse og analyseinfo. Kort fargeforklaring; tekst/ulikhetssvar forblir i historikken. På PC skal målerubrikkene og prøverubrikkene være mindre enn før; mobilstil beholdes.

- Blodprøver (nyeste): forklaringer på vanlig norsk, med hva prøven brukes til fremfor å gjenta teknisk analysenavn. F.eks. Glutenantistoff (IgG), forklar utredning av cøliaki; originalnavnet beholdes i info. Fjern stor resultatlinje og egen dato-/referanselinje ved grafoverskriften; behold prøvetall ved punktene og detaljer ved trykk. Vis graf også ved ett numerisk svar; grenseverdier markeres med åpen sirkel/pil og originalt ulikhetstegn, aldri som eksakte verdier eller sammenkoblet linje. Tekstsvar kan vises langs tidslinje uten numerisk y-akse. Vis historikk som egen popup med redigerbare prøveposter, knapp til høyre under info/favoritt. Sammenfoldede prøverubrikkene fyller første rad i PC-visning basert på tilgjengelig bredde, deretter uttonet forhåndsvisning av neste rad; mobil tre per rad.

- Blodprøvegrafen skal fylle panelets tilgjengelige bredde og ha lesbar høyde på PC og mobil. Dynamisk SVG-visningsboks og akser, ingen fast maksimal høyde som sentrerer en liten graf. Fjern «Referanseområde» under grafen; referansefeltet, avvik, grafpunkter og punktinformasjon beholdes.

- Målerubrikkene for Helse (vekt, BMI osv.): Vis alle/Vis mindre med full første rad, uttonet neste rad uten klikk/fokus, fire rubrikker på mobil og breddeavhengig PC-rad. Behold tannhjul og valgt måling. Øk fade-forhåndsvisningen for blodprøver fra 26 til 46 px.

- Blodprøvenes sammenfoldede forhåndsvisning av rad to skal kun vise første navnelinje med samme fade; høyde 28 px, ikke resultat-/referanse-/statuslinjene. Helserubrikkene beholdes.

- Økonomi: lånebeløpet ved siden av økonomisirkelen skal være blått som lånesegmentet; samlet utgående beløp beholdes rødt ved utgående penger. På Økonomi-fanen, vertikal skillelinje mellom klikkbare inntekter/utgifter, horisontal skillelinje før midtstilt nettoresultat i grønt/rødt (nøytralt ved null), med fortegn uten synlig tekst Overskudd/Underskudd. Behold markering av ufullstendige beløp og alle beregninger.

- Nyeste grafregel: heltrukne streker mellom to eksakte prøvesvar; stiplet strek når minst ett av punktene angir målegrense (< eller >). Målegrense markeres fortsatt åpent med pil og originalt ulikhetstegn, ingen antakelse om eksakt verdi. Forklar stiplet linje under informasjonssymbolet.

- Helsegraf og blodprøvegraf har felles responsivt grafoppsett (symmetriske marger tilpasset aksetallenes bredde, samme høyde, etiketter, linjer og klikkbare punkter). Helsegrafens periodemålinger/ gjennomsnitt beholdes, men vises som linjegraf også for søvn og aktivitet. Historikk for målinger åpnes i popup fra høyrestilt knapp under info/innstillinger, med samme redigeringsmuligheter som før. Punktdetaljen viser faktisk periodegjennomsnitt og underliggende målinger.

- Ingen synlig «Avvik»-fargeforklaring under blodprøvegrafen; behold røde grafpunkter og kategorienes avviksteller.


- Tilskudd: lokal tekstimport via «Lim inn produktinformasjon» i registreringsdialogen. Støtt norske/engelske deklarasjoner, norske næringsstoffnavn og vanlige bruksanvisninger. Bruk eksplisitt dosegrunnlag, ikke gjett mengde ved tvetydige tall/kolonner/enheter/valuta; vis originalinformasjon ved usikkerhet. Ikke overskriv manuelt utfylte felt eller lagre automatisk. Behold nettimport og bildeimport med eksisterende bekreftelsesflyt. Ingen nett- eller AI-kall i tekstimporten.

- Nyeste næringsstatuskrav: ikke vis dialog eller matvarelister over manglende næringsdata. Vis i stedet gjenstående næringsmål i kostholdet, med registrert inntak, mål/minimum, prosent og gjenstående mengde. Delvis beregnede verdier merkes som minst registrert og mulig underskudd; helt ukjente verdier skal ikke regnes som null eller bekreftet underskudd. Dette erstatter tidligere krav om klikkbar manglertekst og matvareliste i start/matplan.

- Nyeste mållogikk: skill statusfarge og innfridd. Vitamin-/mineralmål over øvre toleranse, men uten kjent overskridelse av maksimum, er oransje og teller som innfridd (også uten angitt maksimum, uten at dette fastslår sikker øvre grense). Energi, makro og øvrige mål bruker tosidig toleranse. Gul under mål, rød utenfor minimum/maksimum, grå uavklart: ikke innfridd. Grønn: innfridd. Samme beregning i teller og periodestatus; oransje for overskytende ikke-innfridde mål i kalender. Behold individuelle grenser, lagring og delvis-data-markering.

- Næringsmålrubrikkene viser inntak og prosent uten ≥ eller gjentatt «Minst». Felles kort forklaring om delvis grunnlag, tilgjengelig merking og presis opplysning om mulig underskudd beholdes. Ingen endring i statusberegningen.

- Dashboardets dagvisning grupperer rene tilskuddsregistreringer i én Tilskudd-rad med antall og klikk til matplanens datoavgrensede tilskuddspopup. Ikke vis hvert tilskudd som separat måltid på start. Ordinære måltider og nærings-/kostnadsberegning uendret.

- Kopier dag: datoer kan markeres og avmarkeres med finger/musedrag i kopieringskalenderen; enkelttrykk og eksplisitt kopieringsbekreftelse beholdes. Originaldato kan ikke velges.
- Næringsstatusens avviksliste viser bare ikke-innfridde mål; oransje, innfridde vitaminer/mineraler vises fortsatt ved åpning av alle mål, ikke som avvik.

- Nyeste mengdevisning (erstatter tidligere krav om gjentatt ferdigvektmerking i måltidsoversikten): vis porsjonsmengde med gram uten ekstra etikett. Bruk målt ferdigvekt når angitt, ellers lagret ingrediensgrunnlag. I mengdedialog/oppskriftsdetaljer forklares forskjellen eksplisitt, og ferdigvekt må fortsatt ikke angis som målt når den ikke er det. Ingen endring av enhetsvalg eller beregning.

- Kalorisirkelen på start: inntil mål grønn fremdrift på ordinær målskala. Ved overskridelse fordeles hele omkretsen proporsjonalt mellom kalorimålet i grønt og overskytende inntak i gult. Behold registrert inntak og prosent i midten; ingen endring i ernæringsberegningen.

- Nyeste blodprøveplassering: de kompakte knappene Importer prøvesvar og + Registrer skal stå ved siden av overskriften Blodprøver, ikke nederst i panelet. Ved svært smal skjerm er bryting tillatt for å unngå klipping.

## Forenklet matplan (nyeste godkjente visuelle oppsett)
- Vis måltider i kompakte rader med navn, tidspunkt, registrert mengde (kort forhåndsvisning; full ingrediensliste ved redigering), energi og kostnad. Dag og utvidet ukedag har samme stil. Sammenfoldede ukedager viser dato, energi, kostnad og klikkbar datoavgrenset målteller på én linje, med bryting på smal skjerm. Bruk lys mintgrønn bakgrunn på Tilskudd og Drikke. Legg til måltid i samme panel, ikke gjenta fullbreddeknapper. Gjenta/kopier og Matvarer i perioden under en kompakt kontekstmeny; behold funksjoner og kalendernavigasjon. Flytt periodens kostnad til samlet Næringsstatus nederst med makroinntak/mål, utvidbare næringsstoffer og klikkbar målteller/gjenstående mål. Behold beregninger, statusfarger, manglende-verdi-markering og kalenderfarger; årsvisning beholder målteller per måned med data, ikke for tomme måneder. Dette erstatter eldre krav til separate statuskort, alltid synlige matvarer i perioden og alle ingredienser synlig i oversikten. Behold eksisterende logoer/navigasjon.

- Ukesplanen skal ha tydelig visuell avstand mellom dagene, en markert egen flate for utvidet dag med datooverskrift og måltidsområde, og en stor separat nedtrekkspil ytterst til høyre. Næringsmål plasseres adskilt fra pilen; datooverskriften kan også åpne/lukke dagen. Planmenyen merkes synlig «Planvalg ⋯», ikke bare et anonymt symbol.

- Utvidet ukedag: ingen overskrift «Måltider». Grønn «+ Legg til måltid» direkte etter dato, klikkbar «N under mål» og målteller ved energi/kostnad i dagsoverskriften. Under mål alltid før målteller. Ved smal skjerm kan overskriften brytes over flere linjer. Næringsmål er tekst uten egen rubrikk. Sammenfoldet ukedag, separat pil, tykk grønn ramme rundt utvidet dag, Tilskudd og Drikke under måltidsradene og dagsfanens plassering beholdes.

- Nyeste dag/uke-oppsett: felles dagskort, alltid åpent uten pil i Dag, utvidbart i Uke. Dato og Legg til måltid, næringsmål i toppen, ingen Måltider-overskrift. Måltidstype over klokkeslett, kostnad (kr) til venstre for kalorier (kcal) i to justerte kolonner uten overskriftsrad; tydelig fylt mynt-/flammesymbol, kr og kcal kun ved totalsummene nederst, synlig loddrett skillelinje og sterkere grønn kontrast. Tilskudd og Drikke som lyse knapper med egne delsummer. Hoppet over tas ikke med. Sammenfoldet ukedag beholder kalorier/kostnad i overskriften. Behold næringsstoffpanelet; ikke gjenta dagkostnad der. Måned og år uendret.

- Førstegangsoppsett skal ikke gjentas ved appoppdatering. Bekreftede områder og fullført/hoppet-over profil/veiledning beholdes. Utkast til områdevalg/profil lagres underveis og gjenopptas etter avbrudd; endelige profilverdier og mål lagres først etter bekreftelse. Hver hovedfane får automatisk veiledning kun første gang den vises. Pausede guider fortsetter fra siste trinn kun på brukerens uttrykkelige valg via ?/Veiledning; underfaneguider er tilgjengelige manuelt, ikke som ekstra automatiske popuper. Ikke endre eksisterende brukerdata.
