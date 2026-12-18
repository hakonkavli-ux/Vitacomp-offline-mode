# VitaComp – status og overlevering
Oppdatert 16. desember 2026. Kodegrunnlag: commit 3db3c098e05e9b188d8a397c14f40af017ff599c. Denne journalen er ikke en påstand om at alle funksjoner er ferdig testet.

## Start her i en ny chat
1. Les AGENTS.md og denne filen fra main i det aktive GitHub-repoet.
2. Hent gjeldende kildekode for oppgaven, kontroller siste commit og les endringshistorikken ved behov.
3. Fortsett på neste oppgave nedenfor. Be bare om informasjon som faktisk mangler.
4. Oppdater denne journalen i samme commit som endringene. Ikke lagre private brukeropplysninger her.

## Aktiv app
- URL: https://v.vitacomp.workers.dev/
- Repo: https://github.com/hakonkavli-ux/Vitacomp-offline-mode (main)
- Hosting: Cloudflare Workers. GitHub er kilde for publisering.
- Firebase: Google-innlogging, Firestore, localStorage. Lokal bruk uten konto er mulig.
- PWA: manifest, ikoner og service worker. Installerbar mobilapp, mobil/PC-visning, lys/mørk.
- Aktive filer i js/ og css/. Gamle duplikater i rot og eldre mapper skal ikke brukes som kilde.
- Repo er offentlig. Personlige data skal aldri lagres i GitHub. Appens sikkerhetskopiering eksporterer brukerdata separat som JSON.

## Funksjonskrav
- Start/dashboard med Kosthold, Økonomi, Trening og Helse. Områder kan velges i innstillinger. Bunnnavigasjon skal være lesbar på mobil og ta hensyn til safe area.
- Kosthold: måltall for protein, karbohydrat, fett, energi; vitaminer/mineraler og statusfarger; BMR, aktivitetsnivå, vektmål per måned/år. Matplan, måltidsmaler, oppskrifter og tilskudd. Kalender med kopiering av måltider/planer.
- Matvarebibliotek: én søkeboks, alfabetisk liste, fortløpende filtrering, enkel registrering av mengde, ingen unødvendige skjemaer for kjente matvarer. Spesifikke butikkprodukter og egne produkter lagres i privat bibliotek. Pris per kg/dose, prishistorikk, nettbutikk og Kassalapp-kobling.
- Trening: felles søkbart øvelsesbibliotek med utførelse, muskelgrupper, illustrasjoner der tilgjengelig. Private programmer, ukeplan, sett, belastning, repetisjoner, progresjon. Ingen forhåndsutfylt personlig plan for nye brukere.
- Økonomi: inntekt brutto/netto/skatt, faste/variable utgifter, lån/renter/nedbetaling, strøm per måned, mat og tilskudd som separate poster.
- Helse: personlige målinger, historikk, blodprøver og mål. Ingen private opplysninger i delte appfiler.
- Gammel OCR er tatt ut etter gjentatte dårlige mobilresultater. Brukeren har godkjent en avgrenset Cloudflare Workers AI-test. Ikke åpne testen for allmennheten før dokumentert kvalitet og serverstyrt brukerkvote. Manuell registrering og nettbutikkimport beholdes.

## Implementert i kode
- 2 125 felles referansematvarer i js/food-reference.js (Matvaretabellen og supplerende referansevarer). Referansebiblioteket holdes utenfor brukernes synkroniserte lagring.
- js/nutrition.js: søk, mengderegistrering, måltider, maler, oppskrifter, egne produkter og prisinformasjon. Identiske navn skjules i biblioteket uten å slette private poster.
- js/training.js: 76 standardøvelser, 21 med eksisterende eller nye illustrasjoner. 6 nye visninger veksler mellom start/slutt, ikke ekte flytende GIF. 55 mangler illustrasjon. Behold de gamle GIF-ene. Full bildedekning er ikke viktigere enn appens funksjoner.
- Nye kontoer: tomme personlige mat-/treningsplaner, økonomi og helsehistorikk; felles biblioteker tilgjengelig.
- js/firebase-sync.js, js/sync-merge.js, js/backup.js: lokal lagring, privat synkronisering, treveis sammenslåing, konfliktvalg, backup, 800 KiB payload-grense. Felles referansebibliotek skal ikke inngå i eksporten.
- Tidligere OCR-modul er ikke aktiv eller lastet av appen. Kildekoden beholdes som historikk; ingen skanneknapper eller OCR-krav ved lagring.

## Verifisert og ikke verifisert
- GitHub-commits: 68bb3321 (biblioteker), 8b17b870 (stabilitet og synk-status), 3db3c098 (OCR).
- 12 simulerte kodekontroller for biblioteker, 11 for stabilitet/sammenslåing/import, 10 for OCR-parser og integrasjon bestått ved utvikling. JavaScript-syntaks kontrollert.
- Bruker har tidligere logget inn på ny Cloudflare-adresse og hentet nettdata på mobil. Toveis faktisk synkronisering etter siste endringer er ikke bekreftet.
- Cloudflare-publisering av siste kode er ikke bekreftet i denne chatten.
- Ekte kamera/OCR, fysisk iPhone og full nettleserflyt er IKKE testet. Ikke rapporter dem som bestått.
- Kassalapp og nettbutikkimport er ikke bekreftet i praktisk bruk. Prisoppdatering må testes separat. Ingen garantier om prisdekning.
- Det finnes eldre private sikkerhetskopier; ikke erstatt eller publiser dem. Eksport av brukerens JSON er separat fra sikkerhetskopi av kode.

## Neste prioriterte oppgave
1. Bekreft at siste versjon er publisert. Registrer et tilskudd manuelt under Kosthold > Bibliotek > Tilskudd. Kontroller at produktet lagres uten dato og ikke registreres som spist. Test på fysisk mobil og PC.
2. Test spesifikk matvare (f.eks. Grandiosa), per 100 g, og kontroller lagring under Matvarer.
3. Test mobil/PC-synkronisering begge veier med et nytt ufarlig testprodukt. Test en separat, ny konto som ikke får andres data. Bekreft med faktisk autentisert tilgang, ikke bare kodeanalyse.
4. Prioriter deretter matplan/navigasjon, Kassalapp/pris og resterende illustrasjoner etter brukerens ønsker.

## Endringslogg
- 2026-12-16: Bibliotek gjenopprettet fra opprinnelig referansedatabase; treningsbibliotek utvidet; nye kontoer uten personlige planer.
- 2026-12-16: Rettet gramredigering, søk i treningsprogram, tilbakeknapp i helseinnstillinger, import og synkroniseringsfeedback.
- 2026-12-16: OCR og skanneveiledning implementert. Venter på reell test.
- 2026-12-16: Opprettet fast overlevering AGENTS.md og STATUS.md for videre arbeid på tvers av chatter.

- 2026-12-16: Brukeren rapporterte at skanneikonet på mobil reagerte visuelt uten å åpne noe. Veiledningen er nå uavhengig av OCR-modulen, skanning kan laste modulen på nytt ved behov, og relevante skript har versjonsstyrte URL-er i HTML og offline-cache. Viser konkret feilstatus hvis funksjonen mangler. Årsak på fysisk mobil ikke bekreftet. Ny mobiltest gjenstår; offentlig Cloudflare-adresse kunne ikke åpnes fra verktøyene i denne økten.

- 2026-12-16: Mobiltesten bekreftet at skanneveiledningen åpnet og OCR prosesserte, men produktnavnet var uforståelig og ingen næringsverdier ble fylt ut. Rettet automatisk utfylling ved valg av mengdegrunnlag, tydelig nulltreffstatus, konservativt navneforslag, bildeorientering/oppskalering og alternativ kontrast/segmentering. Tidligere automatisk utfylte verdier fjernes ved ny tolkning uten å overskrive manuelt endrede felt. Lagring av bibliotekprodukt krever ikke inntaksdato og gir bekreftelse. Reell OCR-kvalitet på fysisk mobil er fortsatt ikke verifisert; ingen testbilder fra brukeren tilgjengelige.

- 2026-12-16: Omega-3 totalt beholdt (o3), nye separate næringsfelt EPA (epa), DHA (dha) og Andre omega-3-fettsyrer (o3other), alle i gram. META-styrte registreringsfelt, produktdetaljer, matplan og egne mål får feltene automatisk. OCR gjenkjenner norske/engelske betegnelser og konverterer mg til g. Total utledes kun når alle tre delverdier er kjent; andre utledes fra total minus EPA og DHA når disse er kjent og konsistente. Eksisterende referansevarer med bare total beholdes uten oppdiktet fordeling. Manuell registrering bruker samme utledning. Ingen nye automatiske individuelle dagsmål. 15 simulerte parser-, syntaks- og cachekontroller bestått. Fysisk mobil, nettleser og Cloudflare-publisering ikke verifisert. Neste: test reell etikett og lagring av tilskudd.

- 2026-12-16: Brukeren rapporterte at Lagre-knappen bare blinket og OCR fortsatt var svært dårlig. Fjernet OCR fra aktiv UI, HTML, cache og lagringskrav; beholdt gammel modul som inaktiv historikk. Registreringsskjema bruker eksplisitt validering med synlig feiltekst, åpner felt i lukket detaljseksjon, deaktiverer skjulte dato-/mengdefelt ved biblioteklagring, lagrer bibliotekprodukt separat i eksisterende localStorage-nøkkel og beholder skjema ved lagringsfeil. Avbryter ventende nettimport ved lagring. 17 simulerte syntaks-, referanse-, cache- og faktiske submit-handler-kontroller bestått (inkl. lagring uten dato, omega-3, ugyldig felt og lagringsfeil). Årsaken til den konkrete fysiske mobilfeilen er ikke bekreftet; nettleser, fysisk mobil og Cloudflare-publisering er ikke verifisert. Neste: reell manuell lagring og synkroniseringstest.

- 2026-12-16: Skjermbilder fra Cloudflare bekreftet siste statiske deploy og at bindings ikke var mulig på statisk Worker. Bruker bekreftet Workers Free og deploy-kommando `mkdir -p /tmp/vitacomp-public && cp -r index.html manifest.json sw.js assets css js vitacomp-icon-*.png /tmp/vitacomp-public/ && npx wrangler deploy --assets /tmp/vitacomp-public --compatibility-date 2026-12-10`. Lagt til wrangler.jsonc (samme Worker v, samme statiske mappe, AI og ASSETS bindings), worker.mjs med privat /api/label-scan, og js/ai-label-test.js i bibliotekregistrering. Testknappen vises kun når serveren bekrefter aktiv AI-binding og SCAN_TEST_CODE (Secret, minst 12 tegn, opprettes av eier i Cloudflare etter deploy). Ingen nøkkel i repo. Qwen 3.8 27B valgt som første testmodell fordi den er dokumentert multimodal; kvalitet og reell API-respons ikke verifisert. To bilder, eksplisitt samtykke til overføring ved trykk på Les etikett, kontrollert mengdegrunnlag, tomme felt fylles uten å overskrive manuelle verdier. Ingen automatisk lagring. Lokal testgrense 40 forsøk per enhet/måned, ikke serverstyrt brukerkvote. Cloudflare Free har kontofelles gratisgrense, ingen betalt fallback; behold Free. 14 simulerte syntaks-, enhets-, resultatvaliderings- og cachekontroller bestått; faktisk deploy, bindings, kamera og modellkvalitet ikke testet. Neste: kontroller Cloudflare deploy, opprett SCAN_TEST_CODE som Secret uten å dele verdien, test minst fem etiketter i appen. Ved dårlig kvalitet fjern testen igjen. Ikke endre gamle OCR-filer eller private data.

- 2026-12-16: Etter brukerens uttrykkelige ønske gjeninnført synlig skanneikon i toppbaren. Åpner valg Matvare/Tilskudd og deretter eksisterende registreringsskjema med åpen AI-seksjon. Knappen og veiledningen er synlige uavhengig av serverstatus; konkret feilmelding ved manglende aktivering. Bruker bekreftet AI-binding i Cloudflare. Privat SCAN_TEST_CODE er fortsatt nødvendig for faktisk AI-kall; ikke satt opp eller fjernet i denne endringen. Fire JS-syntakskontroller og HTML/cache-referanser bestått. Ikke fysisk testet eller bekreftet publisert.

- 2026-12-16: Bruker ønsker direkte skanning uten ekstra passord/secrets. Fjernet SCAN_TEST_CODE fra server og klient, beholdt synlig skanneknapp. Cloudflare rate-limit-binding SCAN_LIMIT konfigureres med Wrangler (5 kall/minutt per IP), lokal grense 40/måned beholdt. Endepunktet er offentlig tilgjengelig med rate limit, ikke begrenset til innloggede brukere; Origin-kontroll er ikke autentisering. Gratiskontoens felles AI-kvote er siste grense. Ingen ekstra manuell Cloudflare-konfigurasjon tilsiktet. Simulert tilgjengelighet og avvisning ved rate limit/manglende binding bestått, JS-syntaks/cache kontrollert. Faktisk deploy, rate-limit-binding og modellrespons ikke verifisert. Neste: test skanning direkte i appen.

- 2026-12-16: Bruker tok to bilder, men Les etikett reagerte ikke. Fant at forhåndssjekk kunne deaktivere knappen permanent før klikkhandler ble montert. Fjernet blokkerende forhåndssjekk; handler monteres umiddelbart, andre bilde starter avlesning automatisk, manuell knapp kan brukes for nytt forsøk, synlig status og HTTP-feil. Ingen nye secrets. Rate-limit-feil returnerer JSON. Syntaks og cache-referanser kontrollert. Faktisk årsak til mobilfeil, Cloudflare-publisering og ekte modellrespons fortsatt ikke verifisert.

- 2026-12-16: Bruker bekreftet live GET /api/label-scan available=true og at automatisk skanning starter etter to bilder. Grå deaktivert knapp opplevdes som manglende respons. Knappen viser nå Forbereder bilder / AI leser etiketten, synlig ubestemt fremdriftsindikator og medgått tid i sekunder; tilbakestilles ved ferdig resultat eller feil. Ingen endring i AI-modell, kvote eller data. Simulert start/avlesning/ferdig, syntaks og cache-referanser bestått. Ny deploy og fysisk visning ikke bekreftet; kvalitet på etikettavlesning fortsatt ukjent.

- 2026-12-16: Bruker bekreftet registrert skannet tilskudd og ønsket enkel produktvisning. Tilskuddsdetaljer viser nå navn og direkte tabell med kun registrerte næringsverdier (inkludert eksplisitte nullverdier), omega-fettsyrer i mg, per kapsel/tablett når doseantall er entydig; ellers tydelig per registrert dose. Andre etikettopplysninger vises direkte. Fjernet Legg til i matplan fra tilskuddsdetaljen, men beholdt ordinær matplanregistrering og pris-/butikkinnstillinger. Ingen endring i lagrede data eller matvaredetaljer. 9 simulerte visnings- og omregningskontroller samt syntaks/cache bestått. Faktisk publisering og mobilvisning ikke verifisert.

- 2026-12-16: Bruker godkjente enkel tilskuddsvisning og ønsker samme for skannede matvarer. Egne matvarer (også eldre skannede varer uten skannemerke) får nå direkte tabell per 100 g med kun lagrede numeriske næringsverdier, ingen tomme rader og ingen Legg til i matplan-knapp i produktdetaljen. Eksplisitte nullverdier vises. Felles referansevarer, oppskrifter, ordinær matplanregistrering, pris og butikk beholdes. Ingen dataendring. 7 simulerte visningskontroller samt syntaks/cache bestått. Publisering og fysisk visning ikke bekreftet.

- 2026-12-16: Bruker rapporterte at et skannet tilskudd ikke lenger var synlig i listen. Fant at periodefilter kunne skjule lagrede, ikke-inntatte tilskudd. Tilskuddsbibliotek viser nå alltid alle tilskudd og fjerner periodefilteret for den fanen. Ny bibliotekregistrering åpner lagret produkt direkte og ber eksisterende synkronisering om kontroll. Ingen automatisk gjenoppretting eller sletting av data. Syntaks/cache kontrollert; faktisk årsak til manglende produkt og privat lagring ikke bekreftet. Dersom fortsatt borte, undersøk lokal reservekopi/synkronisering før ny skanning.

- 2026-12-16: Bruker rapporterte fortsatt manglende produkt. Rettet konkret risiko ved eldre appinstans: katalogen var en oppstartskopi og alle kostholdslagringer kunne overskrive nyere produkter. Kataloglagring fletter nå endringer mot aktuell lokal lagring etter ID og oppstartsbasis; bekrefter lagret verdi og oppdaterer bibliotek ved åpning. Fjernet resterende periodefilter og periodeforbruk i biblioteket. Fire simulerte flettetester og syntakskontroll bestått. Ingen automatisk gjenoppretting av allerede forsvunnet produkt; faktisk årsak, privat data og deploy ikke bekreftet.

