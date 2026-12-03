# Calling home from abroad: official phone numbers

The phone numbers that banks, tax offices, pension and benefits agencies, immigration services, consulates, airlines and other organisations publish **for people calling from outside their country**, because their usual domestic hotline (a short code, a toll-free 0800 or 1-800 number) usually does not connect from abroad.

**1,079 lines from 91 countries.** Every line was read on the organisation's own website, and each record keeps that source and the date it was read.

- `calling-home-from-abroad.csv` and `calling-home-from-abroad.json`: the same 1,079 records.
- Fields: `country`, `iso2`, `organisation`, `line` (what the line is for), `kind`, `number` (as the organisation writes it), `e164`, `hours` (as published), `timeZone` (of those hours), `note` (what a caller abroad needs to know), `source` (the organisation's page), `readOn`, `page` (the country's directory page), `organisationPage` (the organisation's own page, with the hours in the reader's own time), `testCallConnectedOn` (the day a test call to the number was answered, empty when not tested) and `reachableFromPhoneAbroad` (`no` for a US or Canadian ordinary toll-free number, which a phone outside North America usually cannot reach).
- Archived with a DOI on Zenodo: [10.5281/zenodo.24369439](https://doi.org/10.5281/zenodo.24369439). The live directory, kept current, is at [https://internationalcall.co/call/from-abroad](https://internationalcall.co/call/from-abroad); the same records as a file: [JSON](https://internationalcall.co/call/from-abroad/data) or [CSV](https://internationalcall.co/call/from-abroad/data?format=csv).
- Generated 2026-11-30. Numbers change: check the `source` before relying on one.

## Current directory and embed

The versioned files below reflect their November snapshot. The [live directory](https://internationalcall.co/call/from-abroad?utm_source=github-dataset&utm_medium=referral&utm_campaign=official-numbers) and the [December Hugging Face snapshot](https://huggingface.co/datasets/internationalcall/official-numbers-for-callers-abroad) cover 1,734 numbers across 113 countries as of 3 December 2026.

To put a live lookup into a study-abroad, relocation or travel guide, open the [interactive directory](https://huggingface.co/spaces/internationalcall/call-home-from-abroad), run a search and choose **Embed this lookup**. This example starts with UK government contacts:

```html
<iframe title="UK government numbers for callers abroad"
        src="https://internationalcall-call-home-from-abroad.static.hf.space/index.html?embed=1&amp;kind=government&amp;q=United+Kingdom"
        width="100%" height="520" style="border:0" loading="lazy"></iframe>
```

## License

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse it, with credit to "InternationalCall.co" and a link to https://internationalcall.co/call/from-abroad.

## New in this copy (30 November 2026)

77 lines from 53 organisations, added since the copy of 27 November 2026, each read on its own website.

- [United States](https://internationalcall.co/call/from-abroad/united-states): [FBI](https://internationalcall.co/call/from-abroad/united-states/fbi) (304) 625-5590; [EOIR (immigration courts)](https://internationalcall.co/call/from-abroad/united-states/eoir-immigration-courts) 1-800-898-7180, 703-605-1007, 703-305-0289; [Experian](https://internationalcall.co/call/from-abroad/united-states/experian) 1-866-617-1894, 1-888-397-3742, 1-877-322-8228; [TransUnion](https://internationalcall.co/call/from-abroad/united-states/transunion) 833-806-1627; [Samsung](https://internationalcall.co/call/from-abroad/united-states/samsung) 1-800-SAMSUNG (726-7864); [Adobe](https://internationalcall.co/call/from-abroad/united-states/adobe) 1-800-833-6687, 1-800-443-8158, +1-408-352-9228; [Wise](https://internationalcall.co/call/from-abroad/united-states/wise) +1 888 501 4041
- [United Kingdom](https://internationalcall.co/call/from-abroad/united-kingdom): [UK Visas and Immigration (UKVI)](https://internationalcall.co/call/from-abroad/united-kingdom/uk-visas-and-immigration-ukvi) +44 (0)300 790 6268, +44 (0)203 875 4669
- [Canada](https://internationalcall.co/call/from-abroad/canada): [Canada Border Services Agency (CBSA)](https://internationalcall.co/call/from-abroad/canada/canada-border-services-agency-cbsa) 1-204-983-3500, 1-800-461-9999; [Passport Program](https://internationalcall.co/call/from-abroad/canada/passport-program) 1-800-567-6868, 1-819-997-8338; [National Student Loans Service Centre (NSLSC)](https://internationalcall.co/call/from-abroad/canada/national-student-loans-service-centre-nslsc) 1-888-815-4514, 1-506-548-7009; [Veterans Affairs Canada](https://internationalcall.co/call/from-abroad/canada/veterans-affairs-canada) 1-613-996-2242, 1-888-996-2242; [Revenu Québec](https://internationalcall.co/call/from-abroad/canada/revenu-quebec) 514 864-6299, 1 800 267-6299; [National Bank of Canada](https://internationalcall.co/call/from-abroad/canada/national-bank-of-canada) 514-844-8026, 1-888-835-6281; [Simplii Financial](https://internationalcall.co/call/from-abroad/canada/simplii-financial) 416-223-0263, 1-888-723-8881; [EQ Bank](https://internationalcall.co/call/from-abroad/canada/eq-bank) 1-416-551-3449, 1-844-437-2265; [Wealthsimple](https://internationalcall.co/call/from-abroad/canada/wealthsimple) 1-647-955-2672, 1-855-585-2672, 1-855-255-9038; [ATB Financial](https://internationalcall.co/call/from-abroad/canada/atb-financial) 001-403-245-8110, 001-403-316-1414; [American Express Canada](https://internationalcall.co/call/from-abroad/canada/american-express-canada) (905) 474-0870, 1-800-869-3016; [MBNA Canada](https://internationalcall.co/call/from-abroad/canada/mbna-canada) 1-613-907-3505, 1-888-876-6262
- [New Zealand](https://internationalcall.co/call/from-abroad/new-zealand): [Immigration New Zealand](https://internationalcall.co/call/from-abroad/new-zealand/immigration-new-zealand) +64 9 914 4100
- [Germany](https://internationalcall.co/call/from-abroad/germany): [BAMF](https://internationalcall.co/call/from-abroad/germany/bamf) +49 911 943-0
- [Georgia](https://internationalcall.co/call/from-abroad/georgia): [TBC Bank](https://internationalcall.co/call/from-abroad/georgia/tbc-bank) +995 32 2 27 27 27; [Credo Bank](https://internationalcall.co/call/from-abroad/georgia/credo-bank) +995 322 42 42 42; [Terabank](https://internationalcall.co/call/from-abroad/georgia/terabank) (995 32) 255 00 00; [Halyk Bank Georgia](https://internationalcall.co/call/from-abroad/georgia/halyk-bank-georgia) (+995 32) 2 24 07 07; [Cellfie](https://internationalcall.co/call/from-abroad/georgia/cellfie) +995 32 2200611
- [Kyrgyzstan](https://internationalcall.co/call/from-abroad/kyrgyzstan) (new country): [Optima Bank](https://internationalcall.co/call/from-abroad/kyrgyzstan/optima-bank) +996 312 90 59 59; [Bakai Bank](https://internationalcall.co/call/from-abroad/kyrgyzstan/bakai-bank) +996 (312) 61 00 61; [DemirBank](https://internationalcall.co/call/from-abroad/kyrgyzstan/demirbank) +996 (312) 610 610; [KICB](https://internationalcall.co/call/from-abroad/kyrgyzstan/kicb) +996 (312) 62 01 01; [ABank](https://internationalcall.co/call/from-abroad/kyrgyzstan/abank) +996 770 55 11 00; [MEGA](https://internationalcall.co/call/from-abroad/kyrgyzstan/mega) +996 555 500 000; [Beeline Kyrgyzstan](https://internationalcall.co/call/from-abroad/kyrgyzstan/beeline-kyrgyzstan) +996 (775) 58 06 11
- [Hong Kong](https://internationalcall.co/call/from-abroad/hong-kong): [Immigration Department](https://internationalcall.co/call/from-abroad/hong-kong/immigration-department) (852) 2824 6111, (852) 3160 8663; [Companies Registry](https://internationalcall.co/call/from-abroad/hong-kong/companies-registry) (852) 2867 2600, (852) 2234 9933; [Land Registry](https://internationalcall.co/call/from-abroad/hong-kong/land-registry) 3105 0000; [Transport Department](https://internationalcall.co/call/from-abroad/hong-kong/transport-department) (852) 2804 2600; [Hongkong Post](https://internationalcall.co/call/from-abroad/hong-kong/hongkong-post) (852) 2921 2222; [Hang Seng MPF](https://internationalcall.co/call/from-abroad/hong-kong/hang-seng-mpf) (852) 2213 2213; [Manulife MPF](https://internationalcall.co/call/from-abroad/hong-kong/manulife-mpf) (852) 2108 1388; [Sun Life MPF](https://internationalcall.co/call/from-abroad/hong-kong/sun-life-mpf) (852) 3183 1888; [AIA MPF](https://internationalcall.co/call/from-abroad/hong-kong/aia-mpf) 2200 6288; [BOCI-Prudential Trustee](https://internationalcall.co/call/from-abroad/hong-kong/boci-prudential-trustee) (852) 2929 3366, (852) 2929 3030
- [Singapore](https://internationalcall.co/call/from-abroad/singapore): [Maybank Singapore](https://internationalcall.co/call/from-abroad/singapore/maybank-singapore) (65) 6533 5229; [StarHub](https://internationalcall.co/call/from-abroad/singapore/starhub) +65 6820 1633; [M1](https://internationalcall.co/call/from-abroad/singapore/m1) +65 9680 1627
- [Thailand](https://internationalcall.co/call/from-abroad/thailand): [Krungsri](https://internationalcall.co/call/from-abroad/thailand/krungsri) +66-2296-2000; [Krungthai](https://internationalcall.co/call/from-abroad/thailand/krungthai) +66-2111-1111; [Department of Consular Affairs](https://internationalcall.co/call/from-abroad/thailand/department-of-consular-affairs) 02-572-8442
- [Bolivia](https://internationalcall.co/call/from-abroad/bolivia) (new country): [Banco Unión](https://internationalcall.co/call/from-abroad/bolivia/banco-union) (591-2)2171717; [Banco Económico](https://internationalcall.co/call/from-abroad/bolivia/banco-economico) +591-33155500, +591-2-2155200; [Cancillería](https://internationalcall.co/call/from-abroad/bolivia/cancilleria) (591-2) 2408900

## Countries

| Country | Lines | Organisations |
|---|---|---|
| [United States](https://internationalcall.co/call/from-abroad/united-states) | 122 | IRS, Social Security, State Department, USCIS, ... |
| [United Kingdom](https://internationalcall.co/call/from-abroad/united-kingdom) | 46 | HMRC, Future Pension Centre, Office of the Public Guardian, International Pension Centre, ... |
| [Canada](https://internationalcall.co/call/from-abroad/canada) | 56 | Canada Revenue Agency, Service Canada, Global Affairs Canada, RBC Royal Bank, ... |
| [Australia](https://internationalcall.co/call/from-abroad/australia) | 36 | Australian Taxation Office, Services Australia (Centrelink), Commonwealth Bank, Westpac, ... |
| [New Zealand](https://internationalcall.co/call/from-abroad/new-zealand) | 15 | Inland Revenue, Work and Income, SafeTravel (MFAT), ANZ New Zealand, ... |
| [Ireland](https://internationalcall.co/call/from-abroad/ireland) | 14 | Revenue, Department of Foreign Affairs, Bank of Ireland, Three Ireland, ... |
| [Germany](https://internationalcall.co/call/from-abroad/germany) | 25 | Familienkasse (Bundesagentur für Arbeit), Deutsche Rentenversicherung Bayern Süd, Deutsche Rentenversicherung Rheinland-Pfalz, Auswärtiges Amt, ... |
| [France](https://internationalcall.co/call/from-abroad/france) | 21 | L'Assurance retraite (CNAV), Assurance Maladie (Ameli), CAF (Aripa), Ministère des Affaires étrangères, ... |
| [Belgium](https://internationalcall.co/call/from-abroad/belgium) | 9 | Federal Pension Service, RIZIV/INAMI, Card Stop, KBC, ... |
| [Italy](https://internationalcall.co/call/from-abroad/italy) | 21 | Agenzia delle Entrate, Farnesina, Unità di Crisi, Poste Italiane, Intesa Sanpaolo, ... |
| [Spain](https://internationalcall.co/call/from-abroad/spain) | 12 | Ministerio de Asuntos Exteriores, Banco Sabadell, ING España, CaixaBank, ... |
| [Portugal](https://internationalcall.co/call/from-abroad/portugal) | 13 | Autoridade Tributária (Finanças), Gabinete de Emergência Consular, Millennium bcp, Santander Portugal, ... |
| [Netherlands](https://internationalcall.co/call/from-abroad/netherlands) | 15 | Belastingdienst, DUO, Nederland Wereldwijd, ABN AMRO, ... |
| [Switzerland](https://internationalcall.co/call/from-abroad/switzerland) | 8 | Swiss Compensation Office (SCO), FDFA Helpline, PostFinance, Raiffeisen, ... |
| [Austria](https://internationalcall.co/call/from-abroad/austria) | 10 | Pensionsversicherungsanstalt (PVA), Finanzamt Österreich, Österreichische Gesundheitskasse (ÖGK), Außenministerium (BMEIA), ... |
| [Poland](https://internationalcall.co/call/from-abroad/poland) | 19 | ZUS, Ministry of Foreign Affairs, Citi Handlowy, Krajowa Informacja Skarbowa (KIS), ... |
| [Czechia](https://internationalcall.co/call/from-abroad/czechia) | 12 | Česká spořitelna, Komerční banka, Air Bank, Raiffeisenbank, ... |
| [Slovakia](https://internationalcall.co/call/from-abroad/slovakia) | 9 | Sociálna poisťovňa, VšZP (health insurance), Slovenská sporiteľňa, VÚB, ... |
| [Hungary](https://internationalcall.co/call/from-abroad/hungary) | 10 | 1818 Government Customer Line, Hungarian State Treasury (Államkincstár), Consular Service (Konzuli Szolgálat), OTP Bank, ... |
| [Croatia](https://internationalcall.co/call/from-abroad/croatia) | 7 | HZMO (Croatian Pension Insurance Institute), HZZO (health insurance), Privredna banka Zagreb (PBZ), OTP banka, ... |
| [Bosnia and Herzegovina](https://internationalcall.co/call/from-abroad/bosnia-and-herzegovina) | 8 | UniCredit Bank, Raiffeisen Bank, ProCredit Bank, Poreska uprava Republike Srpske, ... |
| [Serbia](https://internationalcall.co/call/from-abroad/serbia) | 10 | PIO Fond, Poreska uprava, Ministry of Foreign Affairs, Banca Intesa, ... |
| [Kosovo](https://internationalcall.co/call/from-abroad/kosovo) | 2 | Kosovo Pension Savings Trust (Trusti), BKT Kosova |
| [North Macedonia](https://internationalcall.co/call/from-abroad/north-macedonia) | 5 | PIOM (Pension and Disability Insurance Fund), UJP (Public Revenue Office), Sparkasse Bank, Halkbank, ... |
| [Albania](https://internationalcall.co/call/from-abroad/albania) | 3 | ISSH (Social Insurance Institute), Raiffeisen Bank Albania, Intesa Sanpaolo Bank Albania |
| [Bulgaria](https://internationalcall.co/call/from-abroad/bulgaria) | 3 | NOI (National Social Security Institute), Fibank |
| [Romania](https://internationalcall.co/call/from-abroad/romania) | 7 | CNPP (Casa Națională de Pensii Publice), BCR, UniCredit Bank Romania, CEC Bank, ... |
| [Moldova](https://internationalcall.co/call/from-abroad/moldova) | 6 | ASP (Public Services Agency), CNAS (National Social Insurance House), maib, Victoriabank, ... |
| [Ukraine](https://internationalcall.co/call/from-abroad/ukraine) | 9 | PrivatBank, UKRSIBBANK, Raiffeisen Bank (Ukraine), Pension Fund of Ukraine, ... |
| [Sweden](https://internationalcall.co/call/from-abroad/sweden) | 13 | Skatteverket, Pensionsmyndigheten, UD (Ministry for Foreign Affairs), Handelsbanken, ... |
| [Norway](https://internationalcall.co/call/from-abroad/norway) | 12 | NAV, Skatteetaten, Utenriksdepartementet, SpareBank 1 SMN, ... |
| [Denmark](https://internationalcall.co/call/from-abroad/denmark) | 11 | Skattestyrelsen, MitID Support, NemKonto Support, Danske Bank, ... |
| [Finland](https://internationalcall.co/call/from-abroad/finland) | 9 | Kela, Vero (Finnish Tax Administration), Finnish Centre for Pensions (ETK), Varma, ... |
| [Estonia](https://internationalcall.co/call/from-abroad/estonia) | 7 | Tax and Customs Board (EMTA), Social Insurance Board (Sotsiaalkindlustusamet), Ministry of Foreign Affairs, Swedbank, ... |
| [Lithuania](https://internationalcall.co/call/from-abroad/lithuania) | 4 | SEB bankas, Artea bankas (formerly Šiaulių bankas), Bitė, Tele2 |
| [Latvia](https://internationalcall.co/call/from-abroad/latvia) | 9 | VSAA (State Social Insurance Agency), VID (State Revenue Service), PMLP (Citizenship and Migration Affairs), Ministry of Foreign Affairs, ... |
| [Turkey](https://internationalcall.co/call/from-abroad/turkey) | 16 | Ministry of Foreign Affairs, Ziraat Bankası, İş Bankası, Yapı Kredi, ... |
| [Cyprus](https://internationalcall.co/call/from-abroad/cyprus) | 2 | Bank of Cyprus, Primetel |
| [Israel](https://internationalcall.co/call/from-abroad/israel) | 5 | Bituach Leumi, Ministry of Foreign Affairs, Maccabi Healthcare Services, Bank Hapoalim, ... |
| [Lebanon](https://internationalcall.co/call/from-abroad/lebanon) | 4 | BankMed, Byblos Bank, SGBL, National Social Security Fund (NSSF) |
| [Jordan](https://internationalcall.co/call/from-abroad/jordan) | 4 | Social Security Corporation (SSC), Ministry of Foreign Affairs and Expatriates, Arab Bank, Umniah |
| [United Arab Emirates](https://internationalcall.co/call/from-abroad/united-arab-emirates) | 12 | Emirates NBD, First Abu Dhabi Bank (FAB), Abu Dhabi Islamic Bank (ADIB), Citibank UAE, ... |
| [Saudi Arabia](https://internationalcall.co/call/from-abroad/saudi-arabia) | 4 | Riyad Bank, Alinma Bank, STC |
| [Qatar](https://internationalcall.co/call/from-abroad/qatar) | 3 | Doha Bank, Commercial Bank of Qatar, Ooredoo Qatar |
| [Kuwait](https://internationalcall.co/call/from-abroad/kuwait) | 3 | National Bank of Kuwait (NBK), Gulf Bank, Kuwait Airways |
| [Egypt](https://internationalcall.co/call/from-abroad/egypt) | 4 | National Bank of Egypt (NBE), CIB (Commercial International Bank), AlexBank, HSBC Egypt |
| [Armenia](https://internationalcall.co/call/from-abroad/armenia) | 7 | ACBA Bank, Ameriabank, IDBank, Evocabank, ... |
| [Georgia](https://internationalcall.co/call/from-abroad/georgia) | 13 | TBC Bank, Bank of Georgia, ProCredit Bank, Basisbank, ... |
| [Morocco](https://internationalcall.co/call/from-abroad/morocco) | 4 | Bank of Africa, BMCI, MRE service (Moroccans living abroad), DGI (tax administration) |
| [Senegal](https://internationalcall.co/call/from-abroad/senegal) | 3 | Société Générale Sénégal, DGID (tax and land administration) |
| [Côte d'Ivoire](https://internationalcall.co/call/from-abroad/cote-d-ivoire) | 3 | CNPS (social security and pensions), Société Générale Côte d'Ivoire, MTN Côte d'Ivoire |
| [Nigeria](https://internationalcall.co/call/from-abroad/nigeria) | 9 | Stanbic IBTC Bank, Fidelity Bank, First Bank of Nigeria, GTBank (GTCO), ... |
| [Ghana](https://internationalcall.co/call/from-abroad/ghana) | 10 | Ghana Revenue Authority (GRA), Ghana Immigration Service, Ministry of Foreign Affairs, Standard Chartered Ghana, ... |
| [Kenya](https://internationalcall.co/call/from-abroad/kenya) | 8 | Kenya Revenue Authority (KRA), NSSF, State Department for Diaspora Affairs, Co-operative Bank of Kenya, ... |
| [South Africa](https://internationalcall.co/call/from-abroad/south-africa) | 10 | SARS, DIRCO, Standard Bank, Absa, ... |
| [India](https://internationalcall.co/call/from-abroad/india) | 23 | State Bank of India (SBI), HDFC Bank, ICICI Bank, Axis Bank, ... |
| [Pakistan](https://internationalcall.co/call/from-abroad/pakistan) | 12 | NADRA, FBR (Federal Board of Revenue), UBL, Standard Chartered Pakistan, ... |
| [Uzbekistan](https://internationalcall.co/call/from-abroad/uzbekistan) | 6 | Agency for External Labour Migration, Central Bank of Uzbekistan, Ipoteka Bank, Hamkorbank, ... |
| [Kazakhstan](https://internationalcall.co/call/from-abroad/kazakhstan) | 3 | Kaspi.kz, Beeline Kazakhstan |
| [Kyrgyzstan](https://internationalcall.co/call/from-abroad/kyrgyzstan) | 7 | Optima Bank, Bakai Bank, DemirBank, KICB, ... |
| [Bangladesh](https://internationalcall.co/call/from-abroad/bangladesh) | 9 | Prime Bank, Standard Chartered Bangladesh, BRAC Bank, Dutch-Bangla Bank, ... |
| [Sri Lanka](https://internationalcall.co/call/from-abroad/sri-lanka) | 9 | Sri Lanka Bureau of Foreign Employment (SLBFE), People's Bank, Bank of Ceylon, Commercial Bank of Ceylon, ... |
| [Nepal](https://internationalcall.co/call/from-abroad/nepal) | 6 | Department of Passports, Rastriya Banijya Bank (RBB), Nabil Bank, Nepal Investment Mega Bank (NMB), ... |
| [South Korea](https://internationalcall.co/call/from-abroad/south-korea) | 23 | National Pension Service, National Health Insurance Service, National Tax Service, Korea Immigration Service, ... |
| [Japan](https://internationalcall.co/call/from-abroad/japan) | 18 | Japan Pension Service, Immigration Services Agency, Ministry of Foreign Affairs, MUFG Bank, ... |
| [Hong Kong](https://internationalcall.co/call/from-abroad/hong-kong) | 31 | Inland Revenue Department, MPFA, Social Welfare Department, Rating and Valuation Department, ... |
| [Taiwan](https://internationalcall.co/call/from-abroad/taiwan) | 10 | E.SUN Bank, Taishin Bank, Bureau of Consular Affairs (MOFA), Chunghwa Telecom, ... |
| [Singapore](https://internationalcall.co/call/from-abroad/singapore) | 20 | CPF Board, IRAS, Ministry of Foreign Affairs, DBS, ... |
| [Malaysia](https://internationalcall.co/call/from-abroad/malaysia) | 10 | LHDN (HASiL), Wisma Putra (Ministry of Foreign Affairs), CIMB Bank, HSBC Malaysia, ... |
| [Philippines](https://internationalcall.co/call/from-abroad/philippines) | 20 | SSS, PhilHealth, BPI, Landbank, ... |
| [Thailand](https://internationalcall.co/call/from-abroad/thailand) | 8 | ttb (TMBThanachart), CIMB Thai, AIS, Kasikornbank (KBank), ... |
| [Vietnam](https://internationalcall.co/call/from-abroad/vietnam) | 13 | Consular Department (Cục Lãnh sự), BIDV, VietinBank, Sacombank, ... |
| [Indonesia](https://internationalcall.co/call/from-abroad/indonesia) | 10 | BP2MI, Direktorat Jenderal Pajak, BPJS Ketenagakerjaan, Kemlu (Directorate of WNI Protection), ... |
| [Mexico](https://internationalcall.co/call/from-abroad/mexico) | 13 | Mexican consulates (SRE), SAT, CONSAR (SARTEL), Infonavit, ... |
| [Brazil](https://internationalcall.co/call/from-abroad/brazil) | 7 | Banco do Brasil, Caixa, Itaú, Bradesco, ... |
| [Colombia](https://internationalcall.co/call/from-abroad/colombia) | 7 | Bancolombia, Banco Popular, Banco de Bogotá, Nequi, ... |
| [Argentina](https://internationalcall.co/call/from-abroad/argentina) | 6 | ICBC Argentina, Supervielle, Cancillería |
| [Chile](https://internationalcall.co/call/from-abroad/chile) | 7 | ChileAtiende, AFP Capital, AFP Cuprum, AFP ProVida, ... |
| [Peru](https://internationalcall.co/call/from-abroad/peru) | 8 | ONP, Migraciones, Ministry of Foreign Affairs (RREE), AFP Profuturo, ... |
| [Bolivia](https://internationalcall.co/call/from-abroad/bolivia) | 4 | Banco Unión, Banco Económico, Cancillería |
| [Uruguay](https://internationalcall.co/call/from-abroad/uruguay) | 5 | Banco Santander Uruguay, Itaú Uruguay, Antel, Ministry of Foreign Affairs |
| [Ecuador](https://internationalcall.co/call/from-abroad/ecuador) | 5 | Banco Pichincha, Produbanco, Banco Guayaquil, Banco Bolivariano, ... |
| [Venezuela](https://internationalcall.co/call/from-abroad/venezuela) | 5 | BBVA Provincial, Banesco, Mercantil Banco, IVSS (Venezuelan Social Security Institute), ... |
| [Dominican Republic](https://internationalcall.co/call/from-abroad/dominican-republic) | 10 | Banco Popular Dominicano, Banreservas, Scotiabank República Dominicana, Banco BHD, ... |
| [Haiti](https://internationalcall.co/call/from-abroad/haiti) | 5 | MHAVE (Ministry for Haitians Living Abroad), DGI (tax administration), Sogebank, Banque Nationale de Crédit (BNC), ... |
| [Guatemala](https://internationalcall.co/call/from-abroad/guatemala) | 5 | Banco Industrial, BAM (Banco Agromercantil), IGSS (Guatemalan Social Security Institute), Banrural, ... |
| [El Salvador](https://internationalcall.co/call/from-abroad/el-salvador) | 5 | Banco Agrícola, Banco Cuscatlán, Dirección General de Migración y Extranjería, Cancillería (Ministry of Foreign Affairs) |
| [Honduras](https://internationalcall.co/call/from-abroad/honduras) | 8 | Banco Atlántida, Cancillería de Honduras, Banpaís (Banco del País) |
| [Jamaica](https://internationalcall.co/call/from-abroad/jamaica) | 9 | National Commercial Bank (NCB), Tax Administration Jamaica (TAJ), PICA (Passport, Immigration and Citizenship Agency), JN Bank |
| [Trinidad and Tobago](https://internationalcall.co/call/from-abroad/trinidad-and-tobago) | 4 | National Insurance Board (NIB), Ministry of Foreign and CARICOM Affairs, JMMB Bank, Digicel Trinidad and Tobago |
| [Guyana](https://internationalcall.co/call/from-abroad/guyana) | 6 | Guyana Revenue Authority (GRA), Ministry of Foreign Affairs, GBTI, Citizens Bank Guyana, ... |
## Live REST API, Embeddable Widget, Browser Extension & MCP Server

- **Free REST API & OpenAPI 3.1 (CORS enabled, no API key)**: [internationalcall.co/docs/api](https://internationalcall.co/docs/api) (`/api/v1/lookup`, `/api/v1/dialing`, `/api/v1/rates`, `/openapi.json`)
- **Remote MCP Server for AI Assistants**: `https://internationalcall.co/api/mcp` ([founden-bot/internationalcall-mcp](https://github.com/founden-bot/internationalcall-mcp))
- **Embeddable Directory Widget for Publishers (CC BY 4.0)**: [internationalcall.co/embed](https://internationalcall.co/embed)
- **Click-to-Call Browser Extension (Chrome, Edge, Firefox)**: [internationalcall.co/extension](https://internationalcall.co/extension) ([founden-bot/internationalcall-browser-extension](https://github.com/founden-bot/internationalcall-browser-extension))
- **Data-Only Travel eSIM Calling Guide & Calculator**: [internationalcall.co/call/make-calls-with-data-only-esim](https://internationalcall.co/call/make-calls-with-data-only-esim) ([Hugging Face Space](https://huggingface.co/spaces/internationalcall/data-only-esim-call-calculator))


## Dedicated overseas calling guides

- [Call the IRS from abroad (+1 267-941-1000)](https://internationalcall.co/call/irs-from-abroad)
- [Call USCIS from outside the US (+1 212-620-3418)](https://internationalcall.co/call/uscis-from-abroad)
- [Call Social Security & Medicare from abroad](https://internationalcall.co/call/social-security-from-abroad)
- [Call HMRC from abroad (+44 overseas numbers)](https://internationalcall.co/call/hmrc-from-abroad)
- [Call UK State Pension & DWP International Pension Centre](https://internationalcall.co/call/dwp-pension-from-abroad)
- [Call the CRA & Service Canada from abroad](https://internationalcall.co/call/cra-from-abroad)
- [Call the ATO & Centrelink from overseas (+61 numbers)](https://internationalcall.co/call/ato-centrelink-from-abroad)
- [Make phone calls with a data-only travel eSIM](https://internationalcall.co/call/make-calls-with-data-only-esim)
- [Call a landline or mobile over Wi-Fi (no SIM card)](https://internationalcall.co/call/call-landline-over-wifi)
