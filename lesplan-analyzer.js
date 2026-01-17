/**
 * Lesplan Analyzer voor Pabo-studenten
 * Analyseert en beoordeelt lesplannen op kwaliteit
 */

// Analyse criteria en gewichten
const analyseCriteria = {
    basisgegevens: {
        naam: "Basisgegevens",
        gewicht: 10,
        criteria: [
            { id: "vakgebied", label: "Vakgebied specifiek benoemd", punten: 3 },
            { id: "groep", label: "Groep/klas aangegeven", punten: 2 },
            { id: "duur", label: "Realistische lesduur", punten: 2 },
            { id: "lesonderwerp", label: "Duidelijk lesonderwerp", punten: 3 }
        ]
    },
    beginsituatie: {
        naam: "Beginsituatie",
        gewicht: 15,
        criteria: [
            { id: "voorkennis_aanwezig", label: "Voorkennis beschreven", punten: 5 },
            { id: "voorkennis_specifiek", label: "Voorkennis is specifiek en concreet", punten: 5 },
            { id: "differentiatie_begin", label: "Differentiatie in beginsituatie beschreven", punten: 5 }
        ]
    },
    leerdoelen: {
        naam: "Leerdoelen",
        gewicht: 25,
        criteria: [
            { id: "leerdoel_aanwezig", label: "Minimaal één leerdoel geformuleerd", punten: 3 },
            { id: "leerdoel_specifiek", label: "Leerdoel is specifiek (S)", punten: 4 },
            { id: "leerdoel_meetbaar", label: "Leerdoel is meetbaar (M)", punten: 5 },
            { id: "leerdoel_actief", label: "Actief werkwoord gebruikt (A)", punten: 4 },
            { id: "leerdoel_relevant", label: "Leerdoel past bij vakgebied (R)", punten: 4 },
            { id: "leerdoel_tijdgebonden", label: "Tijdgebonden geformuleerd (T)", punten: 5 }
        ]
    },
    lesopbouw: {
        naam: "Lesopbouw",
        gewicht: 20,
        criteria: [
            { id: "intro_aanwezig", label: "Introductie beschreven", punten: 3 },
            { id: "intro_activerend", label: "Introductie activeert voorkennis", punten: 4 },
            { id: "kern_aanwezig", label: "Kern van de les beschreven", punten: 3 },
            { id: "kern_activiteiten", label: "Leeractiviteiten duidelijk beschreven", punten: 5 },
            { id: "afsluiting_aanwezig", label: "Afsluiting beschreven", punten: 3 },
            { id: "tijdsverdeling", label: "Tijdsverdeling is realistisch", punten: 4 }
        ]
    },
    didactiek: {
        naam: "Didactiek",
        gewicht: 20,
        criteria: [
            { id: "werkvorm_aanwezig", label: "Werkvormen benoemd", punten: 4 },
            { id: "werkvorm_variatie", label: "Variatie in werkvormen", punten: 4 },
            { id: "differentiatie_aanwezig", label: "Differentiatie beschreven", punten: 5 },
            { id: "differentiatie_concreet", label: "Differentiatie is concreet uitgewerkt", punten: 5 },
            { id: "materialen", label: "Materialen en middelen benoemd", punten: 4 }
        ]
    },
    evaluatie: {
        naam: "Evaluatie",
        gewicht: 10,
        criteria: [
            { id: "evaluatie_aanwezig", label: "Evaluatiemethode beschreven", punten: 4 },
            { id: "evaluatie_leerdoel", label: "Evaluatie sluit aan bij leerdoelen", punten: 4 },
            { id: "successcriteria", label: "Succescriteria geformuleerd", punten: 4 }
        ]
    }
};

// SMART werkwoorden voor leerdoelen
const smartWerkwoorden = [
    'benoemen', 'beschrijven', 'uitleggen', 'toepassen', 'analyseren',
    'vergelijken', 'onderscheiden', 'classificeren', 'ordenen', 'herkennen',
    'gebruiken', 'demonstreren', 'oplossen', 'maken', 'ontwerpen',
    'evalueren', 'beoordelen', 'selecteren', 'kiezen', 'formuleren',
    'noemen', 'opsommen', 'aangeven', 'identificeren', 'reproduceren',
    'kan', 'kunnen', 'weet', 'weten', 'kent', 'kennen'
];