- 2026-12-16: Trinnvis bibliotekregistrering. Første skjerm: Hvordan skanne?, forside, næringsdeklarasjon, Les etikett, produktlenke, Hent produktinformasjon, Neste. Andre skjerm: kontroll av avlesning, navn, dose og eksisterende nærings-/prisfelt. Vellykket skanning eller nettimport går automatisk videre; ved feil blir første skjerm stående. Manuell Neste og Tilbake beholdes. Lagringsformat og kataloglagring uendret. Syntaks, markup og cache-referanser kontrollert; fysisk mobil og faktisk publisering ikke verifisert.

- 2026-12-16: Les etikett blir grønn ved minst ett bilde, Hent produktinformasjon ved utfylt lenke. Ved ett bilde spør klienten om å fortsette og navngir manglende bilde; avbryt beholder valgte bilder. Ingen bilder gir beskjed om minst ett bilde. Serveren godtar ett eller to bilder med eksplisitte bildetyper, og gamle tobilders klienter støttes. Ingen endring i produktlagring eller automatisk overgang ved vellykket skanning. Syntaks/cache og fem simulerte bildetypekontroller bestått; faktisk AI-avlesning med ett bilde og publisering ikke verifisert.

- 2026-12-16: Mobilrapport om kollisjon mellom Neste og Avbryt i skanning. Samlet begge i samme vertikale handlingsgruppe på trinn 1, med separate fullbreddeknapper, 12 px avstand og minst 46 px høyde. Trinn 2 skjuler hele gruppen. Ingen endring i lagring, skanning eller andre skjermer. Syntaks og cache-referanser kontrollert; fysisk mobilvisning og deploy ikke verifisert.

- 2026-12-16: Bruker opplever fortsatt for liten avstand mellom Neste og Avbryt på mobil. Erstattet flex-gap med eksplisitt 3 mm toppmarg på Avbryt, avgrenset til registreringsskjermens knappegruppe. Versjonert CSS/cache. Ingen endring i funksjonalitet eller data. Kode/referanser kontrollert; faktisk fysisk avstand på mobil og publisering ikke bekreftet.

- 2026-12-16: Neste og Avbryt i registreringsskjermen redusert fra nominelt 46 px til 32 px høyde (ca. 30 %), med redusert vertikal padding, uendret full bredde og 3 mm avstand. Kun avgrenset CSS-endring og cacheversjon. Referanser og service worker-syntaks kontrollert. Mobilvisning og publisering ikke verifisert.

- 2026-12-16: Hvordan skanne? erstattet fra nedtrekksfelt til separat modal popup med omkranset spørsmålstegn. Lukking med Lukk, Escape eller klikk på bakgrunn beholder registreringsskjemaet. Veiledningens tekst og tekststørrelse beholdt; ingen endring i skanning, data eller øvrige knapper. Syntaks, markup og cache kontrollert. Fysisk mobilvisning og deploy ikke bekreftet.

## Utestående ved overlevering – 2026-12-16
Gjeldende appkode før denne dokumentasjonsoppdateringen: f2e3a417b549a3a203a08c261abf3974a1b27a1a. Bruker har observert forsinkelse på opptil omtrent to minutter fra endring til synlig mobilversjon. Årsaken er ikke verifisert; skill mellom GitHub, Cloudflare og service worker/cache.

Neste avtalte oppgaver (ikke implementert ennå):
- Når både forside og næringsdeklarasjon er fotografert, start avlesning automatisk. Ved bare ett bilde behold manuell Les etikett med bekreftelse om manglende bilde. Behold fremdriftsindikator og automatisk overgang til produktinformasjon etter vellykket avlesning eller nettimport.
- Trinn 2: Tilbake-knapp skal ha samme visuelle størrelse som Neste og Avbryt på trinn 1 (32 px høyde, full bredde, 3 mm avstand ved tilstøtende handlingsknapper).
- Trinn 2: liten knapp Ta nytt bilde, slik at dårlig skanning kan gjøres om. Behold øvrig innskrevet produktinformasjon og eksisterende data; unngå automatisk overskriving av manuelt korrigerte verdier.
- Hvordan skanne skal ha kun ett spørsmålstegn, i sirkel etter teksten, ikke et ekstra spørsmålstegn før teksten. Behold separat popup og tekststørrelse.
- Kontroller oppdateringsflyten uten å risikere tap av pågående skjema eller lokale data; ingen automatisk tvungen reload midt i registrering.

Bruker ønsker at overleveringsfilene oppdateres løpende uten særskilt påminnelse. Ingen appkode endret i denne dokumentasjonscommitten.

- 2026-12-16: Bruker bekrefter god skanning og ønsker færrest mulig desimaler. Avlest resultat og egne produktdetaljer viser heltall der det er mulig; små gram/milligram vises i mindre enheter (mg/µg) for å unngå nullavrunding, og svært små mengder beholder nødvendige desimaler. Registreringsfelt og underliggende næringsdata/beregninger beholder presisjon. Samtidig implementert de fire tidligere avtalte skannejusteringene: automatisk start ved to bilder, Tilbake i samme størrelse, Ta nytt bilde går tilbake til fotovalget uten å slette utfylte felt, ett omkranset spørsmålstegn etter Hvordan skanne. Oppdateringsflyt fortsatt uendret for å unngå tvungen reload. Seks formateringstester, syntaks og cache-referanser kontrollert; fysisk mobilvisning og publisering ikke bekreftet.

- 2026-12-16: B-vitaminers tekniske navn lagt til som skjulte synonymer i AI-skanningens instruksjon og nettbutikkimportens næringsparser. Eksisterende korte visningsnavn og lagringsnøkler beholdt. AI kjenner også vanlige kjemiske former, men skal ikke regne om vekten av en forbindelse til vitaminmengde uten oppgitt vitamininnhold. Nettimport gjenkjenner generiske kjemiske navn og vitaminbetegnelse med parentes. 11 simulerte parserkontroller samt syntaks/cache bestått. Faktisk AI-avlesning og publisering ikke verifisert. Ingen eksisterende brukerdata endret.

- 2026-12-16: Bruker rapporterer «Nettbutikkimport er deaktivert». Kodeinspeksjon viser at VCConnection bruker lokal modus som standard og kun tillater webimport i servermodus (Innstillinger → Prisoppdatering). I tillegg håndterer aktiv worker.mjs kun /api/label-scan, mens klienten forventer POST /api/product-info; Wrangler har heller ikke denne ruten. Aktivering alene er derfor ikke tilstrekkelig for bekreftet fungerende nettimport. Neste oppgave: gjenopprett/porter eksisterende produktimportserver til Cloudflare med vertsvalidering og kvotebegrensning, skill manuelt brukerinitiert import fra automatisk prisoppdatering. Ingen innstillinger eller appkode endret i denne kontrollen; brukerens faktiske lokale modus og live endepunkt ikke verifisert.

- 2026-12-16: Manuell nettbutikkimport aktivert uavhengig av prisinnstillingen. Automatisk prisoppdatering beholder eksisterende opt-in; ordinære nettbutikkvarer sjekkes månedlig, tilbudsovervåkning beholder tidligere intervall. Cloudflare Worker håndterer nå /api/product-info med støttet verts-/produktvalidering, validering ved hver redirect, 10 kall/minutt/IP separat fra AI, 25 sekunders tidsgrense, 3,5 MB responsgrense, 4 KB forespørselsgrense og same-origin-kontroll. Ekstern HTML returneres som nedlastbar binærdata og tolkes av eksisterende klientparser, ikke som kjørbar HTML. Ingen AI eller ny betalt tjeneste. Klientens lokale 40 oppslag/dag beholdt. Ingen lagringsnøkler eller eksisterende brukerdata endret. Syntaks, sju simulerte kontroller av allerede parsede URL-egenskaper og cache-referanser bestått. Faktisk URL-parsing i Worker, Cloudflare-deploy, rate-limit-binding og nettbutikkrespons ikke verifisert; enkelte butikker kan blokkere oppslag. Neste: live GET /api/product-info og praktisk manuell import.

- 2026-12-16: Testfase med 2–3 brukere; lokal AI-grense økt fra 40 til 500 forsøk per enhet per måned etter ønske om rausere testkvote. Samme lagringsnøkkel og eksisterende teller beholdt. Servergrensen 5/minutt/IP og Cloudflare-abonnement uendret; faktisk felles AI-forbruk må måles før offentlig lansering. Tre simulerte tellerkontroller (499→500, avvisning ved 500, månedsskifte), syntaks og cache bestått. Publisering ikke verifisert. Ingen andre data endret.

- 2026-12-16: Innført rausere oppstartskvote på 1000 skanneforsøk per enhet de første 30 dagene fra første skanning med ny kvotelogikk, uavhengig av kalendermåned. Deretter beholdes tidligere godkjente testkvote på 500 forsøk per kalendermåned. Eksisterende teller migreres ved neste forsøk og teller med i oppstartskvoten for gjeldende måned; historisk første skannedato var ikke lagret. Samme lagringsnøkkel, ingen endring i produktdata, servergrense eller abonnement. Lokal kvote er ikke serverstyrt brukergrense; Cloudflares felles AI-kvote gjelder fortsatt. Seks simulerte kontroller av oppstart, månedsskifte, grense, utløp, ordinær grense og migrering samt syntaks/cache bestått. Publisering og faktisk mobilbruk ikke verifisert. Vurder lavere ordinær kvote ved offentlig lansering etter måling.

- 2026-12-16: Bruker bekreftet at nettbutikkimport henter navn, men ikke resten, for Bodystore Metyl B-50 SKU A2577-55-37. Offentlig alternativ produktside med samme SKU viser tabelloverskrift «1 kapsel» og svensk pakningsnavn «90 kapslar»; tidligere parser krevde annen doseformulering og gjenkjente ikke kapslar. Gjenkjenner nå eksplisitt dosekolonne, inkludert svenske/engelske varianter og flere kapsler/tabletter, og importerer dosetekst, pakningsantall, anbefalt bruk og deklarerte kolin/inositol/PABA som etikettopplysninger. Prisfallback for entydig 1 stk-pris, importstatus synlig på trinn 2. Versjonert kun avledet nettproduktcache for å unngå gamle ufullstendige resultater, ikke brukerdata. Tre simulerte HTML-eksempler (Bodystore-tabell rekonstruert fra offentlig lesbar side, to kapsler, mat per 100 g), syntaks/cache bestått. Original URL kunne ikke åpnes i webverktøyet; faktisk HTML fra Worker, deploy og mobiltest ikke verifisert. Produsent og butikk oppgir ulike mengder for andre virkestoffer; behold butikkens deklarasjon i import, ikke bland kilder.

- 2026-12-16: Kvantifiserte andre virkestoffer får egne redigerbare rader (navn, mengde, g/mg/µg/CFU), automatisk fra AI-skanning eller eksplisitte nettbutikk-tabeller og manuelt ved behov. AI-serveren validerer ekstrarader, ordinære vitaminer/næringsstoffer skal ikke dupliseres. Nye produkter lagrer valgfritt extras ved siden av eksisterende n/otherActives, samme basis som n (per 100 g eller 100 registrerte doser), snapshots kopierer extras, oppskrifter og dags-/periodesnitt summerer dem separat med enhetsomregning og utvalgte navnesynonymer. Eldre fritekst beholdes uten automatisk talltolkning; tidligere måltidssnapshots endres ikke. Standardmål og lagringsnøkler beholdt; kun avledet nettcache versjonert. Simulerte validerings-, summerings-, synonym-, duplikat- og importkontroller samt syntaks/cache bestått. Fysisk mobil, faktisk skanning, synkronisering av nye felter og publisering ikke verifisert.

- 2026-12-16: Google-velkomst aktiverer allerede sync automatisk. Innført synlig status ved nettutfall, to påfølgende synkfeil, tilgangsfeil, konflikt, manglende nettkopi eller kontoproblem. Automatisk ny init ved synlig app/nett tilbake, status ryddes ved bekreftet sync. Pause ved annen fane beholdt med beskjed. Ingen brukerlagringsnøkler endret. Firestore-regler og firebase.json lagt i repo med UID-kontroll og deny-by-default. Ikke publisert til Firebase: ingen admin-/testkontotilgang. Aktiv policy og kontoisolasjon ikke verifisert. Simulerte statuskontroller og syntaks/cache bestått. Cloudflare-deploy ikke verifisert.
- Utestående godkjent: enkelt mengdesystem for oppskrifter (antall stykk/porsjoner, valgfri ferdigvekt uten oppdiktede gram), matvarer (gram/stykk/pakke) og tilskudd (kapsel/dose); oppskriftsimport, treningsimport uten overskriving av eksisterende programmer, separat veiledningsmotor og fanespesifikt oppsett. Kostholdsgjennomgang før detaljert veileder. Ikke committet ennå.

- 2026-12-16: Eksisterende publiserte Firestore-regler gjennomgått i Firebase Console via brukerens skjermbilde. Bruker gjennomførte Rules Playground med syntetisk dokumentsti users/test-user/vitacomp/current, get uten auth: denied; get med annen UID another-user: denied; get med samsvarende UID test-user: allowed. Alle tre simulerte lesetester bestått ifølge bruker. Ingen regler publisert/endret, ingen private data hentet. Repoets firestore.rules er fortsatt forslag, ikke nødvendigvis aktiv policy. Dette bekrefter simulert lesetilgang for testet sti, ikke skriveoperasjoner, backupstier, reelle kontoer eller full sikkerhetsrevisjon. Neste: forenklet mengde-/enhetssystem, deretter øvrige godkjente import- og veiledningsoppgaver.

- 2026-12-16: Første mengdeforenkling: oppskrift kan ha antall stykk/porsjoner; ferdigvekt valgfri når antall er kjent. Uten målt ferdigvekt brukes ingredienssum som eksplisitt beregningsgrunnlag, ikke målt ferdigvekt. Mengdedialog med relevante enheter, kapsel/tablett basert på eksplisitt doseetikett, valgfri paknings-/enhetsvekt i matregistrering og detalj, nettimport av pakningsvekt. Nye snapshots lagrer enhetsbasis, oppskriftskopier med basis beholder næringssnapshot. Seks simulerte enhetskontroller, syntaks og cache-referanser bestått. Fysisk UI, full regresjon, alle andre visninger, sync og deploy ikke verifisert. Neste: test oppskrift og matplan, videre forenkling, oppskriftsimport, treningsimport og separat veiledningsmotor.

- 2026-12-16: Første oppskriftsimport lagt direkte i oppskriftseditor: innlimt tekst lokalt og nettlenker med Recipe JSON-LD fra seks eksplisitt tillatte oppskriftssider (MatPrat, MENY, TINE, Mat på bordet, Godt, Trines matblogg). Worker bruker eksisterende PRODUCT_LIMIT, same-origin, HTTPS/vertsvalidering ved redirects, størrelses-/tidsgrense; ingen AI eller ny tjeneste. Finner eksakte entydige biblioteksnavn, øvrige kobles manuelt; g/kg konverteres, andre enheter krever gram fra bruker, ingen gjetting. Importforslag er redigerbare og må bekreftes før ordinær oppskriftslagring; eksisterende ingredienser beholdes. Syntaks/cache og fem simulerte parserkontroller bestått. Faktisk nettrespons, mobil, sync og deploy ikke verifisert. Bilder og dokumentimport, opprettelse av manglende matvarer fra importen, bredere enhetsgjenkjenning og treningsimport gjenstår; veiledningsmotor etterpå.

- 2026-12-16: Oppskriftsimport utvidet med opptil to bilder eller én lokal tekstfil (.txt/.md/.csv). Bilder komprimeres med eksisterende etikettfunksjon og leses av eksisterende Workers AI-modell på /api/recipe-scan, deler lokal AI-kvote og SCAN_LIMIT. Ingen ny tjeneste; bildene lagres ikke av appen, men sendes til AI ved eksplisitt Les fil. Tekstfiler leses lokalt; CSV kun som tekstlinjer, ikke full tabellparser. PDF/DOCX/XLSX direkte import fortsatt ikke implementert. Alle resultater gjennom eksisterende ingrediens-/mengdekontroll, ingen gjetting av gram. Rettet tekstparserens stykk/porsjon. Syntaks, cache og to simulerte fil-/valideringstester bestått. Faktisk AI, fysisk mobil, deploy og sync ikke testet. Neste: treningsimport, direkte dokumentformater, bedre ingredienskobling og separat veiledningsmotor.

