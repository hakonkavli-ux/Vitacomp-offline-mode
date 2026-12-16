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
