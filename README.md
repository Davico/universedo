# universedo.com

Sajt UniverseDo (David Cikos): srpski na `/`, engleski na `/en/`. Astro, statički build, hostovan na Vercelu.

```sh
npm install
npm run dev     # localhost:4321
npm run build   # dist/
```

## Gde se šta menja

- `src/data/site.ts`: telefon, email, usluge i cene, reference, iskustva klijenata, česta pitanja. Većina izmena je samo ovde.
- `src/pages/`: stranice (`index`, `izrada-sajta`, `porudzbine-i-zakazivanje`, `web-aplikacije`, `reference`, `cene`, `o-meni`, `kontakt`, `en/`).
- `public/demo/poslasticarnica/`: demo online porudžbine torti (noindex).

## Podešavanja

- **Kontakt forma:** napravi besplatan ključ na web3forms.com (za adresu na koju stižu upiti) i dodaj ga u Vercel kao `PUBLIC_WEB3FORMS_KEY`, pa ponovo deploy. Bez ključa forma otvara mejl sa popunjenim upitom.
- **Fotografija:** dodaj `public/david.jpg` (uspravna, oko 900 × 1100 px) i pojaviće se na stranici O meni.
- **Snimci ekrana referenci:** polje `shot` u `PROJECTS` je predviđeno za kasnije.