// Activerende werkwoorden voor introductie
const activerendeTermen = [
    'voorkennis', 'activeren', 'bespreken', 'vragen', 'brainstorm',
    'denken aan', 'herinneren', 'terugblikken', 'ophalen', 'vertellen',
    'delen', 'ervaringen', 'wat weten jullie', 'wie weet', 'wie kan'
];

// Differentiatie termen
const differentiatieTermen = [
    'niveau', 'niveaus', 'zwakke', 'sterke', 'verlengde instructie',
    'verrijking', 'extra', 'ondersteuning', 'hulp', 'uitdaging',
    'zelfstandig', 'begeleiding', 'tempo', 'snelle', 'langzame',
    'basis', 'plus', 'min', 'minder', 'meer', 'aangepast',
    'differentiatie', 'differentiëren', 'groepje', 'groepjes'
];

// Werkvormen
const werkvormen = [
    'klassikaal', 'individueel', 'groepswerk', 'samenwerk', 'duo',
    'tweetallen', 'coöperatief', 'zelfstandig', 'instructie',
    'oefenen', 'verwerken', 'presenteren', 'discussie', 'gesprek',
    'onderzoek', 'ontdekken', 'spelend', 'spel', 'praktisch'
];

// DOM elementen
let inputSection, resultSection, analyzeBtn, backBtn, printBtn;

// Initialisatie
document.addEventListener('DOMContentLoaded', init);

function init() {
    inputSection = document.getElementById('inputSection');
    resultSection = document.getElementById('resultSection');
    analyzeBtn = document.getElementById('analyzeBtn');
    backBtn = document.getElementById('backBtn');
    printBtn = document.getElementById('printBtn');

    analyzeBtn.addEventListener('click', analyseerLesplan);
    backBtn.addEventListener('click', toonFormulier);
    printBtn.addEventListener('click', () => window.print());
}

function analyseerLesplan() {
    // Verzamel alle data
    const lesplanData = verzamelData();

    // Valideer verplichte velden
    if (!valideerVerplicht(lesplanData)) {
        return;
    }

    // Analyseer elk onderdeel
    const resultaten = {
        basisgegevens: analyseerBasisgegevens(lesplanData),
        beginsituatie: analyseerBeginsituatie(lesplanData),
        leerdoelen: analyseerLeerdoelen(lesplanData),
        lesopbouw: analyseerLesopbouw(lesplanData),
        didactiek: analyseerDidactiek(lesplanData),
        evaluatie: analyseerEvaluatie(lesplanData)
    };

    // Bereken totaalscore
    const totaalScore = berekenTotaalScore(resultaten);

    // Toon resultaten
    toonResultaten(resultaten, totaalScore);
}

function verzamelData() {
    return {
        vakgebied: document.getElementById('vakgebied').value.trim(),
        groep: document.getElementById('groep').value,
        duur: parseInt(document.getElementById('duur').value) || 0,
        lesonderwerp: document.getElementById('lesonderwerp').value.trim(),
        voorkennis: document.getElementById('voorkennis').value.trim(),
        differentiatieBegin: document.getElementById('differentiatieBegin').value.trim(),
        leerdoel1: document.getElementById('leerdoel1').value.trim(),
        leerdoel2: document.getElementById('leerdoel2').value.trim(),
        leerdoel3: document.getElementById('leerdoel3').value.trim(),
        introductie: document.getElementById('introductie').value.trim(),
        introTijd: parseInt(document.getElementById('introTijd').value) || 0,
        kern: document.getElementById('kern').value.trim(),
        kernTijd: parseInt(document.getElementById('kernTijd').value) || 0,
        afsluiting: document.getElementById('afsluiting').value.trim(),
        afsluitTijd: parseInt(document.getElementById('afsluitTijd').value) || 0,
        werkvorm: document.getElementById('werkvorm').value.trim(),
        differentiatie: document.getElementById('differentiatie').value.trim(),
        materialen: document.getElementById('materialen').value.trim(),
        evaluatie: document.getElementById('evaluatie').value.trim(),
        successcriteria: document.getElementById('successcriteria').value.trim()
    };
}