- 2026-12-16: Første treningsimport i Programmer og Øvelser: innlimt tekst og lokale TXT/MD/CSV som tekstlinjer. Kontroller øvelseskobling, sett og reps/sek før lagring; nye øvelser opprettes ved lagring, eksakt entydig navn gjenbrukes. Nye programmer legges til etter eksisterende tre plasser, dynamiske navn og ukeplan. Belastning/hvile/progresjon etter sett/reps beholdes som tekst, ikke strukturert. Importer én økt om gangen. Syntaks/cache og parserkontroller bestått. Fysisk UI, lagring, sync, full regresjon og deploy ikke verifisert. Bilder, nettlenker, PDF/DOCX/XLSX og separat veiledningsmotor gjenstår.

- 2026-12-16: Treningsimport utvidet med opptil to bilder i eksisterende import for programmer og enkeltøvelser. /api/training-scan benytter eksisterende Workers AI, delt SCAN_LIMIT og lokal kvote, komprimering og eksplisitt filvalg; bilder lagres ikke av appen. Uleselige sett/reps beholdes tomme, bruker kontrollerer før lagring; hvis AI identifiserer flere treningsdager, avvises programimport med beskjed om én økt om gangen. Tekstimport beholdt. Syntaks/cache og simulerte validerings-/tekstfiltester bestått. Faktisk AI, fysisk UI, synk og deploy ikke verifisert. Direkte nettlenker/PDF/DOCX/XLSX, strukturert belastning/hvile/progresjon og separat veiledningsmotor gjenstår.

- 2026-12-16: Første lokale Office-import i oppskrifter og trening: DOCX avsnitt og XLSX med ett ark, tekst/celleverdier trekkes ut lokalt med begrenset ZIP/XML-leser og nettleserens DecompressionStream. Enkle tabellrader med navn/mengde/enhet eller øvelse/sett/reps normaliseres; eksisterende importkontroll beholdes. Ingen AI eller nye tjenester for Office-filer. PDF, gamle DOC/XLS, flere ark, komplekse tabeller, bilder i Office-dokumenter og formelberegning støttes ikke. Syntaks/cache og simulerte tabell-/ugyldig ZIP-kontroller bestått. Faktiske komprimerte Office-filer og DOMParser/DecompressionStream på mobil, full regresjon, sync og deploy ikke verifisert. Neste: faktiske dokumenttester, PDF-støtte, veiledningsmotor.

- 2026-12-16: PDF-import lagt i samme filvalg for oppskrift og trening. Mozilla PDF.js 6.4.299 (pinnet npm-pakke, legacy build) klargjøres som valgfrie same-origin statiske filer av scripts/prepare-pdf.mjs via Wrangler build.command. Ingen ekstern runtime-CDN, ingen dokumentopplasting/AI, maks 10 MB/20 sider/100k teksttegn. Leser tekstlag, ikke skannede sider; bevarer enkle tabellkolonner etter avstand, ordinær importkontroll før lagring. PDF.js lastes ved behov, valgfrie ressurser caches ved bruk og kreves ikke for offline oppstart; byggfeil i klargjøring stopper ikke øvrig app. Syntaks, cache-referanser og simulert linje-/kolonnekontroll bestått. Faktisk npm-pakke, Wrangler custom build i Cloudflare CI (kan kreve eksplisitt build-kommando), ekte PDF, mobil, full regresjon og deploy ikke verifisert. Kontroller at /assets/pdfjs-6.4.299/pdf.mjs og worker faktisk er publisert før PDF-import kalles operativ. Neste: verifiser import og separat veiledningsmotor; nettlenker for trening gjenstår.

- 2026-12-16: Første separat veiledningsmotor js/guide.js og css/48-guide.css, korte tretrinns introduksjoner til Kosthold, Trening, Helse, Økonomi. Første åpning av valgt fane kan vise guide når ingen annen modal er åpen; eksisterende profil-/økonomioppsett beholdt. Spørsmålstegn ved fanetittel, veiledningsmeny i Innstillinger, hopp over, tilbake/neste, gjenoppta og start på nytt. Guide lagrer kun fremdrift i egen vc-beta1-nøkkel; ingen personlige mål kreves. Gjenbruker eksisterende handlinger for profil, treningsbibliotek, målinger; dokumentimport omtales som ikke ferdig testet. Simulert første åpning, neste, hopp over, manuell restart og isolasjon mellom faner samt syntaks/cache bestått. Faktisk UI, dialoginteraksjon, mobil, synk og deploy ikke verifisert. Neste: regresjonstest av import og kosthold, kontroll av Cloudflare-versjon/PDF-klargjøring, deretter mer detaljert kontekstuelt veiledningsinnhold ved behov. Nettlenker for trening gjenstår.

- 2026-12-16: Kvalitetssikring kosthold, første runde. Skjuler gramvalg når oppskriftens ferdigvekt ikke er målt, bruker historisk enhetsbasis ved måltidsvisning/redigering/kopiering (eldre snapshots uten basis beholdes i gram/doser), oppsummerer faktisk registrerte enheter per periode. Felles entydig kapsel-/tablettparser i mengdedialog og tilskuddsdetalj, ikke tolking av doseintervall. Oppskriftsdetalj har direkte Legg til i matplan og beholder linjeskift i fremgangsmåte. Validerer importutkast før sammenslåing, så feil i skjema ikke flytter ingrediensindekser. Åtte simulerte kontroller av enheter, næring, kostnad og historikk, samt syntaks/cache bestått. Ingen lagringsnøkler endret. Faktisk nettleser/mobil, sync, full regresjon og deploy ikke verifisert. Neste: sjekk faktisk publisert versjon og importer, deretter synk og veiledningsdialoger.

- 2026-12-16: Bruker bekreftet at tidligere tekstveiledning dukket opp, ønsket felles visuell grunnveiledning. Erstatter lange modaler med spotlight rundt reelle knapper, kompakt tekstboble med pil, fast separat navigasjon nederst med store Neste/Hopp over, trinnteller, tilbake og restart. Fire hovedområder og kontekstuelle underfaner i trening/kosthold; veiledning forutsetter eksisterende synlig mål og ingen annen dialog. Egen v2 fremdriftsnøkkel slik at ny veiledning kan vises uten å endre fagdata. Eksisterende profil- og økonomioppsett uendret. Syntaks, cache-referanser og statiske selektorkontroller bestått; faktisk plassering, tilgjengelighet, mobil, synk og Cloudflare-deploy ikke verifisert. Neste: mobiltest av spotlight og videre kvalitetssikring av import/synk.

- 2026-12-16: Bruker tester appen selv og ba om bredere veiledningsnavigasjon på PC. Fjernet 420 px-grense; feltet følger faktisk main-elementets bredde og venstrekant, fast ved skjermbunn med safe-area. Neste/Hopp over fyller hver sin halvdel, minst 56 px høye. Små tekstbobler beholdt. Justert scrollmargin etter feltets faktiske høyde. Syntaks og cache-referanser kontrollert; faktisk desktop/mobil og Cloudflare-deploy ikke verifisert. Kommersialisering og betalte tjenester lagt til side etter brukerens ønske; ingen nye kostnader. Originale øvelsesanimasjoner diskuteres, ikke påbegynt. Fortsett kvalitetssikring etter brukerens tester.

- 2026-12-16: Bruker ønsket spørsmålstegn umiddelbart ved siden av Kosthold-overskriften. Veiledningsmotoren grupperer nå h1 og hjelpeknappen i en kompakt inline-flex-gruppe i alle fire hovedområder, uavhengig av øvrig headerjustering. Syntaks og cache-referanser kontrollert; visuell test og Cloudflare-publisering gjenstår. Første nygenererte bicepscurl-prøve er positivt mottatt, men ikke integrert i appen. Originalitet/rettigheter og korrekt animert utførelse må kontrolleres før bibliotekproduksjon. Ingen eksisterende animasjoner endret.


## Separat kommersielt animasjonsbibliotek – avtalt
- Bruker har godkjent at treningsanimasjoner utvikles som et selvstendig produkt ved siden av VitaComp, med felles produksjonsgrunnlag. Ikke publiser salgbare filer i offentlig apprepo uten særskilt avklaring. Ingen ny butikk, konto, kostnad eller betalingsløsning etablert.
- Grunnlag: human-muscle-rig 1.0.0 av Robin Neubauer, tilpasset fra BodyParts3D, CC BY 4.0. Bevar full attribusjon, lisenslenker og endringsmerking i distribuerte produkter; ikke lov eksklusivitet eller begrens CC-rettigheter. Bruk fakta om øvelsesbevegelser som referanse, ikke kopier andres grafikk, merkevare eller filer til salgsproduktet.
- Lokale HTML-prototyper av bicepscurl og knebøy med/uten vektstang er vist til bruker. Bicepscurl vurdert som ikke spesielt god; forbedret knebøy med vektstang vurdert som mye bedre. Ikke produksjonsgodkjent. Ingen av de nye animasjonene integrert i appen. Faktisk kildefil for produksjonsverktøy, eksport og privat langtidslagring må sikres separat; chatvedlegg er ikke en varig kildekodebackup.
- Neste: forbedre knebøy og bicepscurl, teste flere øvelser (benkpress, sidehev, nedtrekk), kontrollere anatomi, grep og leddbaner visuelt. Etabler repeterbar eksport til GIF/MP4/WebP og interaktiv 3D; valider kvalitet før salg. Behold gamle appillustrasjoner inntil nye godkjennes.

- 2026-12-16: Kyllinglårfilet er utbeinet overlår (Matprat). Visningsnavn for Matvaretabellen m03.333 og m03.394 endret til Kyllinglårfilet, uten skinn, rå / ovnsstekt. Originale navn beholdt som søkealiaser, ID-er, næringsdata, egne navn og historiske snapshots uendret. Syntaks/cache og fire simulerte navne-/datakontroller bestått. Fysisk UI, offline og Cloudflare-deploy ikke verifisert.

- 2026-12-16: Bruker presiserte navneformatet Kylling, lårfilet uten skinn, rå / ovnsstekt, i samsvar med øvrige matvarer. Søkealias kyllinglårfilet beholdt/lagt til. Kun visningsnavn og søk endret; ID, næringsdata og historikk uendret. JS-syntaks og cache-referanser kontrollert; fysisk UI og deploy ikke verifisert.

- 2026-12-16: Hele hønseegg, rå/kokte/stekte, ordinære/økologiske (seks referanse-ID-er) får Stk og Gram i eksisterende mengdevalg. Standardestimat 55 g spiselig vekt per egg, også brukt som tilnærming for tilberedt egg; merket ca. i mengdevisning. Individuelt registrert stykkvekt prioriteres. Næringsdata, ID-er og eldre snapshots uendret, nye snapshots beholder enhetsbasis. Seks simulerte enhetskontroller, to avgrensningskontroller, syntaks/cache bestått. Faktisk UI/offline/deploy ikke verifisert.

- 2026-12-16: Felles mengdesystem utvidet: Gram som standard og kg for ordinære matvarer, stk/pakning og matvarespesifikke volumalternativer. Første avgrensede tabell med omtrentlige tetthetsestimater for melk, fløte, vann, olje, kanel, kakao, potetmel, havregryn, mel, sukker og salt. Ikke dokumentert full dekning eller eksternt verifisert tetthetstabell. Eggets standard 56 g spiselig vekt (64 g med skall som eksempel); tidligere snapshots uendret. Pakning og enheter i produktdetalj lar bruker angi eller korrigere ml/dl/l/ts/ss/skive/fedd/måleskje. Kun positive faktorer; nye snapshots beholder enhetsbasis, gramregning uendret. Estimater merkes ca.; ingen volumantakelse for ukjente varer. Tilskudd og oppskrifter uten målt ferdigvekt beholder særbehandling. 12 simulerte omregnings-/historikk-/avgrensningstester samt syntaks/cache bestått. Faktisk UI, offline, full regresjon og deploy ikke verifisert. Neste: verifiser tetthetsverdier mot pålitelig kilde, utvid dekning, test fysisk registrering og redigering.

- 2026-12-16: Første dokumenterte standardmål fra Mattilsynet/UiO/Helsedirektoratet, Mål, vekt og porsjonsstørrelser for matvarer (2015), s. 24, 25, 46, 53, erstatter tetthetsestimater for kakao, potetmel, siktet/sammalt hvetemel, havregryn, hvitt/brunt sukker og fint bordsalt. Direkte målt ss/ts/dl brukes separat; ml/l avledes fra dl. Kilde beholdes i enhetsbasis og ved uendret personlig verdi; egne overstyringer prioriteres. Standarder er fortsatt omtrentlige. PDF-tekst kontrollert, skjermbilder av PDF utilgjengelige i verktøyet. Ikke full gjennomgang av alle 700 matvarer. Fire simulerte kontroller og syntaks/cache bestått; faktisk UI/offline/Cloudflare ikke verifisert.

- 2026-12-16: Felles referanseoppføring Potet, kokt og avkjølt (24 t), ID vc-potet-kokt-avkjolt-24t. Basert på Matvaretabellens kokte lagringspotet uten salt (m06.096). RS3 3,3 g/100 g som eksplisitt anslag i extras, ikke målt verdi. Original fiber, karbohydrat og energi uendret; RS3 summeres separat i Andre virkestoffer, ikke lagt til disse totalene. Ved 300 g gir simulert aggregat 9,9 g RS3, 282 kcal, 6 g ordinær referansefiber. Ikke fullstendig analyse av avkjølt potets faktiske fiber/energi. Syntaks/cache, originaldata og separat aggregat kontrollert; fysisk UI/offline/deploy ikke verifisert. RS5 i avkjølt potetmos ikke kvantifisert.

- 2026-12-16: Matvaresøk i bibliotek viser også tilskudd ved søk, merket Tilskudd; ordinær tom liste og egen tilskuddsfane beholdes. Matvarevalg og manuell oppskriftsingrediens inkluderer tilskudd uten duplisering. Doser beholdes som intern enhet; gramvalg kun ved eksplisitt gram/mg per dose i doseetikett. Oppskriftens beregningsvekt bruker faktisk deklarert dosevekt eller krever oppgitt ferdigvekt dersom den mangler. Import av oppskriftsingredienser fra tekst er uendret og utelater tilskudd. Statiske referanse- og cachekontroller utført, faktisk mobil, oppskriftsberegning i nettleser og deploy ikke verifisert.

- 2026-12-16: VitaminX-produktlenke for kaliumklorid ga generisk nettimportfeil. Lenkeformatet er tillatt i klient og Worker. Direkte produktside og live Worker kunne ikke nås fra tilgjengelig webverktøy; faktisk årsak ukjent. Registrering viser nå konkret server-/nettverksfeil, negativ cache utløper etter 15 sekunder i stedet for resten av dagen. Kun avledet nettproduktcache versjonert; kvoter og brukerdata uendret. Statiske erstatnings- og cachekontroller utført; faktisk VitaminX-respons, nettleser og deploy ikke verifisert. Neste: gjenta oppslag og undersøk konkret feilmelding.

- 2026-12-16: VitaminX HTTP 403 bekreftet av bruker. Innført automatisk forsøk på Shopifys dokumenterte offentlige Ajax-produktendepunkt (.js) før ordinær HTML for VitaminX, samme tillatte vert, ingen redirects på JSON, eksisterende tids-/størrelses-/rategrenser. Produkt-ID via handle og valgt variant kontrolleres; produktbeskrivelse føres til eksisterende parser. Pris kun ved eksplisitt NOK-valuta (Ajax oppgir ikke nødvendigvis valuta); ingen antatt pris. Parser gjenkjenner eksplisitte gram/mg-dosekolonner og kalium med kilde i parentes; pris per massedose beregnes når pakningsvekt og pris er kjent. Ingen nye tjenester, kvoter eller brukerdata endret; kun avledet cache versjonert. Offentlig Shopify-dokumentasjon kontrollert; VitaminX .js og HTML ikke tilgjengelig i webverktøyet. Statiske endrings- og cachekontroller utført; faktisk JSON, næringsdeklarasjon, deploy og fysisk import ikke verifisert. Neste: prøv vanlig VitaminX-lenke etter deploy; dersom begge metoder avvises, ikke lov automatisk import.

- 2026-12-16: Eksisterende AI-skanning støtter eksplisitt skjermbilder fra nettbutikk og produktbilder. Fjernet tvungen kamera-attributt for ordinært bildevalg på mobil/PC. Samme AI-endepunkt, modell og kvoter. AI bes om eksplisitt pakningsvekt og entydig NOK-pris for én pakke; server validerer numeriske grenser, klient viser resultat før bekreftet utfylling. Pakningsvekt kan lagres også for tilskudd. Pris per kg/dose beregnes bare med passende deklarert vekt eller antall; eksisterende utfylte verdier beholdes, ingen automatisk produktlagring. Massedose normaliseres ved enkel entydig basis. Statiske endrings- og cachekontroller utført; faktisk modellresultat, mobilens filvelger, nettleser, offline og deploy ikke verifisert. Neste: test skjermbilder med navn, pris, pakningsvekt og næringsdeklarasjon for samme produkt.

