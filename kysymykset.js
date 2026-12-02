const LOCAL_QUESTIONS = {
    maantieto: [
        {
            question: "Mikä on Euroopan laajin kaupunki?",
            answers: ["Kiiruna", "Rovaniemi", "Inari", "Pariisi"],
            correctAnswer: 1,
            explanation: "Rovaniemi on virallisesti Euroopan laajin kaupunki, sillä sen pinta-ala on noin 8 016 km²."
        },
        {
            question: "Mikä on maailman suurin saari?",
            answers: ["Uusi-Guinea", "Australia", "Grönlanti", "Madagaskar"],
            correctAnswer: 2,
            explanation: "Grönlanti on maailman suurin saari, noin 2 166 000 km². Australiaa ei lasketa saareksi, koska se on manner!"
        },
        {
            question: "Mikä on maailman suurin aavikko?",
            answers: ["Etelämanner", "Sahara", "Australian aavikko", "Gobin aavikko"],
            correctAnswer: 0,
            explanation: "Etelämanner on maailman suurin aavikko! Aavikko määritellään sademäärän perusteella, ei lämpötilalla – Etelämantereella sataa hyvin vähän."
        },
        {
            question: "Mikä on maailman matalin nimetty vuori?",
            answers: ["Mount Wycheproof", "Mount Tenpō", "Kilimanjaron sivuhuippu", "Ben Nevis"],
            correctAnswer: 1,
            explanation: "Mount Tenpō Japanissa on vain noin 6 metriä merenpinnan yläpuolella – se on virallisesti vuoreksi merkitty matalin tunnettu vuori!"
        }
    ],
    yleistieto: [
        {
            question: "Mikä on maapallon korkein vuori sen juurelta huipulle?",
            answers: ["Kilimanjaro", "Mount Everest", "Mauna Kea", "Chimborazo"],
            correctAnswer: 2,
            explanation: "Maapallon korkein vuori juurelta huipulle on Mauna Kea Havaijilla. Sen korkeus on yli 10 000 km, mutta yli puolet siitä on merenpinnan alla."
        },
        {
            question: "Mikä on Sveitsin pääkaupunki?",
            answers: ["Geneve", "Zürich", "Sillä ei ole pääkaupunkia", "Basel"],
            correctAnswer: 2,
            explanation: "Sveitsillä ei ole virallista pääkaupunkia! Hallinnollinen keskus on Bern, mutta sitä ei ole missään virallisesti nimetty pääkaupungiksi."
        },
        {
            question: "Onko olemassa paikkoja muualla kuin Suomessa, joiden nimi on Suomi?",
            answers: ["On, Yhdysvalloissa", "Ei ole", "On, Portugalissa", "On, Kanadassa"],
            correctAnswer: 0,
            explanation: "Minnesotassa Yhdysvalloissa sijaitsee pieni paikka nimeltä Suomi – nimi on aito!"
        }
    ],
    historia: [
        {
            question: "Milloin maailman ensimmäinen yliopisto perustettiin?",
            answers: ["1096", "1492", "1325", "862"],
            correctAnswer: 0,
            explanation: "Vuonna 1096 aloitti toimintansa Oxfordin yliopisto, joka on yleisesti pidetty maailman vanhimpana englanninkielisenä yliopistona."
        },
        {
            question: "Kumpi rakennettiin ensin: Gizan pyramidit vai Stonehenge?",
            answers: ["Gizan pyramidit", "Stonehenge", "Samoihin aikoihin", "Sitä ei tiedetä"],
            correctAnswer: 1,
            explanation: "Stonehenge aloitettiin noin 3000 eaa., mutta Gizan pyramidit rakennettiin vasta noin 2600 eaa. – eli Stonehenge on vanhempi!"
        }
    ],
    nippelitieto: [
        {
            question: "Minkä valtion Suomen armeija valtasi vuonna 2007?",
            answers: ["Sealand", "Valtio", "Ladonia", "Ei mitään"],
            correctAnswer: 1,
            explanation: "Suomen puolustusvoimat valtasi vuonna 2007 mikrovaltion nimeltä Valtio."
        },
        {
            question: "Onko olemassa maata, jonka nimi on yksittäinen kirjain?",
            answers: ["On", "Ei ole", "Se riippuu laskutavasta", "On, mutta vain historiallisesti"],
            correctAnswer: 1,
            explanation: "Ei ole – yhden kirjaimen mittaista valtiota ei tunneta. Yhden kirjaimen paikannimiä on toki olemassa, kuten Å Norjassa ja Ruotsissa!"
        }
    ],
    tiede: [
        {
            question: "Miten aikamatkailu on mahdollista?",
            answers: ["Teslan alkeellisella 'Ajanhidastajalla'", "Nasan avaruusaluksella", "Vuonna 2017 keksityllä Chronoscopella", "Einstein–Rosen Bridge Modulatorilla"],
            correctAnswer: 1,
            explanation: "Nasan avaruusaluksella tai millä tahansa muulla avaruusaluksella – tietysti vain pieniä määriä tulevaisuuteen, ajan hidastuessa suurella nopeudella!"
        },
        {
            question: "Mikä on maailman myrkyllisin sieni?",
            answers: ["Punakärpässieni", "Valkokärpässieni", "Keltamoukku (Amanita virosa)", "Herkkutatti"],
            correctAnswer: 2,
            explanation: "Keltamoukku eli Amanita virosa on yksi maailman myrkyllisimmistä sienistä – sen amatoksiinit tuhoavat maksan, ja jo puolet yhdestä sienestä voi olla hengenvaarallinen."
        }
    ],
    urheilu: [
        {
            question: "Mikä on suurin maalimäärä yhdessä jalkapallo-ottelussa?",
            answers: ["31", "121", "78", "149"],
            correctAnswer: 3,
            explanation: "Suurin virallinen maalimäärä yhdessä jalkapallo-ottelussa on 149 maalia, kun madagaskarilainen AS Adema voitti Stade Olympique de l'Emyrne -joukkueen lukemin 149–0 lokakuussa 2002."
        },
        {
            question: "Missä joukkuelajissa Suomi on voittanut maailmanmestaruuden sekä miehillä että naisilla?",
            answers: ["Jalkapallo", "Salibandy", "Jääkiekko", "Pesäpallo"],
            correctAnswer: 1,
            explanation: "Salibandy! Sekä Suomen miesten että naisten maajoukkueet ovat voittaneet lajin maailmanmestaruuden."
        }
    ],
};