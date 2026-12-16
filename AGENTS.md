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