- 2026-12-16: Bruker rapporterte unødvendig manglende-deklarasjon-varsel ved ett skjermbilde og avleste opplysninger bare i resultattekst. Fjernet bekreftelsesdialog for ett bilde; enkeltbilde behandles som mulig næringsdeklarasjon. Automatisk utfylling av tomme produktfelt og næringsverdier ved entydig dose/per 100 g; uklart grunnlag krever fortsatt valg før næringsverdier fylles. Manuell lagring og eksisterende felt beholdes. Kontrollert at klientreferanser/cache matcher. Ikke verifisert i fysisk UI eller med ekte AI-resultat; Cloudflare-publisering ikke bekreftet.

- 2026-12-16: Bruker presiserte at advarselen ved ett bilde var et bevisst krav. Gjenopprettet bekreftelsesdialog for manuelt ettbildeoppslag før AI-kvote/bildeoverføring; beholdt automatisk start kun ved to bilder og opprinnelig bilderolle. Automatisk utfylling og støtte for skjermbilder beholdt. Skanningskrav nedfelt eksplisitt i AGENTS.md; tidligere logg om fjerning av dialog er erstattet som gjeldende funksjonskrav av denne endringen. Statiske kontroller av startbetingelse, avbryt før kvote og cache-referanser bestått; reell AI, fysisk mobil/PC og Cloudflare-deploy ikke verifisert.

- 2026-12-16: Felles mengdevalg for pulvertilskudd tolker eksplisitt gram/mg og ts/ss med brøker og desimalkomma i doseetiketten, f.eks. 1/8 ts (0,7 g). Gram, milligram, teskje og spiseskje tilgjengelig når tilsvarende grunnlag finnes; ingen produktspesifikk antakelse. Mengde viser enhet også ved ett valg; oppskriftsingrediens kan åpne mengdedialog igjen. Intern dose, pris og næringsgrunnlag uendret; ingen private produkter endret. Statiske referanse- og cachekontroller utført. Praktisk UI, faktisk beregning i nettleser og deploy ikke verifisert. Neste: test et privat pulverprodukt med deklarert skjemål og vekt; rediger produktets doseetikett ved behov.

- 2026-12-16: Rediger tilskudd lagt til på eksisterende produktdetalj, med forhåndsutfylt navn, dosegrunnlag, pakningsvekt/antall, pris, næringsverdier, virkestoffer og etikettopplysninger. Samme produkt-ID, butikkdata og historikk; lagrer kun produktbiblioteket, ikke måltider. Eksisterende oppskriftsberegninger må oppdateres ved ny lagring av oppskriften. Ingen skanneendring. Statiske referanse- og cachekontroller utført; praktisk redigering, synk og deploy ikke verifisert. Neste: test redigering av dosegrunnlag og kontroll av lagrede verdier; deklarerte dråper/ml i mengdesystem gjenstår.

- 2026-12-16: Dosevalg beholdt etter brukerpresisering. Mengdedialog viser deklarert dosegrunnlag og dynamisk omregning til g/mg og ts eller kapsler/tabletter der deklarert. Oppskrifts- og måltidseditor viser dosegrunnlaget ved produktnavnet og omregnet mengde ved mengdefeltet; lagrede mengdeetiketter viser omregning ved dosevalg. Ingen endring av intern lagring, beregninger, skanning eller private produktdata. Statiske erstatnings- og cachekontroller utført. Nettleser, offline, synk og Cloudflare-deploy ikke verifisert. Neste: test mengdedialog og oppskrift med deklarert masse/skjemål; dråper/ml gjenstår.

- 2026-12-16: Feilrapport: oppskrifter ikke tilgjengelige fra Legg til måltid. Den direkte matvarevelgeren utelukket oppskrifter, mens måltidseditorens felles søk inkluderte dem uten kategorivalg. Lagt til direkte knapp Legg til oppskrift og kategorier Alle/Matvarer/Oppskrifter/Tilskudd i måltidseditorens ingrediensvelger. Gjenbruker eksisterende mengdedialog og snapshots; oppskriftseditor, måltidsmaler, lagring og skanning uendret. Statiske erstatnings- og cachekontroller bestått. Nettleser, offline og Cloudflare-deploy ikke verifisert.

- 2026-12-16: Bruker rapporterte fortsatt manglende oppskrifter ved Legg til måltid på kalenderdager. Gjennomgått data-add → choose → quickRegister. Generell hurtigvelger utelukket fortsatt oppskrifter; fjernet denne avgrensningen og aktivert samme kategorier som måltidseditoren. Ren tilskuddsvelger fortsatt avgrenset. Separat oppskriftsknapp og måltidsmaler beholdt. Statiske kontroller og cacheversjon oppdatert. Aktiv app kunne ikke åpnes med webverktøy; faktisk deploy, nettleser og brukerens visning ikke verifisert.

- 2026-12-16: Bruker rapporterte manglende mengde ved kyllingsaus og potetstappe i måltid. Kodegjennomgang fant at ukekortet bare viste ingrediensmengder under en betingelse som aldri kunne være sann (Dag returnerte tidligere). Viser nå ingrediensmengder også på utvidet ukedag. Oppskriftsmengde viser porsjon/stykk og eventuell målt gramvekt; mengdedialog viser andel av oppskriften. Ingen endring av lagring, næringsberegning eller tidligere mengder. Statiske erstatnings- og cachekontroller bestått; faktisk nettleser og deploy ikke verifisert. Dersom mengdefeltet fortsatt mangler i brukerens dialog, undersøk den konkrete visningen før ytterligere endringer.

- 2026-12-17: Bruker ønsker tydeligere mengde og gjeninnført næringsmåloversikt med avvik og fargede rubrikker. Matplan viser nå mål oppnådd av alle konfigurerte mål (energi separat), røde prosentavvik og antall uavklarte; popup bruker profilens vkgrid2/vkmetric med gul/rød/grønn/nøytral status. Dashboard og matplan deler eksisterende statusberegning; manglende data behandles ikke som null. Oppskriftsvisning angir eksplisitt manglende målt ferdigvekt når gram ikke kan vises. Ingen endring av næringsmål, lagring eller beregnet inntak. Statiske erstatnings-/cachekontroller utført; faktisk nettleser, offline og deploy ikke verifisert.

- 2026-12-17: RS1/RS4 lagt til metadata; RS1–5 i gram i produktdetaljer, skannerens resultattekst og virkestoffsoppsummering, også små mengder. Eksisterende enheter konverteres uten migrering. Målpopup komprimert med kvadratiske rubrikker og sortering av underskudd først. Avvik under måltider i kompakt horisontal linje med utvidbart valg etter tre avvik, også på start. Skanningsflyt og næringsmål uendret. Statiske erstatnings- og cachekontroller utført; nettleser, offline og deploy ikke verifisert.

- 2026-12-17: Næringsmålrubrikkene ytterligere komprimert (78 px minimum, 4 px mellomrom, små tekster, kvadratisk form), felles popup på start og matplan. Brukeren vurderer måned/år: foreslått fargede kalenderdatoer i måned (grønn alle mål bekreftet, gul bekreftet underskudd, rød bekreftet over maksimum, grå uavklart/uten data) og årsoversikt med månedlige fordelingslinjer og trykk til måned. Dette er et designforslag, ikke implementert; avklar/vedta før endring av periodevisning. Bevar kalenderens eksisterende funksjoner og skill planlagt/registrert inntak. Statiske referanse- og cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Implementert avtalt periodevisning: månedens eksisterende kalenderdatoer har dempet grønn, olivengul, jordrød og grå markering; Næringsmål foran fargeforklaring. Årskort beholder energi og kostnad og viser månedlig fordeling og andel oppnådde dager. Fremtidige planlagte dager uavklart; dagens ikke eksplisitt spiste måltider uavklart med mindre kjent overskridelse; historiske auto-måltider følger eksisterende kalenderkonvensjon. Tomme dager uten farge. Ingen endring i lagring eller mål. Statiske erstatnings-/cachekontroller utført; faktisk visuell test, offline og deploy ikke verifisert.

- 2026-12-17: Bruker godkjente 1/3-regel for uke/måned, ingen toleranse på dag. Implementert ukens dagsfarger, ukes-/månedsstatus, månedsfarger i årskort og periodestatus på start. Fullfargede runde legendemarkører med sterkere farger. Valgt datadekningsregel minst 2/3 av forløpte dager vurderbare, ellers uavklart; pågående/ufullstendige perioder merket foreløpige. Rød prioritet; terskel rundes opp. Seks syntetiske terskeltilfeller kontrollert med tilsvarende beregningsuttrykk, ikke nettlesertest. Cache oppdatert; faktisk UI, offline og deploy ikke verifisert.

- 2026-12-17: Bruker viste skjermbilde av selve Rediger måltid: fast porsjonstekst ved mengdefeltet, ikke kalenderkortet. Innført direkte enhetsvelger i ingredienslinjen, gram som standard for oppskrifter med målt ferdigvekt, omregningshint og tydelig manglende ferdigvekt. Enhetsvalg lagres som valgfri displayUnit i måltid; intern mengde beholdes. Tidligere snapshots og næringsgrunnlag endres ikke. Skjermbildet viste også manglende energi/pris; årsaken til det er ikke rettet her. Statiske erstatnings- og cachekontroller utført, nettleser og deploy ikke verifisert.

- 2026-12-17: Komprimert måloversikt med høyrestilt teller uten ordet oppnådd, klikkbar tekst om uavklarte mål og forklaringspopup med faktisk manglende næringsfelt per registrert matvare/oppskrift. Deler funksjon mellom start og matplan. Ingen endring i beregninger eller lagring. Statiske erstatnings- og cachekontroller utført; nettleser/offline/deploy ikke verifisert.

- 2026-12-17: Flyttet klikkbar tekst om uavklarte mål direkte under høyrestilt målteller på start og matplan. Ved null uavklarte vises ingen ekstra tekst. Avvikslinje og forklaring beholdt. Statiske erstatnings-/cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Flyttet prosentavvik inn på samme linje rett etter Næringsstatus, fjernet egen Avvik-etikett og redundant tekst ved ingen avvik. Høyrestilt teller og betinget uavklart-tekst under beholdt. Start og matplan bruker samme kompakte avvikskomponent. Ingen endring i beregning eller data. Statiske erstatnings-/cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Etter brukerens presisering flyttet klikkbar uavklart-tekst ved siden av målteller på start og matplan. Ved trang skjerm kan høyre gruppe brytes. Telleren bruker fortsatt dynamisk good/rows.length, ikke eksempeltall. Ingen endring i målberegning eller skanneflyt. Statiske erstatnings-/cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Fjernet forklaringssetningen om 1/3-regelen kun under ukefanen. Månedsforklaring og beregning beholdt. Statiske erstatnings-/cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Bruker rapporterte manglende mål under enkeltdager i uke og fortsatt gammel forklaringstekst. Kodegjennomgang bekreftet at dagskort manglet målkomponent. La inn kompakt dagsstatus under måltidene og datospesifikke popup-handlinger, uten dupliserte id-er. Ukefanen kaller nå direkte periodebadge uten forklaring; måneden beholder forklaring. Cache oppdatert. Statiske erstatningskontroller utført; nettleser/offline/deploy ikke verifisert.

- 2026-12-17: Fjernet dayGoalAttr fra ukefanens dagsoverskrift etter brukerens tilbakemelding om stygg fargestrek. Dagsstatus under måltidene, periodeberegning og måneds-/årsfarger uendret. Statiske erstatnings- og cachekontroller utført; nettleser/deploy ikke verifisert.

- 2026-12-17: Flyttet uavklart-tekst før målteller på start og matplan. Flyttet dagstatus rett under måltider før Legg til måltid, og øvrig periodestatus før Matvarer i perioden. Fjernet hele forklaringsteksten om 1/3-regelen og årsreferansen til regelen; beregning uendret. Bekreftet statisk at ukedagens header ikke lenger kaller dayGoalAttr og at dagskortet inneholder egen status. Cacheversjon oppdatert; nettleser og deploy ikke verifisert.

- 2026-12-17: Forenklet månedskort i årsoversikten til månedsnavn, kalorier og Næringsmål N/N, beregnet med felles nutritionStatus for måneden. Fjernet kostnad, fordelingslinje, prosenter, dagtelling og foreløpig-status på kortene. Periodens fargeberegning og månedsnavigasjon beholdt. Statiske erstatnings-/cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Bruker viste skjermbilder med uinnrammet dagsstatus i uke og gammel rekkefølge i Dag. Hovedkoden hadde allerede riktig dagsrekkefølge fra goalorder73, men ukedagsstatus manglet cal-card. Ga dagsstatus egen cal-card og avgrenset bakgrunn/ramme i begge temaer, med målrettet CSS. Kontrollerte statisk at dagsfanen plasserer rubrikken før Legg til måltid, og at ukedagen har separat rubrikk. Cache oppdatert; aktiv deploy og visuell nettlesertest ikke verifisert.

- 2026-12-17: Slått sammen periodebadge og fargeforklaring i uke/måned; aktuell fargeetikett får tilleggsstatus direkte etter seg. Ingen duplisert sirkel eller statusord. Beregning, årslegende og startside uendret. Statiske erstatnings- og cachekontroller utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Flyttet ukedagens næringsstatus ut av dagskortet til en separat søskenrubrikk rett etter kortet. Fjernet spesialbakgrunn og innramming for nestet kort; ordinær cal-card-stil beholdes. Statisk kontroll av plassering etter avsluttende section og cacheoppdatering utført. Nettleser og publisering ikke verifisert.

- 2026-12-17: Flyttet Legg til måltid over næringsstatus i dagsfanen. Ukefanen var allerede i riktig rekkefølge og er uendret. Cache oppdatert. Statisk kontroll av malrekkefølge utført; nettleser og publisering ikke verifisert.

- 2026-12-17: Fjernet redundant forklaringstekst om kalorier og matkostnad under månedskalenderen. Tall og næringsstatus uendret. Cache oppdatert. Statisk kontroll utført; nettleser og publisering ikke verifisert.

- 2026-12-17: Fjernet separat samlet næringsstatus-rubrikk kun i årsfanen. Månedskortenes måltall, farger, navigasjon og øvrige faner beholdt. Cache og statisk mal kontrollert; nettleser/deploy ikke verifisert.

- 2026-12-17: Slått sammen ukens samlede næringsstatus og fargeforklaring i samme cal-card med status først. Dagsrubrikker og måned/år uendret. Statisk kontroll og cacheoppdatering utført; nettleser/deploy ikke verifisert.

- 2026-12-17: Bruker viste overlappende navn/prosent i målrubrikk. Erstattet vkmetric med dedikert tile-stil, 7 px padding, 104 px min. bredde/høyde, 120 px enkeltkort, automatisk høyde ved langt innhold. Avrundet visning av store tall, prosent holdes samlet. Felles popup på start og matplan. Beregning/data uendret. Statisk kontroll og cacheoppdatering utført; faktisk nettlesertest og publisering ikke verifisert.

- 2026-12-17: Flyttet næringsstoffpanelets fade fra fiber til fett, med karbohydrat som uttonet neste rad. Felles mal for Dag/Uke/Måned/År. Skjulte Matvarer i perioden bare i dagsfanen. JS- og CSS-referanser og cache oppdatert. Statisk kontroll av META-rekkefølge og mal utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Flyttet andre virkestoffer inn som nutrient-extra-rader nederst i næringsstoffpanelet i felles matplanmal. Fjernet separat rubrikk. Eksisterende summering, RS-enheter og periodegjennomsnitt beholdt. Statisk mal- og cachekontroll utført; nettleser og deploy ikke verifisert.

- 2026-12-17: Bruker godkjente rubrikkvisning for næringsinntak. Erstattet tidligere næringsstoffliste med responsiv 4-makro forhåndsvisning, Vis alle åpner vitamin/mineral-gruppe og øvrige næringsstoffer inkl. andre virkestoffer. Ingen endring i lagring, næringsmålpopup, periodemål eller summering. Kjent sum ved manglende data beholdes med forklaring i title, ukjent verdi vises som strek. Statisk mal-/cachekontroll utført; nettleser, offline og deploy ikke verifisert.

