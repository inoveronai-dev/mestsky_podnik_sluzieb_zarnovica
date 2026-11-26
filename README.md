# Mestský podnik služieb Žarnovica

Web v Next.js (App Router), TypeScript a Tailwind CSS. Texty, kontakty a súbory sú overené podľa [mspszc.sk](https://www.mspszc.sk) k 20. 11. 2026. Telefón v návrhu `+421 45 681 31 04`, adresa Bystrická 4 a úradné hodiny 7:00–15:30 na oficiálnom webe nie sú, preto ich tu nenájdete.

## Spustenie

```bash
npm install
npm run dev
```

Produkčný beh:

```bash
npm run build
npm start
```

## E-mail z formulárov

Formuláre objednávky a podnetu nič neukladajú a úspech ukážu až po skutočnom doručení cez [Resend](https://resend.com). Bez premenných vrátia slovenskú chybu.

| Premenná | Význam |
| --- | --- |
| `RESEND_API_KEY` | Kľúč API |
| `FORM_FROM_EMAIL` | Overený odosielateľ v Resend, napríklad `web@vasadomena.sk` |
| `FORM_TO_EMAIL` | Schránka, ktorá má správy dostať |

`FORM_TO_EMAIL` nesmie byť adresa na `mspszc.sk`. Aplikácia také odoslanie odmietne, aby sa nič neposlalo do skutočných schránok podniku. Hodnoty patria do prostredia Vercelu alebo do `.env.local`, nie do repozitára.

Voliteľne `NEXT_PUBLIC_SITE_URL` zapne absolútne adresy v `sitemap.xml`.

## Úvodná fotografia

`public/images/hero-centrum-zarnovica.jpg` je lokálna, vymeniteľná kópia súboru [Žarnovica 07.jpg](https://commons.wikimedia.org/wiki/File:%C5%BDarnovica_07.jpg) z Wikimedia Commons. Súbor má vlastný názov, aby sa prehliadač ani optimalizácia Next.js nedržali staršej snímky radnice na adrese `hero-mesto.jpg`. Autor je [Lure](https://commons.wikimedia.org/wiki/User:Lure), vlastné dielo, 29. 8. 2014, opis „Pohľad na centrum Žarnovice“. Licencia je [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.sk): uvedenie autora, odkaz na dielo a licenciu, označenie úpravy. Originál má 3456×2304 px. Do repozitára je uložený výrez ľavej časti námestia (bez pravej lampy), 2080×1180 px, JPEG kvalita 84, jemne zosvetlený. Na stránke je v rohu fotografie uvedenie „Lure, Wikimedia Commons, CC BY-SA 4.0. Orez a kompresia.“ Predošlá snímka radnice (Žarnovica 04.jpg) aj letecká snímka z egrant.sk sa už nepoužívajú.

Fotografie služieb `sluzba-zvoz.jpg`, `sluzba-kosenie.jpg` a `sluzba-nakladac.jpg` sú výrezy z oficiálnej fotogalérie Technika na mspszc.sk.

## Nasadenie

Projekt je pripravený pre Vercel (štandardný Next.js build, serverová route `/api/formular`). Nenastavujte ním doménu ani DNS existujúceho webu mspszc.sk.