function valideerVerplicht(data) {
    const verplicht = ['vakgebied', 'groep', 'duur', 'lesonderwerp', 'voorkennis',
                       'leerdoel1', 'introductie', 'kern', 'afsluiting',
                       'werkvorm', 'differentiatie', 'materialen', 'evaluatie'];

    const ontbrekend = verplicht.filter(veld => !data[veld]);

    if (ontbrekend.length > 0) {
        alert('Vul alle verplichte velden in (gemarkeerd met *)');
        return false;
    }
    return true;
}

function analyseerBasisgegevens(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 10;

    // Vakgebied
    if (data.vakgebied.length > 2) {
        score += 3;
        resultaten.push({ criterium: "Vakgebied specifiek benoemd", status: "goed", feedback: "Vakgebied is duidelijk aangegeven." });
    } else {
        resultaten.push({ criterium: "Vakgebied specifiek benoemd", status: "onvoldoende", feedback: "Benoem het vakgebied specifieker." });
    }

    // Groep
    if (data.groep) {
        score += 2;
        resultaten.push({ criterium: "Groep/klas aangegeven", status: "goed", feedback: "Doelgroep is duidelijk." });
    } else {
        resultaten.push({ criterium: "Groep/klas aangegeven", status: "onvoldoende", feedback: "Geef de doelgroep aan." });
    }

    // Lesduur
    if (data.duur >= 15 && data.duur <= 90) {
        score += 2;
        resultaten.push({ criterium: "Realistische lesduur", status: "goed", feedback: `Lesduur van ${data.duur} minuten is realistisch.` });
    } else if (data.duur > 0) {
        score += 1;
        resultaten.push({ criterium: "Realistische lesduur", status: "matig", feedback: "Lesduur lijkt kort of lang voor basisonderwijs. Typisch: 30-60 minuten." });
    } else {
        resultaten.push({ criterium: "Realistische lesduur", status: "onvoldoende", feedback: "Geef een realistische lesduur aan." });
    }

    // Lesonderwerp
    if (data.lesonderwerp.length > 5) {
        score += 3;
        resultaten.push({ criterium: "Duidelijk lesonderwerp", status: "goed", feedback: "Lesonderwerp is helder geformuleerd." });
    } else {
        resultaten.push({ criterium: "Duidelijk lesonderwerp", status: "onvoldoende", feedback: "Formuleer het lesonderwerp specifieker." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function analyseerBeginsituatie(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 15;

    // Voorkennis aanwezig
    if (data.voorkennis.length > 20) {
        score += 5;
        resultaten.push({ criterium: "Voorkennis beschreven", status: "goed", feedback: "Je hebt de voorkennis van leerlingen beschreven." });
    } else if (data.voorkennis.length > 0) {
        score += 2;
        resultaten.push({ criterium: "Voorkennis beschreven", status: "matig", feedback: "Beschrijf de voorkennis uitgebreider. Wat weten/kunnen leerlingen al?" });
    } else {
        resultaten.push({ criterium: "Voorkennis beschreven", status: "onvoldoende", feedback: "Beschrijf wat leerlingen al weten over dit onderwerp." });
    }

    // Voorkennis specifiek
    const heeftSpecifiekeVoorkennis = data.voorkennis.length > 50 &&
        (data.voorkennis.includes('kunnen') || data.voorkennis.includes('weten') ||
         data.voorkennis.includes('kennen') || data.voorkennis.includes('geleerd'));

    if (heeftSpecifiekeVoorkennis) {
        score += 5;
        resultaten.push({ criterium: "Voorkennis is specifiek en concreet", status: "goed", feedback: "De voorkennis is concreet beschreven." });
    } else if (data.voorkennis.length > 30) {
        score += 3;
        resultaten.push({ criterium: "Voorkennis is specifiek en concreet", status: "matig", feedback: "Maak de voorkennis concreter. Gebruik formuleringen als 'leerlingen kunnen...' of 'leerlingen weten...'." });
    } else {
        resultaten.push({ criterium: "Voorkennis is specifiek en concreet", status: "onvoldoende", feedback: "Wees specifiek over wat leerlingen al kunnen en weten." });
    }

    // Differentiatie beginsituatie
    if (data.differentiatieBegin.length > 30) {
        score += 5;
        resultaten.push({ criterium: "Differentiatie in beginsituatie beschreven", status: "goed", feedback: "Je beschrijft de verschillen tussen leerlingen." });
    } else if (data.differentiatieBegin.length > 0) {
        score += 2;
        resultaten.push({ criterium: "Differentiatie in beginsituatie beschreven", status: "matig", feedback: "Werk de verschillen tussen leerlingen verder uit (niveau, tempo, interesse)." });
    } else {
        score += 0;
        resultaten.push({ criterium: "Differentiatie in beginsituatie beschreven", status: "tip", feedback: "Tip: Beschrijf de verschillen tussen leerlingen om je les beter af te stemmen." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function analyseerLeerdoelen(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 25;

    const leerdoelen = [data.leerdoel1, data.leerdoel2, data.leerdoel3].filter(l => l.length > 0);
    const hoofddoel = data.leerdoel1.toLowerCase();

    // Leerdoel aanwezig
    if (leerdoelen.length >= 1) {
        score += 3;
        resultaten.push({ criterium: "Minimaal één leerdoel geformuleerd", status: "goed", feedback: `Je hebt ${leerdoelen.length} leerdoel(en) geformuleerd.` });
    } else {
        resultaten.push({ criterium: "Minimaal één leerdoel geformuleerd", status: "onvoldoende", feedback: "Formuleer minimaal één leerdoel." });
        return { score, maxScore, resultaten, percentage: 0 };
    }

    // SMART analyse
    // Specifiek
    const isSpecifiek = hoofddoel.length > 30 && !hoofddoel.includes('begrijpen') && !hoofddoel.includes('snappen');
    if (isSpecifiek) {
        score += 4;
        resultaten.push({ criterium: "Leerdoel is specifiek (S)", status: "goed", feedback: "Het leerdoel is specifiek geformuleerd." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Leerdoel is specifiek (S)", status: "matig", feedback: "Maak het leerdoel specifieker. Vermijd vage termen als 'begrijpen' of 'snappen'." });
    }

    // Meetbaar
    const heeftMeetbaarWerkwoord = smartWerkwoorden.some(w => hoofddoel.includes(w));
    const heeftAantal = /\d+|minimaal|ten minste|alle|drie|vier|vijf/.test(hoofddoel);

    if (heeftMeetbaarWerkwoord && heeftAantal) {
        score += 5;
        resultaten.push({ criterium: "Leerdoel is meetbaar (M)", status: "goed", feedback: "Uitstekend! Het leerdoel bevat een meetbaar werkwoord en criterium." });
    } else if (heeftMeetbaarWerkwoord) {
        score += 3;
        resultaten.push({ criterium: "Leerdoel is meetbaar (M)", status: "matig", feedback: "Voeg een meetbaar criterium toe (bijv. 'minimaal 3 voorbeelden', '8 van de 10 sommen')." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Leerdoel is meetbaar (M)", status: "onvoldoende", feedback: "Gebruik meetbare werkwoorden zoals: benoemen, beschrijven, toepassen, uitleggen, vergelijken." });
    }

    // Actief werkwoord
    const heeftActiefWerkwoord = smartWerkwoorden.some(w => hoofddoel.includes(w));
    if (heeftActiefWerkwoord) {
        score += 4;
        resultaten.push({ criterium: "Actief werkwoord gebruikt (A)", status: "goed", feedback: "Je gebruikt een actief, observeerbaar werkwoord." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Actief werkwoord gebruikt (A)", status: "matig", feedback: "Gebruik actieve werkwoorden die je kunt observeren (niet: begrijpen, weten, kennen)." });
    }

    // Relevant
    const vakgebiedLower = data.vakgebied.toLowerCase();
    const isRelevant = hoofddoel.length > 20; // Basis check
    if (isRelevant) {
        score += 4;
        resultaten.push({ criterium: "Leerdoel past bij vakgebied (R)", status: "goed", feedback: "Het leerdoel lijkt relevant voor het vakgebied." });
    } else {
        score += 2;
        resultaten.push({ criterium: "Leerdoel past bij vakgebied (R)", status: "matig", feedback: "Controleer of het leerdoel aansluit bij de kerndoelen van het vakgebied." });
    }

    // Tijdgebonden
    const isTijdgebonden = hoofddoel.includes('aan het eind') || hoofddoel.includes('na deze les') ||
                          hoofddoel.includes('na afloop') || hoofddoel.includes('tijdens de les');
    if (isTijdgebonden) {
        score += 5;
        resultaten.push({ criterium: "Tijdgebonden geformuleerd (T)", status: "goed", feedback: "Het leerdoel is tijdgebonden geformuleerd." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Tijdgebonden geformuleerd (T)", status: "matig", feedback: "Begin met 'Aan het eind van de les kan de leerling...' voor een tijdgebonden formulering." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function analyseerLesopbouw(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 22;

    // Introductie aanwezig
    if (data.introductie.length > 30) {
        score += 3;
        resultaten.push({ criterium: "Introductie beschreven", status: "goed", feedback: "De introductie is beschreven." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Introductie beschreven", status: "matig", feedback: "Beschrijf de introductie uitgebreider." });
    }

    // Introductie activeert voorkennis
    const introLower = data.introductie.toLowerCase();
    const activeertVoorkennis = activerendeTermen.some(t => introLower.includes(t));
    if (activeertVoorkennis) {
        score += 4;
        resultaten.push({ criterium: "Introductie activeert voorkennis", status: "goed", feedback: "Je activeert de voorkennis van leerlingen in de introductie." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Introductie activeert voorkennis", status: "matig", feedback: "Beschrijf hoe je de voorkennis van leerlingen activeert (bijv. vragen stellen, brainstormen)." });
    }

    // Kern aanwezig
    if (data.kern.length > 50) {
        score += 3;
        resultaten.push({ criterium: "Kern van de les beschreven", status: "goed", feedback: "De kern van de les is beschreven." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Kern van de les beschreven", status: "matig", feedback: "Beschrijf de kern van de les uitgebreider." });
    }

    // Leeractiviteiten duidelijk
    const kernLower = data.kern.toLowerCase();
    const heeftLeeractiviteiten = kernLower.includes('leerling') || kernLower.includes('kinderen') ||
                                  kernLower.includes('ze ') || kernLower.includes('zij ');
    const heeftLeerkrachtrol = kernLower.includes('ik ') || kernLower.includes('leerkracht') ||
                               kernLower.includes('docent') || kernLower.includes('juf') || kernLower.includes('meester');

    if (heeftLeeractiviteiten && heeftLeerkrachtrol) {
        score += 5;
        resultaten.push({ criterium: "Leeractiviteiten duidelijk beschreven", status: "goed", feedback: "Je beschrijft zowel wat jij doet als wat de leerlingen doen." });
    } else if (heeftLeeractiviteiten || heeftLeerkrachtrol) {
        score += 3;
        resultaten.push({ criterium: "Leeractiviteiten duidelijk beschreven", status: "matig", feedback: "Beschrijf duidelijker wat jij als leerkracht doet én wat de leerlingen doen." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Leeractiviteiten duidelijk beschreven", status: "onvoldoende", feedback: "Beschrijf concreet de leeractiviteiten: wat doet de leerkracht, wat doen de leerlingen?" });
    }

    // Afsluiting aanwezig
    if (data.afsluiting.length > 30) {
        score += 3;
        resultaten.push({ criterium: "Afsluiting beschreven", status: "goed", feedback: "De afsluiting is beschreven." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Afsluiting beschreven", status: "matig", feedback: "Beschrijf hoe je de les afsluit en de leerdoelen checkt." });
    }

    // Tijdsverdeling
    const totaalTijd = data.introTijd + data.kernTijd + data.afsluitTijd;
    const tijdKlopt = totaalTijd > 0 && Math.abs(totaalTijd - data.duur) <= 5;
    const kernIsLangst = data.kernTijd >= data.introTijd && data.kernTijd >= data.afsluitTijd;

    if (tijdKlopt && kernIsLangst) {
        score += 4;
        resultaten.push({ criterium: "Tijdsverdeling is realistisch", status: "goed", feedback: `Tijdsverdeling: intro ${data.introTijd}min, kern ${data.kernTijd}min, afsluiting ${data.afsluitTijd}min = ${totaalTijd}min.` });
    } else if (totaalTijd > 0) {
        score += 2;
        let feedback = "Controleer de tijdsverdeling. ";
        if (!kernIsLangst) feedback += "De kern hoort het langste deel te zijn. ";
        if (Math.abs(totaalTijd - data.duur) > 5) feedback += `Totaal (${totaalTijd}min) wijkt af van lesduur (${data.duur}min).`;
        resultaten.push({ criterium: "Tijdsverdeling is realistisch", status: "matig", feedback });
    } else {
        resultaten.push({ criterium: "Tijdsverdeling is realistisch", status: "tip", feedback: "Tip: Vul de tijden per lesfase in voor een realistische planning." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function analyseerDidactiek(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 22;

    const werkvormLower = data.werkvorm.toLowerCase();
    const differentiatieLower = data.differentiatie.toLowerCase();

    // Werkvormen aanwezig
    if (data.werkvorm.length > 10) {
        score += 4;
        resultaten.push({ criterium: "Werkvormen benoemd", status: "goed", feedback: "Je hebt werkvormen benoemd." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Werkvormen benoemd", status: "matig", feedback: "Benoem de werkvormen die je inzet." });
    }

    // Variatie in werkvormen
    const gebruikteWerkvormen = werkvormen.filter(w => werkvormLower.includes(w));
    if (gebruikteWerkvormen.length >= 2) {
        score += 4;
        resultaten.push({ criterium: "Variatie in werkvormen", status: "goed", feedback: `Je gebruikt verschillende werkvormen: ${gebruikteWerkvormen.join(', ')}.` });
    } else if (gebruikteWerkvormen.length === 1) {
        score += 2;
        resultaten.push({ criterium: "Variatie in werkvormen", status: "matig", feedback: "Overweeg meer variatie in werkvormen (klassikaal, groepswerk, individueel, etc.)." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Variatie in werkvormen", status: "onvoldoende", feedback: "Benoem specifieke werkvormen zoals: klassikaal, groepswerk, individueel, samenwerken." });
    }

    // Differentiatie aanwezig
    const heeftDifferentiatie = differentiatieTermen.some(t => differentiatieLower.includes(t));
    if (heeftDifferentiatie && data.differentiatie.length > 50) {
        score += 5;
        resultaten.push({ criterium: "Differentiatie beschreven", status: "goed", feedback: "Je beschrijft hoe je differentieert in de les." });
    } else if (data.differentiatie.length > 20) {
        score += 3;
        resultaten.push({ criterium: "Differentiatie beschreven", status: "matig", feedback: "Beschrijf de differentiatie concreter (welke niveaus, welke aanpassingen)." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Differentiatie beschreven", status: "onvoldoende", feedback: "Beschrijf hoe je de les aanpast voor verschillende niveaus." });
    }

    // Differentiatie concreet
    const heeftConcreet = differentiatieLower.includes('verlengde instructie') ||
                          differentiatieLower.includes('verrijking') ||
                          differentiatieLower.includes('extra opdracht') ||
                          differentiatieLower.includes('minder opgaven') ||
                          differentiatieLower.includes('hulpkaart') ||
                          (differentiatieLower.includes('zwakke') && differentiatieLower.includes('sterke'));

    if (heeftConcreet) {
        score += 5;
        resultaten.push({ criterium: "Differentiatie is concreet uitgewerkt", status: "goed", feedback: "De differentiatie is concreet uitgewerkt met specifieke maatregelen." });
    } else if (heeftDifferentiatie) {
        score += 2;
        resultaten.push({ criterium: "Differentiatie is concreet uitgewerkt", status: "matig", feedback: "Maak differentiatie concreter: verlengde instructie, verrijkingsopdrachten, hulpmiddelen, etc." });
    } else {
        score += 0;
        resultaten.push({ criterium: "Differentiatie is concreet uitgewerkt", status: "onvoldoende", feedback: "Werk uit: Wat bied je zwakke leerlingen? Wat bied je sterke leerlingen?" });
    }

    // Materialen
    if (data.materialen.length > 20) {
        score += 4;
        resultaten.push({ criterium: "Materialen en middelen benoemd", status: "goed", feedback: "Je hebt de benodigde materialen beschreven." });
    } else if (data.materialen.length > 5) {
        score += 2;
        resultaten.push({ criterium: "Materialen en middelen benoemd", status: "matig", feedback: "Som alle benodigde materialen op (werkbladen, digibord, concreet materiaal, etc.)." });
    } else {
        score += 1;
        resultaten.push({ criterium: "Materialen en middelen benoemd", status: "onvoldoende", feedback: "Benoem alle materialen die je nodig hebt voor de les." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function analyseerEvaluatie(data) {
    const resultaten = [];
    let score = 0;
    const maxScore = 12;

    const evaluatieLower = data.evaluatie.toLowerCase();

    // Evaluatie aanwezig
    if (data.evaluatie.length > 30) {
        score += 4;
        resultaten.push({ criterium: "Evaluatiemethode beschreven", status: "goed", feedback: "Je hebt een evaluatiemethode beschreven." });
    } else if (data.evaluatie.length > 10) {
        score += 2;
        resultaten.push({ criterium: "Evaluatiemethode beschreven", status: "matig", feedback: "Beschrijf uitgebreider hoe je evalueert of leerlingen de doelen beheersen." });
    } else {
        score += 0;
        resultaten.push({ criterium: "Evaluatiemethode beschreven", status: "onvoldoende", feedback: "Beschrijf hoe je checkt of leerlingen de leerdoelen hebben behaald." });
    }

    // Evaluatie sluit aan bij leerdoel
    const heeftObservatie = evaluatieLower.includes('observ') || evaluatieLower.includes('kijk') || evaluatieLower.includes('zie');
    const heeftVragen = evaluatieLower.includes('vraag') || evaluatieLower.includes('vragen');
    const heeftToets = evaluatieLower.includes('toets') || evaluatieLower.includes('check') || evaluatieLower.includes('controleer');
    const heeftProduct = evaluatieLower.includes('product') || evaluatieLower.includes('resultaat') || evaluatieLower.includes('werk');

    if ((heeftObservatie || heeftVragen || heeftToets || heeftProduct) && data.evaluatie.length > 40) {
        score += 4;
        resultaten.push({ criterium: "Evaluatie sluit aan bij leerdoelen", status: "goed", feedback: "De evaluatiemethode is passend bij het type leerdoel." });
    } else if (data.evaluatie.length > 20) {
        score += 2;
        resultaten.push({ criterium: "Evaluatie sluit aan bij leerdoelen", status: "matig", feedback: "Koppel de evaluatie expliciet aan de leerdoelen. Hoe weet je dat het doel is bereikt?" });
    } else {
        score += 0;
        resultaten.push({ criterium: "Evaluatie sluit aan bij leerdoelen", status: "onvoldoende", feedback: "Beschrijf een evaluatiemethode die past bij je leerdoelen (observatie, vragen, toets, product)." });
    }

    // Succescriteria
    if (data.successcriteria.length > 30) {
        score += 4;
        resultaten.push({ criterium: "Succescriteria geformuleerd", status: "goed", feedback: "Je hebt succescriteria geformuleerd." });
    } else if (data.successcriteria.length > 0) {
        score += 2;
        resultaten.push({ criterium: "Succescriteria geformuleerd", status: "matig", feedback: "Maak de succescriteria concreter. Wanneer is het doel exact behaald?" });
    } else {
        score += 0;
        resultaten.push({ criterium: "Succescriteria geformuleerd", status: "tip", feedback: "Tip: Formuleer succescriteria om te bepalen wanneer het leerdoel is behaald." });
    }

    return { score, maxScore, resultaten, percentage: Math.round((score / maxScore) * 100) };
}

function berekenTotaalScore(resultaten) {
    let totaalScore = 0;
    let totaalMax = 0;

    for (const categorie of Object.values(resultaten)) {
        totaalScore += categorie.score;
        totaalMax += categorie.maxScore;
    }

    return Math.round((totaalScore / totaalMax) * 100);
}

function toonResultaten(resultaten, totaalScore) {
    // Update score display
    document.getElementById('scoreNumber').textContent = totaalScore;

    const scoreTitle = document.getElementById('scoreTitle');
    const scoreDescription = document.getElementById('scoreDescription');
    const scoreCircle = document.querySelector('.score-circle');

    // Verwijder oude klassen
    scoreCircle.classList.remove('score-excellent', 'score-good', 'score-sufficient', 'score-insufficient');

    if (totaalScore >= 85) {
        scoreTitle.textContent = "Uitstekend!";
        scoreDescription.textContent = "Je lesplan is zeer goed uitgewerkt en voldoet aan de meeste kwaliteitscriteria.";
        scoreCircle.classList.add('score-excellent');
    } else if (totaalScore >= 70) {
        scoreTitle.textContent = "Goed";
        scoreDescription.textContent = "Je lesplan is goed, maar er zijn nog enkele verbeterpunten.";
        scoreCircle.classList.add('score-good');
    } else if (totaalScore >= 55) {
        scoreTitle.textContent = "Voldoende";
        scoreDescription.textContent = "Je lesplan bevat de basis, maar kan op meerdere punten worden verbeterd.";
        scoreCircle.classList.add('score-sufficient');
    } else {
        scoreTitle.textContent = "Onvoldoende";
        scoreDescription.textContent = "Je lesplan heeft nog veel aandacht nodig. Bekijk de feedback per onderdeel.";
        scoreCircle.classList.add('score-insufficient');
    }

    // Bouw feedback categorieën
    const feedbackContainer = document.getElementById('feedbackCategories');
    feedbackContainer.innerHTML = '';

    for (const [key, categorie] of Object.entries(resultaten)) {
        const categorieNaam = analyseCriteria[key].naam;

        const categorieEl = document.createElement('div');
        categorieEl.className = 'feedback-category';

        const headerEl = document.createElement('div');
        headerEl.className = 'category-header';
        headerEl.innerHTML = `
            <h3>${categorieNaam}</h3>
            <span class="category-score ${getScoreClass(categorie.percentage)}">${categorie.percentage}%</span>
        `;

        const itemsEl = document.createElement('div');
        itemsEl.className = 'category-items';

        for (const item of categorie.resultaten) {
            const itemEl = document.createElement('div');
            itemEl.className = `feedback-item status-${item.status}`;
            itemEl.innerHTML = `
                <div class="item-status">${getStatusIcon(item.status)}</div>
                <div class="item-content">
                    <strong>${item.criterium}</strong>
                    <p>${item.feedback}</p>
                </div>
            `;
            itemsEl.appendChild(itemEl);
        }

        categorieEl.appendChild(headerEl);
        categorieEl.appendChild(itemsEl);
        feedbackContainer.appendChild(categorieEl);
    }

    // Toon resultaten sectie
    inputSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

function getScoreClass(percentage) {
    if (percentage >= 85) return 'score-excellent';
    if (percentage >= 70) return 'score-good';
    if (percentage >= 55) return 'score-sufficient';
    return 'score-insufficient';
}

function getStatusIcon(status) {
    switch (status) {
        case 'goed': return '✓';
        case 'matig': return '○';
        case 'onvoldoende': return '✗';
        case 'tip': return '💡';
        default: return '•';
    }
}

function toonFormulier() {
    resultSection.classList.add('hidden');
    inputSection.classList.remove('hidden');
    inputSection.scrollIntoView({ behavior: 'smooth' });
}