- 2026-12-17: Justerte typografisk hierarki i næringsinntaksrubrikkene og fjernet egen ramme/bakgrunn rundt Næringsstoffer-overskriften. Makrotall fortsatt fremhevet. CSS-only, cache oppdatert; visuell test og deploy ikke verifisert.

- 2026-12-17: Lagt til 24 px uttonet forhåndsvisning av neste næringsstoffrad under makrorubrikkene i lukket panel. Åpen tilstand viser alle grupper uten fade. CSS-only, cache oppdatert. Statisk kontroll; nettleser og deploy ikke verifisert.

- 2026-12-17: Skjuler oksalsyre og hver RS-type individuelt ved fravær av positiv registrert verdi i periodens ingredienser. Samme filter i næringsinntak og felles nutritionStatus; målinnstillinger og lagrede data beholdes. Matvarer i perioden vises horisontalt med alle etiketter tilgjengelige ved rulling. Statisk kontroll av mal og cache utført; nettleser/deploy ikke verifisert.

- 2026-12-17: Bruker rapporterer dato/tid utenfor rubrikk på mobil og ønsker tre ensartede knapper i Legg til måltid. Målrettet CSS for native dato/tid og grid, tre transparente knapper med 2 px kant og samme størrelse. Ingen endring i lagring eller måltidslogikk. Referanser og cache oppdatert; fysisk iPhone, nettleser og deploy ikke verifisert.

- 2026-12-17: Fjernet næringsstatus per dag og samlet i ukevisning. Beholdt næringsinntakspanelet og øvrige perioder. Liten fargeforklaring under næringsmål i dialogen. Oppdatert cache og scriptreferanse. Ikke nettleser-/mobiltestet.

- 2026-12-17: Matvarer i perioden på mobil flyter horisontalt og brytes til nye rader uten horisontal scrolling. Desktop uendret. Cache oppdatert; mobil og deploy ikke verifisert.

- 2026-12-17: Fjernet undertittelen «snitt per registrert dag» fra Næringsstoffer. Beregninger og øvrige tekster uendret. Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Fjernet fargeforklaring fra månedskalender og årskalender. Beholdt fargemarkeringer og forklaring i næringsmål-dialog. Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Kompakt klikkbar mållinje nederst i hver ukedag med registrerte måltider, også sammenfoldet. Viser oppnådde mål, avvik og manglende data separat. Prosenttegn bundet til tallet i avviksknapp. Cache oppdatert; mobil/deploy ikke verifisert.

- 2026-12-17: Ukedagens avvik/mangler venstre, mål høyre. Felles avvikskomponent for dashboard og dag viser én hel avviksknapp uten intern horisontal klipping, øvrige via +. Prosent beholdt. Cache oppdatert; visuell test/deploy ikke verifisert.

- 2026-12-17: Fjernet generell mangler-tekst og periodestatusmerke fra dashboardets kostholdskort. Beholdt mål som ikke kan vurderes. Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Kortet ned felles næringsstatusetikett til «mål ikke vurdert». Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Ukedagens avvik i rød skrift og mangler i gul skrift. Mål uendret. Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Økte skriftstørrelsen på ukedagens mållinje fra 11 til 13 px. Cache oppdatert; deploy ikke verifisert.

- 2026-12-17: Næringsmål viser ett måltall for næringsstoffer med nedre mål (eksisterende intervaller for fett/karbohydrat beholdt); kun øvre mål merkes «Maks:» uten ≤. For enkeltmåltall beregnes prosent mot vist mål også ved overskridelse; eksisterende grenser, statusberegning og lagrede mål beholdes. Manglende inntak vises som «Mangler» og status «Mangler data». Samme popup på start og matplan. Simulerte kontroller av kalium, maksimum, intervall, manglende data, null, syntaks og cache bestått. Publisering, oppstart, offline og fysisk visning ikke bekreftet.

- 2026-12-17: Bruker godkjente økonomisirkel på dashboard i samme format som kaloriringen, med nettoinntekt grønn, utgående rødt, fordeling av øvrige utgifter, låneterminer, registrert sparing og disponibelt overskudd, ingen prosentetiketter. Lån trekkes ut av eksisterende utgiftssum før kategorisering. Registrert nettosparing trekkes fra resultatet kun i dashboardets disponible beløp; ingen ny beregning av sparesaldo eller endring i økonomimodulens budsjettsum før sparing. Sparing skjules når periodens netto er null; uttak vises separat som positivt beløp, uten å telle det som inntekt. Ved underskudd vises utgående fordeling og rødt resultat. Klikk/tastatur på kategorisegmenter og klikk på etiketter åpner relevant del av økonomifanen med valgt periode. Ingen dataendring. Simulerte beregnings-, visnings-, syntaks- og cachekontroller bestått; reell nettleser, oppstart/offline, fysisk mobil og publisering ikke bekreftet.

- 2026-12-17: Utnyttet ledig plass til høyre for kaloriringen på start. Måltider/periodesammendrag og røde klikkbare avvik midtstilles samlet i høyre felt; kompakt avviksvisning (opptil to rader, to avvik på smal flate og opptil fire på bred flate), +N åpner alle avvik. 13 px tekst, prosent holdes samlet. Nederste næringsstatusbolk beholder gul manglertekst og høyrestilt dynamisk målteller uten gjentatte avvik. Skjuler avviksområdet ved null avvik; kort kan vokse om innholdet krever det. Matplanen, økonomi, beregninger og lagring uendret. Syntaks, simulert mal og cache kontrollert; nettleser, mobil, offline/oppstart og deploy ikke verifisert.

- 2026-12-17: Bruker ønsker ingen gjentakelse av kaloritall eller dagtelling ved siden av kaloriringen. Fjernet «Snitt per registrert dag», ekstra kcal-tall og antall registrerte dager i Uke/Måned/År på dashboard. Kaloriringen beholder gjennomsnitt og mål; tilgjengelig aria-etikett beskriver gjennomsnitt uten synlig ekstra tekst. Dag viser fortsatt registrerte måltider. Avvik midtstilles til høyre og nederste målstatus beholdes. Ingen endring i beregninger, data eller Matplan. Syntaks, mal og cache kontrollert; fysisk visning, nettleser, offline og deploy ikke verifisert.

- 2026-12-17: Etter presisering og godkjent visningsforslag flyttet hele næringsstatusen (tittel, dynamisk målteller, avvik og klikkbar manglertekst med uendret ordlyd) inn i høyre kolonne ved siden av kaloriringen; måltider og status midtstilles samlet. Ingen egen bolk under sirkelen. Skillelinje vises kun ved registrerte måltider. Beholdt periodevalg, popup-handlinger, farger, beregninger og data. Syntaks, simulert mal og cache kontrollert; faktisk nettleser, mobil, offline og publisering ikke verifisert.

- 2026-12-17: Flyttet permanent symbolforklaring under treningsdagene på start til liten midtstilt «ⓘ Symbolforklaring» nederst etter ukens økter/utvikling. Trykk åpner eksisterende modalsystem med seks symbolforklaringer og Lukk. Treningsdager, utvikling, øktteller, navigasjon og lagring uendret. Simulert dialoginnhold, syntaks, plassering og cache kontrollert; nettleser, fysisk mobil, offline og deploy ikke verifisert.

- 2026-12-17: Forenklet felles dialog fra start og matplan med tittelen «Manglende næringsdata», én forklaring og næringsstoff med aktuelle matvarer/oppskrifter under. Ingen gjentatt «Mangler verdi for:». Navn åpner produktdetalj i eksisterende bibliotek; ukjent/slettet produkt vises uten klikk. Ulike produkter med samme navn dedupliseres på ID, ikke navn. Historiske måltidssnapshots, eksisterende redigeringsmuligheter og beregninger beholdes. Simulert dialog, manglende verdi/eksplisitt null, produktklikk og cache/syntaks kontrollert; faktisk nettleser, mobil og publisering ikke verifisert.

- 2026-12-17: På dashboardets Dag-visning viser måltidsområdet nå overskriften «Måltider» og diskrete tomme streker opp til tre rader når det er færre enn tre registrerte måltider. Eksisterende måltidsknapper beholdes; strekene er ikke registreringer. Skillelinjen mot næringsstatus beholdes også ved tom dag. Uke/Måned/År viser fortsatt kun næringsstatus i høyre felt. Ingen data- eller beregningsendring. Simulert tom dag, dag med måltid, uke, syntaks og cache bestått; nettleser/mobil/offline/deploy ikke verifisert.

- 2026-12-17: Fjernet «Enkelte utgifter mangler» fra økonomikortet på start etter brukerens ønske (utløstes av manglende matpris eller utgiftsbeløp); detaljert informasjon i Økonomi beholdes. Sirkeletiketten «Utgående kr» endret til «Utgående». Ingen endring i summering, farger, øvrige enheter eller data. Syntaks, mal og cache kontrollert; fysisk visning og deploy ikke verifisert.

- 2026-12-17: Flyttet «ⓘ Symbolforklaring» til samme linje som Ukens økter og Utvikling, i midten. Dialogen og ukesberegningen beholdt. Responsiv kompakt skrifttype; syntaks, mal og cache kontrollert, fysisk mobil og publisering ikke verifisert.

- 2026-12-17: Implementert lokal CSV/JSON-import fra Fürst Pasient (semikolon-CSV og gruppert JSON med analysesvar; dato, prøvenavn, resultat, enhet, referanseverdi og laboratorieflagg). Bruker velger én fil, ser nye/duplikater/konflikter/ugyldige rader og bekrefter før lagring. Stabil nøkkel per prøve-ID/analyse/dato, duplikater ved gjenimport hoppes over og konflikter overskrives ikke. Beholder tekstsvar og ulikhetstegn, og tallgraf opprettes kun ved minst to forskjellige datoer med eksakte numeriske verdier i samme analyse/enhet. Viser hvert prøvesvars numeriske referanseområde der entydig, og markerte verdier. Ingen AI-kall eller ny server; resultatene følger eksisterende private lagring/synk. Veiledning til eksport og import i dialogen; nøyaktig menybetegnelse på innlogget Fürst ikke verifisert. Manuell registrering beholdt. Filstruktur og lokal parser testet på begge vedlagte eksportformater uten å legge persondata i repo; alle rader validert, gjenimport deduplisert. Syntaks, referanseberegning og cache testet. Fysisk mobil, nettleser, lagring i faktisk bruk, synk og deploy ikke verifisert. PDF-/bildeskanning gjenstår separat.

- 2026-12-17: Erstattet analysemeny med kompakte blodprøverubrikkene i samme stil som næringsstoffer, gruppert etter analyse/enhet. Siste verdi, referanse og status; trykk viser historikk og eksisterende referansegraf hvis minst to numeriske prøvedatoer. Import og lagring uendret. Statisk kontroll av mal, klikkhandler og cache; nettleser/deploy ikke verifisert. PDF-/bildeimport fortsatt utestående.

- 2026-12-17: Blodprøver organisert i seks sammenleggbare kategorier; siste prøvesvars avvik vises per kategori. Filtre Alle, Avvik, Favoritter; favoritter lagres i eksisterende helseobjekt. Valgt kategori viser én prøve med referansegraf der data tillater det, sveip/piler for å bla, historikk som kan åpnes, kompakte prøverubrikkene og informasjonssymbol med originalnavn, enkel forklaring for vanlige prøver og lenke til Fürsts analysehåndbok for utfyllende tolkning. Ukjente analyser beholdes under Øvrige prøver. Import, rådata og eksisterende referanseberegning uendret. Syntaks og simulert kategorifiltrering, favorittvalg, graf, navigering og bevaring av prøveposter bestått. Fysisk sveip/mobil, nettleser, synk, offline og deploy ikke verifisert. PDF-/bildeimport fortsatt utestående.

- 2026-12-17: Blodprøvekategoriene vises alle seks også uten prøver under Alle; tom kategori kan åpnes. Avvik/Favoritter viser bare relevante prøver. Importer prøvesvar og + Registrer er mindre knapper nederst. Separat Historikk · måling-rubrikk er erstattet med Vis historikk under valgt målings graf; enkeltregistreringer og redigering beholdes. Syntaks, simulert tomkategori, filtre, plassering, historikkmal og cache kontrollert. Faktisk mobil/nettleser, offline og deploy ikke verifisert.

- 2026-12-17: Blodprøvelayout endret til rullgardin for seks kategorier, én graf med sveip/piler innen valgt kategori/filter, kompakt visning av første tre prøver under grafen med uttonet neste rad og Vis alle/mindre. Uttonet rad er inert og tastaturfokusert innhold er synlig. Beholdt filter, favoritter, info, historikk og import/registrering nederst. Eksisterende målerubrikkinnstillinger åpnes nå fra tannhjul ved målerubrikkene; fjernet dupliserende tannhjul ved Helse-tittel. Syntaks og simulert rullgardin, tom kategori, graf, navigasjonsindeks, fade/utvidelse, kategorifiltrering, tannhjulkobling og cache bestått. Faktisk nettleservisning, fysisk mobil, offline og deploy ikke verifisert.

- 2026-12-17: Egen allergikategori med total/spesifikk IgE og allergipaneler. Fjernet filterfanene Alle/Avvik/Favoritter (favorittmarkeringer beholdt), kort forklaring under aktivt prøvenavn, utvidet generisk analysekatalog og lenke til Fürsts analysehåndbok for ukjente analyser. Lesbar visning av celletall-enheter (mrd./L, bill./L) uten endring av tall, originalenhet eller lagring. Graf bruker runde y-akseintervaller og kun to korte datoer for å unngå overlapp, små prøveverdier over punkter der plass tillater, klikk/tastatur åpner punktdetaljer. Lang graftekst erstattet med kort fargenøkkel; ikke-eksakte svar beholdes i historikken. Mindre måle- og blodprøverubrikker ved PC-bredde. Syntaks, simulert forklaring, kategorier, grafetiketter, punktdetalj og bevaring av ulikhetssvar bestått. Fysisk mobil, nettleservisning, offline og deploy ikke verifisert. Generelle forklaringer er ikke individuell tolkning; kilde til celletall/IgE: Fürsts offentlige analysehåndbok og Store medisinske leksikon.

- 2026-12-17: Forenklet fagforklaringer til vanlig norsk, inkl. Glutenantistoff (IgG) ved utredning av cøliaki (kilde Fürsts analysehåndbok, Anti-deamidert gliadin IgG). Stor resultatlinje samt separat dato/ref-linje ved grafoverskriften fjernet. Graf for ett numerisk svar, også ulikhetssvar som åpen sirkel/pil ved målegrensen uten eksakt verdi eller linje; rene tekstserier vises langs tidslinje uten numerisk y-akse. Historikk åpnes som popup fra høyrestilt knapp under info/favoritt; via popup kan prøveposter redigeres. Sammenfoldede prøverubrikkene viser full første rad på PC avhengig av bredde, med uttonet neste rad; mobil tre. Syntaks og simulert punkt, grense, tekst, popup, adaptiv rad og cache bestått. Faktisk mobil/PC-rendering, offline og deploy ikke verifisert.

- 2026-12-17: Blodprøvegrafens faste makshøyde fjernet, dynamisk visningsboks med bredde fra helseområdet og 230–340 px høyde, større tekst og grafpunkters trykkflater. Tilpasses ved breddeendring; både tallgraf og teksttidslinje. Fjernet referanseområde-tekst under grafen, beholdt grønt felt og eventuell avviksmarkør. Syntaks og simulerte mobil-/PC-dimensjoner, ett punkt, referansefelt og fravær av tekst bestått. Lokal nettlesertest ikke gjennomført fordi Chromium-binærfil mangler; faktisk mobil/PC og deploy ikke verifisert.

- 2026-12-17: Målerubrikkene har nå Vis alle/Vis mindre, full breddeavhengig første rad og myk, inert forhåndsvisning av neste rad (42 px). Fire på mobil, adaptivt antall på PC. Tannhjul og grafvalg beholdt. Blodprøvenes fade økt fra 26 til 46 px. Syntaks og simulert mobil/PC-rad, utvidelse, inert fade, knapp og cache kontrollert; faktisk nettleservisning og deploy ikke verifisert.

- 2026-12-17: Redusert fade for blodprøvenes rad to til 28 px og beholdt gradienten; kun navnelinjen skimtes, øvrig innhold i forhåndsvisningen er skjult. Full visning og helsefade uendret. Statisk CSS/cache kontrollert; visuell kontroll og deploy ikke verifisert.

- 2026-12-17: Lånebeløpet på dashboardet har samme blåfarge som lånesegmentet; samlet utgående beløp uendret. Økonomifanens inntekts-/utgiftsoversikt har vertikal skillelinje, underliggende horisontal linje og midtstilt resultat med fortegn, grønt ved overskudd, rødt ved underskudd, nøytralt ved null. Synlig resultatetikett fjernet, tilgjengelig aria-label og stjerne for ufullstendige beløp beholdt. Syntaks og simulerte farger, fortegn, markering, skillelinjer og cache bestått; faktisk nettleser/deploy ikke verifisert.

