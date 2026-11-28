# Hearth Ledger — the Marlowe household budget

A household budget site for November 2026: dashboard, transactions, monthly
budget, bills, savings goals and reports. Every figure is computed from one
set of records in `app/data.js`, so the pages always agree.

## Run it

```
node serve.ts
```

Then open http://localhost:8080 — desktop or phone size. No build step, no
network requests: the site is plain files under `app/`.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored library.

## Screenshots

`screenshots/` holds four real renders of the site running in a browser:
the dashboard, the transactions ledger, the budget page at phone size, and
the reports page. `shots.json` lists each shot and the view it shows.
