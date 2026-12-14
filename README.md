
# Online Napló – DevOps projekt

## A projekt bemutatása

A projekt célja egy korábban elkészített Online Napló webalkalmazás továbbfejlesztése, konténerizációja és automatizált CI/CD folyamatának kialakítása.

## Üzleti funkciók

- Jegyzetek létrehozása
- Jegyzetek megjelenítése
- Jegyzetek keresése
- Jegyzetek szerkesztése
- Jegyzetek törlése
- Jegyzetek kategorizálása

## Alkalmazott technológiák

- HTML, CSS, JavaScript
- Node.js 24
- Express.js
- SQLite3
- Jest és Supertest
- Docker és WSL 2
- Git és GitHub
- GitHub Actions

## Helyi futtatás

```bash
npm ci
npm start
```

Az alkalmazás elérhetősége: http://localhost:3000

## Automatizált tesztelés

```bash
npm test
```

A projekt 9 automatizált tesztesetet tartalmaz.

## Docker-konténerizáció

```bash
docker build -t online-naplo:1.0 .
docker run -d --name online-naplo -p 127.0.0.1:3000:3000 -v online-naplo-data:/app/data online-naplo:1.0
```

## Állapotellenőrzés

```bash
curl http://localhost:3000/health
```

Elvárt válasz: {"status":"ok"}

## CI/CD pipeline

A GitHub Actions a main ágra történő push esetén automatikusan végrehajtja a következő lépéseket:

1. Forráskód letöltése
2. Futtatási környezet konfigurálása
3. Függőségek telepítése
4. Docker image elkészítése
5. Automatizált tesztelés
6. Függőségek biztonsági ellenőrzése
7. Deployment sandbox környezetbe
8. Health check
9. Üzleti funkció ellenőrzése
10. Docker image mentése artifactként

## Eredmények

- Sikeres automatizált tesztek: 9/9
- Sikeres Docker-konténerizáció
- Sikeres automatizált CI/CD pipeline
- Letölthető Docker artifact

## Ismert korlátozások

A GitHub Actions sandbox ideiglenes futtatási környezet, nem állandó webes tárhely.

A biztonsági ellenőrzés egy fennmaradó magas súlyosságú sérülékenységet azonosított a futtatási függőségek között. A biztonsági ellenőrzés jelenleg nem blokkolja a pipeline végrehajtását.