- 2026-12-17: Blodprøvegrafen forbinder nå også målegrensepunkter med stiplet segment når ett eller begge punktene er målegrenser. Eksakte par forbindes heltrukket. Originale svar, åpne grensepunkter og referansefelt beholdt; forklaring i info-popup. Syntaks og simulert segmenttype, ett punkt, cache og råverdi kontrollert. Faktisk visning/deploy ikke verifisert.

- 2026-12-17: Blodprøve- og helsegraf bruker felles responsiv ramme med symmetrisk marg etter aksetallenes bredde, samme skala-/gridstil, høyde, punktetiketter, linjer og klikkbare punkter. Helsegrafens eksisterende periodemiddel og målinger beholdt; søvn/aktivitet bruker nå linjegraf, ikke stolper. Klikk på helsepunkt åpner periodegjennomsnitt og underliggende målinger. Målehistorikk flyttet til popup med knapp oppe til høyre under info/innstillinger, bevarer redigering. Blodprøvenes referansefelt og stiplede målegrenseforbindelser er bevart. Syntaks og simulerte symmetriske PC-/mobilakser, grafpunkter, historikkpopup, stiplet linje og cache bestått. Faktisk visuell kontroll, mobil og deploy ikke verifisert.

- 2026-12-17: Fjernet minilegenden Avvik under blodprøvegrafen. Røde punkter, kategoriteller, data og klassifikasjon beholdt. Syntaks og statisk kontroll bestått; deploy ikke verifisert.


- 2026-12-17: Ny lokal tekstimport for tilskudd (Lim inn produktinformasjon → Les tekst). Norsk/engelsk deklarasjon, norske kjente næringsstoffnavn, enkel oversettelse av bruksanvisning, dosegrunnlag, pakning, pris i NOK når eksplisitt og kjente ekstra virkestoffer. Tvetydige mengder, enheter, dosegrunnlag og valuta gjettes ikke; brukeren kontrollerer før lagring. Bevarer utfylte felt, bildeskanning og nettimport. Ny js/supplement-text.js lastes før nutrition.js og inkluderes i oppdatert PWA-cache. Syntaks og simulerte norske/engelske tabeller, flerlinjet etikett, pakkepris, IU for D, manglende/avvikende dosegrunnlag og tvetydige/rå referanseverdier bestått. Faktisk nettbutikktekst, nettleser og deploy ikke verifisert.

- 2026-12-17: Utvidet lokal tilskuddstekstimport med Innhold pr dagsdose og eksplisitte Mengde/Prosent av referanseinntak-felter. Oppdatert scriptreferanse og PWA-cache. Funksjonstest og publisering ikke bekreftet.

- 17.12: Tekstimport blokkeres ikke lenger av manglende eller avvikende dosegrunnlag. Manuell dose kan overstyre deklarasjonen; næringsverdier importeres også uten dose. Nettlesertest og publisering ikke verifisert.

- 17.12: Eget virkestoff har nå faste inntastingsfelt og en bekreftelsesknapp som legger stoffet i redigerbar liste. Ubekreftet inntasting blokkerer lagring med forklaring. Nettlesertest og publisering gjenstår.

- 17.12: Dag og utvidet uke grupperer rene tilskuddsmåltider i én Tilskudd-knapp per dato. Popup viser mengder og tidspunkt med tilgang til eksisterende måltidsredigering. Lagring og beregninger uendret. Nettlesertest og publisering ikke verifisert.

- 17.12: Tilskuddspopup har eksplisitte knapper for produktredigering og mengde/tidspunkt. Historiske næringsverdier beholdes ved produktredigering. Publisering og praktisk test ikke verifisert.

- 17.12: Fjernet ekstra redigeringsknapper i tilskuddspopup. Ny knapp Legg til tilskudd åpner bibliotek, dosevalg og returnerer til dagslisten. Publisering og nettlesertest ikke bekreftet.

- 17.12: Tilskuddslinjer i dags-popup viser også deklarert mengde per dose, med historisk dosegrunnlag prioritert. Publisering og nettlesertest ikke bekreftet.

- 17.12: Tilskuddspopup viser mengde næringsstoffer og egne virkestoffer per dose (historiske verdier prioritert), ikke doseetiketten. Publisering og nettlesertest ikke bekreftet.

- 17.12: Tilskuddsknappen under måltider er kompakt med bredde etter innhold. Publisering og visuell test ikke bekreftet.

- 17.12: Kompakte enkeltrader Tilskudd og Drikke under måltider, også når tomme. Drikke har egen popup og matvarevalg, lagres som måltidstype Drikke. Publisering og nettlesertest ikke bekreftet.

- 17.12: Saltfelt i næringsregistrering, andre virkestoffer i egen sammenleggbar rubrikk, eksplisitt skjuling av måltidsfelter ved bibliotekregistrering. Direkte registrering i matplan beholder dato/tid. Publisering og test ikke bekreftet.

- 17.12: Drikkevelger inkluderer lagrede oppskrifter, registrert under Drikke med eksisterende næringsberegning. Publisering og test ikke bekreftet.

- 17.12: Næringsmål behandler ikke-deklarerte tilskuddsverdier som null; ordinære matvarer beholder ukjent status. Publisering og test ikke bekreftet.

- 17.12: Oppskriftsnavn i måltidsredigering åpner ingrediensoversikt skalert til registrert mengde, med tilbake og endre mengde. Bruker nåværende oppskrift. Publisering og test ikke bekreftet.

- 17.12: Egen knapp Legg til oppskrift i Drikke-popup, filtrert oppskriftsliste. Publisering og test ikke bekreftet.

- 17.12: Folat (B9) før B12; delvis data skilles fra manglende data i næringsmål. Publisering og test ikke bekreftet.

- 17.12: 5 % toleranse under minimumsmål; ingen toleranse over maksimum. Målrubrikk viser gjenstående mengde eller overskridelse fremfor prosent. Publisering og test ikke bekreftet.

- 17.12: Registrert verdi innenfor målintervallet vises grønn også ved delvis data; overskridelse fortsatt rød. Oppskriftsredigering viser ingrediensens næringsinnhold i brukt mengde ved trykk. Publisering og test ikke bekreftet.

- 17.12: Rediger matvare fra bibliotek og oppskriftsingrediens-popup. Navn, pris, næringsverdier og ekstra virkestoffer; historiske måltider beholdes. Publisering og test ikke bekreftet.

- 17.12: Måltidsredigering har sammenleggbar næringsoversikt beregnet fra ingrediensmengder og historiske verdier, med minst ved delvis data. Publisering og test ikke bekreftet.

- 17.12: Fiberberegning bruker høyeste av deklarert fiber og samlet RS1–5 som konservativ standard; eksplisitt RS i tillegg kan velges i matvareredigering. Oppskrifter beregnes med samme regel ved lagring. Publisering og test ikke bekreftet.

- 17.12: Makrorubrikk bruker samme status som næringsmål; ensidig øvre makromål behandles også som mål for 95 % toleranse. Publisering og test ikke bekreftet.

- 17.12: Tilskudd og Drikke samlet i fast rad etter måltider; eksplisitt Tilskudd-type grupperes også. Publisering og test ikke bekreftet.

- 17.12: RS1–5 summeres med fiber som standard, eksplisitt avkrysset av-valg hindrer tillegg. Nye/oppdaterte oppskrifter merkes med inkludert RS. Eldre oppskrifter må lagres på nytt. Publisering og test ikke bekreftet.

- 17.12: Profil viser redigerbare maksimumsgrenser ved næringsmål og konkret valideringsfeil inne i popup. Publisering og test ikke bekreftet.

- 17.12: Fiber inkluderer eldre RS-verdier i extras (inkludert avkjølt potet), uten dobbelttelling mot n-felt. Oppskrifter summerer kjente fiber/RS-verdier ved lagring. Profil viser og fyller NNR 2023 øvre totalinntaksgrenser ved anbefalte måltall; formspesifikke UL utelatt. Publisering og test ikke bekreftet.

- 17.12: Profil har minimum, mål, maksimum og individuell toleranse (energi 5 %, RS 20 %, øvrige 10 %). Eksisterende mål beholdes, minimum valgfritt. Næringsstatus rød utenfor harde grenser, gul utenfor toleranse. Publisering, lagringskompatibilitet og nettlesertest ikke bekreftet.

- 17.12: Anbefalte måltall fyller også tilgjengelige minimums-/maksimumsgrenser og toleranse. Uetablerte grenser forblir tomme. Publisering og test ikke bekreftet.

- 17.12: Profilendringer utløser automatisk anbefalte mål og grenser; manuelt endrede/slettede felt beskyttes i profilutkastet. Eksisterende mål behandles konservativt som manuelle. Persistens og publisering ikke verifisert.

- 17.12: Næringsmålfeltene i profilen er komprimert til én gridrad per næringsstoff med felles kolonneoverskrift (Min., Mål, Maks., ± %), også på mobil. Anbefalingshint og info beholdes; ingen endringer i målverdier, lagring eller beregning. Statisk mal/cache kontrollert; nettleser, offline og publisering ikke verifisert.

- 17.12: Alle næringsmål i profilen har tydelig nedtrekksrubrikk med pil og uttonet, skrivebeskyttet forhåndsvisning av første rader. Utvidelse viser eksisterende redigerbare felt; forhåndsvisning oppdateres fra profilutkastet. Veiviserens åpne standard beholdes. Syntaks og cache kontrollert; faktisk nettleservisning, offline og publisering ikke verifisert.

- 17.12: Fjernet dialogen Manglende næringsdata med matvarelister fra start/matplan. Ny knapp N under mål åpner gjenstående næringsmål, sortert etter lavest registrert andel av målet; viser inntak, mål/minimum, prosent og mengde som gjenstår. Delvis beregnet inntak vises som minst registrert og mulig underskudd (opptil differansen); helt ukjent inntak vises kun nøytralt i alle mål, ikke som underskudd. Mål med bare toleranse teller ikke. Start inkluderer begge harde avvik i avviksliste. Syntaks, simulert komplett/delvis/ukjent inntak og cache kontrollert; visuell test, offline og publisering ikke verifisert.

- 17.12: Statusfarge og innfridd er separert. Vitamin-/mineralmål over toleransen men ikke kjent over maks er oransje og innfridd; også dersom maks ikke er angitt. Energi, makro og øvrige beholder tosidig toleranse. Rødt under minimum/over maks, gult underskudd, oransje over mål, grønt innenfor og grått ukjent. Felles innfridd-teller på start/matplan/måned; kalender regner innfridde oransje vitaminer/mineraler som oppnådd, skiller øvrig overskudd fra underskudd. Syntaks, simulerte mikro-/makrogrenser, fargeregler, dagsstatus og cache kontrollert; nettleser, offline/publisering ikke verifisert.

- 17.12: Fjernet ≥-tegnet fra prosentvisning i næringsmålrubrikker. Delvis beregnet inntak vises fortsatt med «Minst» og «opptil» ved mulig underskudd. Syntaks kontrollert; nettleservisning ikke verifisert.

- 17.12: Fjernet gjentatt «Minst» fra næringsmålrubrikkenes inntakstall. Delvis grunnlag omtales samlet og med tilgjengelighetsmerking på berørte tall; mulig underskudd og statusberegning er uendret. Syntaks og cache kontrollert; nettleservisning/publisering ikke verifisert.

- 17.12: Bruker rapporterer at 1000 g egendefinert matvare ikke endret kaloritotalen. Ny felles ingrediensenergiberegning skalerer lagret kcal etter registrert mengde, og eventuelt foreldede måltidstotaler omgås ved å summere ingrediensene direkte i stats og måltidskort uten å skrive historiske data. Måltidseditor viser kcal per ingrediens og oppdaterer ved mengdeendring; mengdevalg viser live kcal; åpnet oppskrift viser kcal per ingrediens for registrert andel og lagret måltidsenergi separat. Manglende kcal markeres, ikke estimert. Syntaks, simulert 1000 g, endret mengde, null/ukjent, utelatelse av hoppet over, eldre total uten ingredienser og uendret lagret objekt samt cache kontrollert. Brukerens private data, faktisk årsak, nettleser/offline og publisering ikke verifisert.

- 17.12: Dashboardets dagvisning grupperer alle rene tilskuddsregistreringer i én klikkbar Tilskudd-rad med antall registrerte ingredienser; bruker samme klassifisering og åpner samme datoavgrensede tilskuddspopup som matplanen. Ordinære måltider og næringsberegninger uendret. Tomme placeholders teller synlige rader. Syntaks, simulert blanding av måltider og tilskuddstyper samt cache kontrollert; faktisk nettleser/offline og publisering ikke verifisert.

- 17.12: Fjernet Innfridd fra næringsmålrubrikkens tekst; oransje viser mengden over mål, rød overskridelse mengden over maksimum. Målteller, farger og beregninger uendret. Syntaks, simulerte avviksetiketter og cache kontrollert; publisering/visuell kontroll ikke verifisert.

- 17.12: Kopier dag-kalenderen støtter dra-markering med finger/mus. Starter på en umarkert dato for å velge, markert dato for å fjerne; enkelttrykk fortsatt mulig. Opprinnelig dato forblir låst; kopiering skjer først ved trykk på eksisterende Kopier-knapp. Uke-kopiering uendret. Syntaks, simulert dra-markering/fjerning, enkelttrykk, låst original, klikkundertrykkelse og cache kontrollert. Faktisk iPhone-/nettlesertest, offline og publisering gjenstår.

- 17.12: Næringsstatusens avvikslister på start og matplan filtrerer bort alle innfridde mål, også oransje vitamin-/mineralmål. Full oversikt og målstatus beholdes; beregning uendret. Syntaks og filter kontrollert; brukerens konkrete verdi og publisering ikke verifisert.

- 17.12: Dashboardets viste næringsavvik får fortegn bak prosentandelen: + for over mål/maks., − for under mål/min. Kun ikke-innfridde avvik vises fortsatt. Tallene er andel av målet, ikke prosentvis differanse. Syntaks, simulerte overskudd/underskudd, skjulte innfridde mål og cache kontrollert; publisering og visuell kontroll ikke verifisert.

- 17.12: Flyttet pluss/minustegn foran prosentverdien i dashboardets avviksliste. Prosenten er fortsatt andel av målet. Syntaks, simulerte etiketter og cache kontrollert; publisering/visuell kontroll ikke verifisert.

- 17.12: Etter brukerens presisering viser måltidsoversikten og editoren porsjonsmengde med gram uten gjentatt ingrediensvekt-/ferdigvektetikett. Når ferdigvekt ikke er målt, er gram lagret ingrediensgrunnlag; når ferdigvekt er målt brukes denne. Mengdedialogen opplyser eksplisitt om ingrediensvekt og ukjent ferdigvekt. Ingen endring i lagring, mengdevalg eller næringsberegning. Syntaks, simulerte etiketter og cache kontrollert; visuell kontroll og publisering gjenstår.

- 17.12: Skjuler avvikstelleren i ukens dagsstatus når antall faktiske avvik er null. Ved avvik vises tallet som før; målteller og øvrig status beholdes. Syntaks, simulert null/ett/to avvik samt innfridde og uavklarte mål kontrollert. Cache oppdatert; nettleser/offline og publisering ikke verifisert.

- 17.12: Bruker ønsker butikkpriser på matvarer uten krav om løpende oppdatering. Lagt inn 60 referansematvarer med dokumenterte butikkeksempler fra Oda/MENY, NOK/kg og kilde/produkt/oppslagsdato i js/prices.js. Referansevarene får standardpris som brukes i nye måltidssnapshots; kilde vises i Pris og butikk og tidligere personaliserte varer med tom pris kan velge Bruk butikkprisen. Beholder private priser og historiske måltider, ingen nye nett-/API-kall i appen. Ikke alle 2 125 matvarer er kartlagt; råvarer og tilberedte retter uten dokumentert sammenlignbar butikkpris står fortsatt tomme. Syntaks, prisdata/ID-er, simulert referansepris og cache kontrollert; visuell test, offline og publisering ikke verifisert.

- 17.12: Bruker godkjente endring av økonomisirkelen fra fordeling av inntekt til direkte forhold mellom inngående og utgående beløp. Grønt/rødt fordeles etter summen av inn/ut, også ved negative nettobeløp; ingen endring i utgift, lån, sparing, overskudd, detaljrader eller lagring. Ringsegmenter åpner periodens økonomisammendrag. Syntaks og seks simulerte tilfeller (overskudd, underskudd, balanse, uttak, negativ inntekt og tom periode) samt cache kontrollert. Nettleser, offline og publisering ikke verifisert.

- 17.12: Økonomisirkel: blå låneterminer utgjør en del av utgående, og lysegrønn registrert sparing en del av inngående. Interne spareoverføringer er ikke utgifter i sirkelen; beløp i midten viser øvrige utgifter inkl. lån før sparing. Disponibelt overskudd og sparingsrad beholder eksisterende beregning. Negative nettobeløp håndteres uten dobbelttelling. Kalorisirkelen: grønt inntil mål; ved overskridelse proporsjonal gul overskytende del av totalinntaket. Syntaks, seks simulerte økonomitilfeller og seks kaloritilfeller samt cache kontrollert; nettleser/offline/publisering ikke verifisert.

- 17.12: Oppdatert den eksisterende sammenleggbare veiledningen «Hvordan eksportere fra Fürst Pasient?» i blodprøveimporten med brukerens trinn: Analyseoversikt i venstremeny, Tabelloversikt øverst til høyre, velg periode, Last ned JSON/CSV, velg fil i VitaComp, kontroller og importer. Importlogikk, personvern og lagring uendret. Syntaks og cache kontrollert; visuell test og publisering gjenstår.

- 17.12: Helsegrafens tidsakse viser alle perioder (8 uker, 6 måneder eller 5 år) med etiketter ved de eksisterende målepunktenes x-posisjoner. På smal visning forskyves etikettene vekselvis vertikalt og grafens bunnmargin økes ved behov. Blodprøvegrafens datoetiketter og helseberegning er uendret. Syntaks, 9 simulerte perioder/skjermbredder samt cache kontrollert; nettleser, offline og publisering ikke verifisert.

- 17.12: Flyttet Importer prøvesvar og + Registrer opp til Blodprøver-overskriften, kompakte knapper høyrestilt ved siden av tittelen med bryting ved behov. Handlingsattributter, import og registrering uendret. Syntaks, duplikatkontroll og cache kontrollert; nettleservisning/publisering ikke verifisert.

- 17.12: Bruker bekrefter vellykket Word-import i egen bruk og ønsker Word, Excel og PDF som valgmuligheter. Treningsimport viser nå formatvelger med Word anbefalt, Excel, PDF og eksisterende bilde-/tekstfilvalg. Formatspesifikk veiledning, filfilter og filvalidering før eksisterende leser; PDF krever markerbar tekst, Excel ett ark. Beholder eksplisitt kontroll/lagring, eksisterende parser og én-program-per-import-logikk; ingen ny AI-bruk. Syntaks og filformatkontroll kontrollert; faktisk dokumentimport, nettleser, offline og publisering ikke verifisert.

- 17.12: Flyttet avviksteller til rett ved siden av Prøver. Klikk åpner popup med avviksrubrikker i aktuell kategori; valg lukker popup og viser valgt graf. Cache oppdatert separat. Nettleser, offline og publisering ikke verifisert.

- 17.12: Avvikspopup viser frittstående prøverubrikkene med skygge, transparent omslutning uten overskrift eller lukkeknapp. Trykk utenfor lukker; valg viser graf. Cache oppdatert separat. Visuell test og publisering ikke verifisert.

- 17.12: Prøverubrikkene og avvikspopup viser navn og farget måleverdi med enhet, uten referanseintervall eller statustekst. Tilgjengelighetsnavn beholder status. Teller bruker «N utenfor referanseområdet». Graf og historikk uendret. Cache oppdatert separat; nettleser og publisering ikke verifisert.

- 17.12: Måleenhet vises på samme linje som verdi i prøverubrikkene. Avvikspopup har rød verdi, navn og kant. Cache oppdatert separat; visuell kontroll og publisering ikke verifisert.

- 17.12: Avvikspopupens rubrikker har kvadratisk 1:1-format og 8 px hjørneradius. Cache oppdatert separat. Visuell kontroll og publisering ikke verifisert.

- 17.12: Målinger under Helse bruker kvadratiske rubrikker (1:1) med 8 px avrundede hjørner og sentrert innhold. Eksisterende valg og status beholdt. Cache oppdatert separat. Visuell kontroll og publisering ikke verifisert.

- 17.12: Etter rapport om manglende rød kant håndheves 2 px rød border og innvendig outline direkte på avvikspopupens rubrikker. Cache oppdatert separat. Visuell kontroll og publisering ikke verifisert.

- 17.12: Avvikspopup bruker samme rubrikkmarkup og standardstil som vanlige prøver; kun rød kantfarge og popupskygge overstyres. Fjernet særskilt format, bakgrunn og dobbel outline. Cache oppdatert separat. Visuell kontroll ikke verifisert.

- 17.12: Ordinære blodprøver og popup bruker kvadratisk 1:1-format, 8 px hjørner, 2 px statusfarget kant, statusfarget navn og verdi (grønn/rød/grå). Popup beholder skygge. Cache oppdatert separat; visuell kontroll og publisering ikke verifisert.

- 17.12: Kontroll av GitHub viste ulike health.js-versjonsreferanser i index.html og sw.js. Begge synkronisert til 20261217-labcolors60 og cache bumpet. Live Cloudflare-filer kunne ikke nås fra kontrollmiljøet; publisering ikke bekreftet.

- 17.12: Etter bekreftet visning av nye blodprøverubrikkene er kvadratene begrenset til 112 px, med uendret typografi og statusfarger. Popupbredde redusert. Versjonsreferanser synkronisert til labcompact61. Visuell kontroll av denne endringen gjenstår.

- 17.12: Målerubrikkene under Helse begrenset til samme kvadratiske 112 px-format som blodprøver, med uendret tekst og status. Versjonsreferanser synkronisert til healthcompact62. Visuell kontroll og publisering ikke verifisert.

- 17.12: Blodprøverubrikkene (oversikt og popup) redusert fra 112 til 78 px maksimal sidelengde, ca. 30 %. Tekst og målerubrikkene under Helse uendret. Versjonsreferanser synkronisert til labcompact63. Visuell kontroll ikke verifisert.

- 17.12: Blodprøverubrikkene i oversikt og popup begrenset til 50 px sidelengde etter ønske. Tekst og helsemålinger uendret. Versjonsreferanser synkronisert til labcompact64. Visuell kontroll gjenstår, særlig tekstplass.

- 17.12: Blodprøverubrikkene begrenset til 40 px, med 6 px mellomrom og tett plassering i oversikt og popup. Helsemålinger uendret. Versjonsreferanser synkronisert til labcompact65. Visuell kontroll av tekstplass gjenstår.

- 17.12: Blodprøverubrikkene økt til 45 px; faste 45 px gridkolonner og 4 px gap overstyrer spredt layout. Versjonsreferanser synkronisert til labcompact66. Visuell kontroll gjenstår.

- 17.12: Blodprøveoversikt bruker tett flex-wrap med fast 45 px bredde/høyde, null margin og 4 px gap; antall synlige per rad beregnes fra kompakt bredde. Versjonsreferanser synkronisert til labcompact67. Visuell kontroll gjenstår.

- 17.12: Skjermbilde bekreftet tett plassering, men tekst fløt utenfor 45 px rubrikker. Økt til 80 px med 4 px gap, 5 px innvendig padding og kontrollert tekstbryting. Helsemålinger uendret. Versjonsreferanser synkronisert til labreadable68. Visuell kontroll gjenstår.

- 17.12: Blodprøvekort: sentrert navn med fast navnefelt, mindre skrift for lange navn, naturlige bruddpunkter, ensartet verdiplassering. Lysere statustekst på brede skjermer, mobilfarger og kanter beholdt. Popup tett samlet ved 24vh. Versjonsreferanser synkronisert til labtype69. Visuell kontroll gjenstår.

- 17.12: Helse/Målinger bruker 80 × 80 px rubrikker og 4 px gap som blodprøver. Status og funksjoner beholdt. Versjonsreferanser synkronisert til healthmatch70. Visuell kontroll gjenstår.

- 17.12: Gjenstående næringsmål viser frittstående kompakte rubrikker med inntak/mål, prosent og «Gjenstår», gul ved delvis beregning og rød ved komplett grunnlag. Delvis beregnet merkes. Popup uten omsluttende boks, høyere på skjermen. Versjonsreferanser oppdatert til goalgap71. Visuell kontroll gjenstår.

- 17.12: Næringsmålpopup bruker «Mangler» med mengde på egen linje. Synlig «Delvis beregnet» fjernet; gul statusfarge og forklarende title beholdt. Versjonsreferanser synkronisert til goalgap72. Visuell kontroll gjenstår.

- 17.12: Næringsmålpopup bruker kvadratiske 130 × 130 px rubrikker. Tekst, farger og funksjon beholdt. Versjonsreferanser synkronisert til goalgap73. Visuell kontroll gjenstår.

- 17.12: Felles næringsmålrubrikk (inkludert uke) fjerner synlig «Delvis beregnet» og bruker «Mangler» med mengde på egen linje. Beregning, statusfarger og tilgjengelighetsinformasjon beholdt. Versjon goalgap74. Visuell kontroll gjenstår.

- 17.12: Felles næringsmålrubrikk bruker 130 × 130 px kvadrater med 8 px hjørner og tett flex-wrap, i alle visninger som bruker goalTiles. Popup allerede kvadratisk. Versjon goalgap75. Visuell kontroll gjenstår.

- 17.12: Prosent fjernet fra næringsmålrubrikk og popup, ikke øvrige oversikter. Jevn linjeavstand, 4 px mellom kort, 130 × 130 beholdt. Versjon goalgap76. Visuell kontroll gjenstår.

- 17.12: Backup branch backup-before-meal-units-20261217 created before changes. Existing quantity dialog already supports food-specific household measures and package grams. Added ¼, ½, ¾, Hel shortcuts when package weight exists; existing gram conversion and storage unchanged. Version mealunits77. Browser test pending.

- 17.12: Dato tilbakestilles ved bytte av hovedfane, dashboarddatoer ved retur til Start. Periodetype beholdes. Direkte datolenker beholdes ved å nullstille fanen som forlates. Versjon datereset78. Visuell kontroll gjenstår.

- 17.12: Finance wheel replaces summary and duplicate forecast; expandable income, fixed/variable bills, food/supplements combined, loans, extra expenses and savings; existing edit forms and add actions reused. History contains old chart. Loan interest/principal estimates labeled, existing calculation and storage unchanged. No new rate history or due dates yet. Backup branch backup-before-finance-wheel-20261217. Version finwheel79; browser test pending.

- 17.12: Finance food/supplement category expands into separate product lists, aggregated historical ingredient costs for selected period, missing prices marked. Version foodcost80. Browser test pending.

- 17.12: Finance product list shows period consumption in historical product units, grams converted to kg when appropriate. No purchase quantity inferred. Version foodqty81.

- 17.12: Savings overview shows aggregate and per-account planned savings and estimated gross interest per day/week/month/year based on current balance and annual rate, no compounding; recorded transfers remain separate. Version savings82.

- 17.12: Annual finance wheel labels Årsoverskudd/Årsunderskudd; remove visible borders and shadows from income/expense buttons. Version finlabel83.

- 17.12: Force transparent borderless finance wheel side buttons to override global button styles. Version finborder84; visual verification pending.

- 17.12: Raise income and expense totals toward upper part of wheel, away from central balance baseline. Version finposition85.

- 17.12: Finance wheel side totals positioned close to upper shoulders; labels with pencil above amounts, responsive centered layout. Version finlayout86. Browser verification pending.

- 17.12: Interactive finance wheel segments open and scroll to corresponding category; surplus scrolls to balance row. Keyboard activation supported. Version finclick87; browser test pending.

- 17.12: Finance wheel and category dots follow dashboard palette: red shades for expenses, blue loans, light green savings, dark green surplus. Version fincolors88.

- 17.12: Category percentages use the exact same denominator and nonnegative amounts as wheel segments, with one decimal precision; income sources have no wheel percentage. Version finpercent89.

- 17.12: Savings plan and estimated interest show only selected day/week/month/year; total and individual account balances unchanged. Version finperiod90.

- 17.12: Annual savings section explicitly shows total registered net savings for selected calendar year, separate from current capital and planned savings. Version finyear91.

- 17.12: Wheel arc gaps scale to at most 12% of each arc (max 1 SVG unit), so small positive segments no longer disappear from fixed gap subtraction; ring width 12. Percentages and amounts unchanged. Version finarc92.

- 17.12: Finance history bars omit negative axis and halve plot height when all balances nonnegative; show numeric balance below each bar, units in caption. Version finhistory93.

- 17.12: Loan group and individual loan details explicitly show calculated total payments for selected month/year, based on existing scheduled payment calculation, not verified bank transactions. Version finloan94.

- 17.12: Slightly stronger neutral background for expanded finance category boxes (.09 to .15 opacity). Version finboxes95.

- 17.12: Finance history bar amounts above date labels. Version finlabels96.

- 17.12: History amounts inside sufficiently tall bars in white, outside short bars; date labels below. Version finbartext97. JS syntax checked; visual test pending.

- 17.12: Removed redundant surplus-before-saving row; calculations unchanged, surplus wheel click targets wheel. Version finnosurplus98.

- 17.12: Annual finance wheels use visual minimum arc lengths (finance 5 SVG units, dashboard 8); exact amounts and percentages unchanged, other periods untouched. Version finannual99. Visual verification pending.

- 17.12: Reverted artificial annual arc minimums after identifying loan start month as explanation for small annual loan share. Loan calculation unchanged. Version finreal100.

- 17.12: Read-only finance forecasts for missing variable bill months (mean of entered months), separate food/supplement days (up to 30 recent priced days), savings (monthly plan or mean of recorded months; months with transfers use recorded sums). Shared calc for dashboard and finance. No automatic transactions or balance updates; history bars exclude average forecasts. Annual registered savings stays separate. Loan start label clarified. JS syntax checked; browser, offline, data preservation and deployment tests pending. Version finforecast101.

- 17.12: Cardio days use olive/yellow-green shades in shared weekly training card, preserving completion symbols and distinguishing planned/partial/completed. Version cardiocolor102. Syntax checked; visual test pending.

- 17.12: Active recovery days use muted blue-green shades distinct from cardio and strength, in shared weekly card. Version recovery103. Syntax checked; visual test pending.


- 17.12: Årsprognose for lån i inneværende kalenderår bruker dagens terminbeløp også for måneder før første registrerte betalingsmåned dersom lånet har startet; respekterer beregnet sluttdato, saldo og fremtidig start. Estimert tillegg merkes, historikk beregnes uten tilbakeført prognose. Mat/tilskudd: bruk opptil 30 dager med kjente priser, komplette dager foretrekkes, delvis prisede dager brukes hvis ingen komplette finnes; manglende pris merkes. Kategorier viser samlet kostnadsestimat, registrert beløp, estimert tillegg og dagsgjennomsnitt; produktlisten er fortsatt registrert forbruk. Samme beregning på Start og Økonomi, ingen lagringsendring. JS-syntaks og simulerte tilfeller for lån, sluttdato, tidligere år, historikk, nullsaldo, mat/tilskudd, delvise priser og uendret testdata bestått; nettleser, offline, reelle brukerdata og publisering ikke verifisert. Versjon finannual104.

- 17.12: Datotall i treningsukens kort får full kontrast uten global dempet small-farge, med mørk tekst på de seks kondisjons-/restitusjonsfargene og arvet knappetekst ellers. Bakgrunnsfarger, symboler og data uendret. Kontrastforhold for de seks fargene kontrollert (min. 4,79:1); visuell nettlesertest og publisering gjenstår. Cache og CSS-referanser oppdatert til traindates105.

- 17.12: Beregnede renteinntekter før skatt basert på dagens sparekapital og årlig rente inngår i periodens budsjettinntekter og i samlet sparing (dag/uke forholdsmessig, måned 1/12, år hele årsrenten). Sammenfoldet Sparing inkl. renter viser sum og prosent i samsvar med hjulsegmentet; utvidet liste viser sparing uten renter, renter og samlet beløp separat. Årshjulet viser også samlet sparebeløp i midten. Renteinntekt spesifisert under Inntektskilder og i inntektsdialogen. Ekstra utgifter flyttet under sparing. Registrert sparing, saldo, historikk og brukerdata uendret; ikke automatisk rentepostering eller skatteberegning. Felles beregning på Start og Økonomi. Syntaks og simulerte periodeberegninger, nettoresultat uten dobbelttelling, sparerad/prosent, rekkefølge og uendret testdata kontrollert. Visuell kontroll, offline og publisering gjenstår. Versjon fininterest106.

- 17.12: Bruker bekreftet at lånebeløpet kom tilbake, ingen ny endring i låneberegningen. Godkjent kompakt dashboard-økonomisirkel med inntekt, faste/variable regninger, mat/tilskudd, lån, sparing inkl. renter, ekstra utgifter og disponibelt resultat. Positive tall grønne, negative røde, null/ukjent nøytrale; kategoriens dot og ringsegment har samme farge som Økonomi. Ringens eksisterende inn/ut-grunnlag beholdes, utgifter splittes i kategorier med nettojustering ved korreksjoner, sparing er andel av inngående. Klikk på rad eller segment åpner tilsvarende utvidbare kategori i valgt periode. Mobiloppsett kompaktert med smalere hjul under 350 px; beløp høyrestilt uten gjentatt valuta. Syntaks og simulerte summer, fortegn, korreksjoner, null- og kategorirader kontrollert; lokal Chromium mangler binærfil, så visuell mobiltest, nettleserklikk, offline og publisering gjenstår. Ingen endring i beregning eller lagring. Versjon dashfinance107.

- 17.12: Lang permanent forklaring under økonomihjulet erstattet av diskret midtstilt «ⓘ Om beregninger og prognoser». Trykk åpner kort forklaring i eksisterende dialog. Varsel om manglende priser/utgifter vises fortsatt bare ved ufullstendig grunnlag. Beregning og lagring uendret. Syntaks og simulert visning, betinget varsel, dialoginnhold og handlingskobling kontrollert; nettleser og publisering gjenstår. Versjon fininfo108.

- 17.12: Større resultattall i helse- og blodprøvegrafer (11/12 til 18), hovedverdi (18 til 30 px), aksetall/datoer (opptil 15), og dashboardets helsegraf (15–17 for resultater, 12–13 for akser). Tilpasset grafmarger, forskjøvne datoetiketter og etikettkollisjoner; alle målepunkter og råverdier beholdes. Dashboardgraf får høyde etter innhold. Syntaks og simulert grafmarkup ved 260, 320, 420 og 800 px samt dashboardets siste verdi kontrollert. Visuell nettleser-/mobiltest og publisering gjenstår; data og måleberegninger uendret. Versjon healthfont109.

- 17.12: Dashboardets økonomiliste skjuler automatisk tomme, ukjente og nullavrundede kategoribeløp, inkludert ekstra utgifter, lån og sparing. Beholder negative/positive beløp, disponibelt resultat (også null) samt inn/ut-tall i hjulet. Økonomifanens kategorier, ringberegning, lagring og registreringsmuligheter uendret. Syntaks og simulerte null/ukjent, positive og negative verdier samt resultat kontrollert; visuell test og publisering gjenstår. Versjon dashfinhide110.

- 17.12: «+ Målinger» og måledagsdialog får redigerbar måledato (valgt helsedato, eller dagens dato ved påminnelse). Tidligere registreringer legges på riktig dato i graf/historikk; forhåndsvisning refererer til valgt dato. Kun utfylte felt lagres; eksisterende samme-dato-måling oppdateres med bevart ID/notat, andre poster beholdes. Historiske registreringer endrer ikke dagens profilvekt/hvilepuls; dagens registrering oppdaterer fortsatt profil. Grafens valgte dato følger lagret måledato. Syntaks og simulert tidligere dato, eksisterende poster/notater, dagens profiloppdatering og avvisning av fremtidig/ugyldig dato bestått; nettleser, offline, synk og deploy gjenstår. Versjon healthdate111.

- 17.12: Dashboardets treningsoppsummering (Ukens økter, Symbolforklaring, Utvikling) økt fra 9–11 til 11–14 px, med 12 px luft over og større mellomrom mellom feltene. Samme rekkefølge og symbolknapp; tekst kan brytes på smale skjermer uten å flyte sammen. Kun dashboardstil og cacheversjon endret. Visuell mobiltest og publisering gjenstår. Versjon trainsummary112.

- 17.12: Negative tall på dashboardets økonomikort får egen, tydeligere rød tone i lys og mørk modus (#b52222 / #ff6b57), lokalt avgrenset til økonomihjulet og kategorilisten. Øvrige kategori- og statusfarger samt beregninger uendret. Kontrast kontrollert mot hvit og eksisterende mørk kortbakgrunn; visuell verifisering og publisering gjenstår. Versjon dashred113.

- 18.12: Forklaringen om fiber, omega-3/6, NNR 2023, tomme mål og formspesifikke øvre grenser er flyttet fra permanent tekst til et sammenfoldet informasjonspunkt «ⓘ Om næringsmål og anbefalinger» i profilens næringsmål. Original informasjon og kildelenke beholdt; lenke åpnes i ny fane for å bevare skjemaet. Målberegning og lagring uendret. Syntaks og eksisterende tekst/lenke kontrollert; visuell test og publisering gjenstår. Neste avtalte arbeidsområde: forenkling av Kosthold uten funksjonstap. Versjon goalinfo114.

- 18.12: Dashboard på PC (fra 900 px, ikke mobilforhåndsvisning) får høyere kort, minimum 35 % av skjermhøyden per rad innenfor 240–420 px, og mer luft/større hjul, tekst, treningsdager og helsegraf. Moderat økt maksimal bredde fra 920 til 1040 px kun på Start. Mobil og øvrige faner beholder eksisterende stil; ingen endring av beregninger, data eller navigasjon. Statisk avgrensning og referanser kontrollert, visuell nettlesertest/offline og publisering gjenstår. Neste arbeidsområde: forenkling av Kosthold uten funksjonstap. Versjon dashtall115.

- 18.12: Justerte dashboardets PC-størrelse etter brukerens ønske: maksimal bredde 1040 → 1092 px (+5 %), minste radhøyde clamp(240 px, 35 vh, 420 px) → clamp(264 px, 38,5 vh, 462 px) (+10 %). Kort kan fortsatt vokse etter innhold; mobil og øvrige faner uendret. Størrelsesforhold og CSS-avgrensning kontrollert; nettleser, offline og publisering gjenstår. Neste arbeidsområde: forenkling av Kosthold. Versjon dashsize116.

- 18.12: Ytterligere 7 % økning av dashboardets minste radhøyde på PC, fra clamp(264px,38.5vh,462px) til clamp(282.48px,41.195vh,494.34px). Bredde, mobil, øvrige faner og funksjoner uendret. Størrelsesforhold kontrollert; visuell kontroll, offline og publisering gjenstår. Neste arbeidsområde: forenkling av Kosthold. Versjon dashheight117.

- 18.12: Første etappe av godkjent forenkling av Kosthold: kompakte måltidsrader med tidspunkt, navn, registrert mengde som kort forhåndsvisning, kcal og kostnad, full eksisterende redigering ved trykk. Samme rader på dag og utvidet ukedag. Sammenfoldet uke viser dato, energi, kostnad og datoavgrenset målteller; lys mintgrønn Tilskudd/Drikke og Legg til måltid i samme panel. Gjenta, kopier og Matvarer i perioden tilgjengelig via meny ved datonavigasjonen. Næringsstatus, makro/måltall, periodens kostnad, målteller og Vis alle samlet nederst; måneds-/årskalender beholdt, tomme måneder uten målteller. Eksisterende data, beregninger, editor, import og navigasjon beholdt; guide oppdatert. JS-syntaks og simulert oppstart/visning av Dag/Uke/Måned/År, tom dag, totalsum, handlingsattributter og ingen lagringsendringer bestått; fysisk nettleser, offline og publisering gjenstår. Versjon plan118. Neste etappe: bibliotekets måltider først og personlige matvarer/søk, samt forenklet måltidsvelger og tilskuddsrutiner med eksplisitt registrering; videre mengdevalg uten gjetting.

- 18.12: Etter brukerens visuelle tilbakemelding er ukekortene skilt med større mellomrom og tydelige kanter. Utvidet dag får egen markert grønn flate, større datotittel, skillelinje og Måltider-område. Egen stor pil ytterst til høyre, næringsmål adskilt av energi/kostnad på PC og egen pilkolonne på mobil. Datooverskrift fortsatt klikkbar; målteller åpner datoavgrensede mål. Treprikkmeny merket Planvalg, med forklarende tittelfelt. Gjennomført syntakskontroll og simulert åpne/lukke, kontroll av alle fire perioder, uendret totalsum og ingen lagringsskriving; visuell mobil/PC-test, offline og publisering gjenstår. Versjon week119. Neste etappe: bibliotek, måltidsvelger og tilskuddsrutiner.

- 18.12: Utvidet ukedag har nå Måltider, synlig grønn Legg til måltid og datoavgrenset under-mål/målteller på samme linje; målgruppen kan brytes på mobil. Ingen duplisert måltidsknapp; tilskudd/drikke lysegrønne nederst, sammenfoldet dags mål og separat pil beholdt. Under mål før målteller også i samlet næringsstatus. Dagsfanens måltidsknapp beholdt på eksisterende plassering. Syntaks og simulert plassering, datoavgrensning, åpne/lukke, øvrige perioder, totalsum og ingen skriving til lagring bestått. Visuell kontroll, offline og publisering gjenstår. Versjon weekbar120. Neste etappe: bibliotek, måltidsvelger og tilskuddsrutiner.

- 18.12: Matplanens klikkbare måltellere viser «N/M næringsmål» fremfor «N/M mål» i ukedager og samlet næringsstatus. Beregninger, klikkfunksjoner, dashboard og årskortenes eksisterende Næringsmål-etikett uendret. Tekst og referanser kontrollert; visuell kontroll og publisering gjenstår. Versjon goaltext121.

- 18.12: Utvidet ukedag markeres med 3 px grønn ytterramme (lys modus #438c67, mørk #9bc8aa), sammenfoldede dager beholder 1 px ramme. Kun visuell markering av utvidelse, ikke næringsstatus. CSS kontrollert; visuell kontroll og publisering gjenstår. Versjon weekoutline122.

- 18.12: Næringsmål i ukevisningen vises som trykkbar tekst uten rubrikk, kant eller bakgrunn, både sammenfoldet og utvidet. Beholder 3 px grønn ramme rundt utvidet dag. Versjon weekgoaltext123; visuell kontroll og publisering gjenstår.

- 18.12: Utvidet ukedag uten Måltider-overskrift og ekstra handlingsrad. Legg til måltid ligger rett etter dato, under mål og målteller ved energi/kostnad i samme overskrift på PC; fleksibel bryting på smal skjerm. Datoavgrensede handlinger, sammenfoldet dag og øvrige perioder beholdes. Syntaks og simulert dagskort kontrollert; visuell kontroll, offline og publisering gjenstår. Versjon weekheader124.

- 18.12: Felles dagskort for Dag og utvidet Uke, med måltidstype over klokkeslett, separate tallkolonner kostnad/kalorier (enheter kun i overskrift, symboler), tilskudd/drikke med delsummer og dagsum nederst. Sammenfoldet ukedag beholder tall i overskriften, Dag uten pil; næringspanel beholdt, dagkostnad ikke gjentatt der. Ingen endring i beregninger eller lagring. Syntaks og simulert dag/uke, tom dag, hoppet over og delsummer/totalsum kontrollert; visuell kontroll, offline og publisering gjenstår. Versjon daycolumns125.

- 18.12: Fjernet ekstra kolonneoverskrift i Dag/utvidet Uke. Kostnad og kalorier fortsatt separat, tall justert med kr/kcal og fylt mynt/flamme kun på totalsum, tydelig grønn skillelinje mellom kolonnene og kontrast tilpasset lys/mørk modus. Beholdt beregninger og handlinger. Syntaks og simulert visning av bare tall i måltidsrader og enheter/symboler i totalsum kontrollert; visuell kontroll og publisering gjenstår. Versjon daytotals126.

- 18.12: Komprimert dag/utvidet uke med mindre Tilskudd/Drikke-knapper (mintgrønn flate gjenopprettet), tettere måltidsrader, smalere tallkolonner på større skjerm, mindre avstand under totalsum. Mobil beholder plass til enheter og større trykkflate. Kun CSS, uendrede beregninger/handlinger. CSS kontrollert; visuell kontroll og publisering gjenstår. Versjon daycompact127.

- 18.12: Planvalg-knappen får innholdstilpasset bredde med egen gridkolonne; dato kan brytes på smal skjerm. Ingen endring i menyhandlinger. CSS kontrollert; visuell kontroll/publisering gjenstår. Versjon planmenufit128.

- 18.12: Lys modus: 2 px grønn ramme rundt sammenfoldede ukedager og Næringsstatus, 3 px rundt utvidet/fast dag. Mørke rammer uendret. Under mål får fetere skrift og forbedret gul kontrast i begge temaer (dag/uke og samlet næringsstatus). Kun CSS, beregninger og handlinger uendret. Visuell kontroll/publisering gjenstår. Versjon lightplan129.

- 18.12: Tallkolonnene og dagsummen flyttet litt nærmere høyre ramme, redusert høyremarg og reservering for enhet på PC. Samme kolonnejustering for måltider, tilskudd, drikke og totalsum. Mobil beholder plass til enheter og pil. Kun CSS; visuell kontroll/publisering gjenstår. Versjon dayright130.

- 18.12: Tilskudd og Drikke-knappene i dag/uke slanket vertikalt (22 px på PC, 26 px mobil og mindre polstring). Skriftstørrelse, bredde, farge og funksjon uendret. Kun CSS; visuell kontroll/publisering gjenstår. Versjon thinbuttons131.

- 18.12: Økonomifanens hjul får større inntekts-/utgiftsoverskrifter og blyanter, beløp og disponibelt/overskudd/underskudd i midten. Litt større hjul og mer plass til tall, responsiv skrift og bryting av lange beløp. Dashboard og beregninger uendret. CSS kontrollert; visuell kontroll/publisering gjenstår. Versjon financefont132.

- 18.12: Økonomihjulets inntekts-/utgiftsoverskrifter, blyanter og beløp samt disponibelt/over-/underskudd økt ytterligere 20 % på PC og 10 % på mobil fra financefont132. Hjulets diameter uendret, litt mer høyde til overskriftene. Kun CSS; visuell kontroll og publisering gjenstår. Versjon financefont133.

- 18.12: Rapport om gjentatt førstegangsoppsett; årsak på enheten ikke bekreftet. Appoppdateringer bytter cache, ikke brukerlagring. Valg av områder lagres som utkast frem til Fortsett, profilutkast lagres per inntasting/trinn og gjenopptas etter avbrudd; endelig profil lagres først ved eksplisitt lagring. Senere hindrer automatisk oppstart, men utkast beholdes for manuell redigering. Fullførte/hoppede guider beholdes; pausede guider kan fortsette ved gjenåpning, uten gjentatte automatiske popuper i samme sideøkt. Eksisterende lagringsnøkler beholdt; nye utkast under eksisterende backup/synk-prefiks. Syntaks og simulert gjenopptak av profil, fullføring, Senere, veiledningsstatus, områdeutkast og valgbekreftelse bestått. Faktisk nettleser- og Firebase-test, offline og publisering gjenstår. Versjon onboarding134.

- 18.12: Økonomifanens PC-visning samlet: inntekt/utgift nærmere hjulet, mindre luft over hjulet og ned til nedtrekkslisten. Beholdt hovedrubrikkens bredde, hjuldiameter, tallstørrelser, listebredde og radhøyder. Mobil uendret. Kun CSS; visuell kontroll og publisering gjenstår. Versjon fincompact135.

- 18.12: Rapport om gjentatt veileder ved retur til Kosthold. Automatisk veiledning starter nå kun én gang per hovedfane, status lagres før visning. Påbegynt/pauset veileder starter ikke automatisk igjen, heller ikke etter omlasting; ? fortsetter pausede hovedguider, underfaneguider åpnes manuelt. Ved lagringsfeil vises ikke automatisk veileder. Eksisterende statusnøkkel beholdt. Syntaks og simulert førstegangsvisning, pause/omlasting, ferdig/hoppet over og kontroll av underfaner bestått; visuell kontroll/publisering gjenstår. Versjon guideonce136.

- 18.12: Meldingen om manglende priser/utgifter i økonomi beholdt, midtstilt direkte under informasjonspunktet med mindre avstand. Vilkår og beregninger uendret. Kun CSS, visuell kontroll/publisering gjenstår. Versjon finnote137.

- 18.12: Økonomi PC: underpunktene i hovedrubrikken får samme responsivt beregnede skriftstørrelse som Inntekter/Utgifter, inkludert beløp og prosent; litt større fargepunkter og radhøyde. Hovedrubrikken full bredde, hjulet fortsatt kompakt, mobil og utvidede detaljrader uendret. CSS kontrollert; visuell kontroll/publisering gjenstår. Versjon finrows138.
