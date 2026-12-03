// Cazurile jocului: suspecți, probe și aliatul fiecărui nivel.
export const baseCases = [
    {
        title: 'Clopotul de la miezul nopții',
        intro: 'Clopotul a sunat singur, iar cineva a fost văzut lângă turn. Unul dintre cei trei martori minte.',
        evidence: 'Turnul a fost încuiat și sigilat între 21:00 și 21:15. Nimeni nu putea intra sau ieși.',
        ally: {
            name: 'Nadia',
            role: 'Detectiv',
            ability: 'Verifică declarația unui suspect și arată dacă se potrivește cu probele.',
            abilityType: 'verify'
        },
        killerId: 'dorian',
        suspects: [
            { id: 'dorian', name: 'Dorian', role: 'Paznic', statement: 'Am fost în turn la 21:05.', avatar: 'images/dorian.jpg' },
            { id: 'mara', name: 'Mara', role: 'Grădinăreasă', statement: 'Ud grădina lângă fântână la 21:05.', avatar: 'images/mara.jpg' },
            { id: 'toma', name: 'Toma', role: 'Pescar', statement: 'Îmi reparam plasele pe malul râului.', avatar: 'images/toma.jpg' }
        ]
    },
    {
        title: 'Podul ridicat',
        intro: 'O urmă proaspătă duce spre satul vecin. Verifică cine ar fi putut traversa podul.',
        evidence: 'Podul de nord a fost ridicat între 20:30 și 20:50. Nu se putea traversa în acel interval.',
        ally: {
            name: 'Eremia',
            role: 'Arhivist',
            ability: 'Consultă registrele și descoperă un indiciu suplimentar despre caz.',
            abilityType: 'clue'
        },
        extraClue: 'Registrul podului confirmă că mecanismul a fost ridicat înainte ca martorii să ajungă la râu.',
        killerId: 'sorin',
        suspects: [
            { id: 'sorin', name: 'Sorin', role: 'Curier', statement: 'Am traversat podul de nord la 20:40.', avatar: 'images/sorin.png' },
            { id: 'ina', name: 'Ina', role: 'Brutăreasă', statement: 'Am închis brutăria la 20:30.', avatar: 'images/ina.png' },
            { id: 'petru', name: 'Petru', role: 'Fierar', statement: 'Am lucrat în atelier până la 21:00.', avatar: 'images/petru.png' },
            { id: 'lia', name: 'Lia', role: 'Culegătoare', statement: 'Am fost în livadă înainte de apus.', avatar: 'images/lia.png' }
        ]
    },
    {
        title: 'Cuptorul rece',
        intro: 'Cineva spune că a pregătit pâine în timpul dispariției. Un detaliu din bucătărie nu se potrivește.',
        evidence: 'Cuptorul brutăriei a fost stins și sigilat între 19:00 și 19:30. Hornul era rece.',
        ally: {
            name: 'Luca',
            role: 'Alchimist',
            ability: 'Compară două declarații și spune dacă killerul se află printre cei doi suspecți.',
            abilityType: 'pair'
        },
        killerId: 'elena',
        suspects: [
            { id: 'elena', name: 'Elena', role: 'Ajutor de brutar', statement: 'Am copt pâine în cuptor la 19:15.', avatar: 'images/elena.png' },
            { id: 'radu', name: 'Radu', role: 'Căruțaș', statement: 'Îmi hrăneam caii la grajd.', avatar: 'images/radu.png' },
            { id: 'nela', name: 'Nela', role: 'Tămăduitoare', statement: 'Am pregătit leacuri în casa mea.', avatar: 'images/nela.png' },
            { id: 'vasile', name: 'Vasile', role: 'Tâmplar', statement: 'Am dus scânduri la depozit înainte de 19:00.', avatar: 'images/vasile.png' },
            { id: 'dana', name: 'Dana', role: 'Clopotar', statement: 'Am stat în piață până s-a înnoptat.', avatar: 'images/dana.png' }
        ]
    },
    {
        title: 'Camera fără ferestre',
        intro: 'Sigiliul camerei a rămas intact. Totuși, unul dintre suspecți pretinde că a ieșit dinăuntru.',
        evidence: 'Pivnița de piatră nu are ferestre. Ușa a rămas sigilată din exterior până dimineață.',
        ally: {
            name: 'Vera',
            role: 'Oracol',
            ability: 'Poate confirma un suspect inocent și îl scoate din lista celor de bănuit.',
            abilityType: 'clear'
        },
        killerId: 'marcel',
        suspects: [
            { id: 'marcel', name: 'Marcel', role: 'Pivnicer', statement: 'Am ieșit din pivniță pe fereastră după apus.', avatar: 'images/marcel.png' },
            { id: 'sanda', name: 'Sanda', role: 'Țesătoare', statement: 'Am lucrat la războiul de țesut acasă.', avatar: 'images/sanda.png' },
            { id: 'vlad', name: 'Vlad', role: 'Păstor', statement: 'Am adus turma înapoi înainte să se întunece.', avatar: 'images/vlad.png' },
            { id: 'irina', name: 'Irina', role: 'Învățătoare', statement: 'Am închis școala la sfârșitul zilei.', avatar: 'images/irina.png' },
            { id: 'gabi', name: 'Gabi', role: 'Negustor', statement: 'Mi-am numărat marfa în piață.', avatar: 'images/gabi.png' },
            { id: 'teo', name: 'Teo', role: 'Paznic de noapte', statement: 'Am patrulat pe drumul principal.', avatar: 'images/teo.png' }
        ]
    },
    {
        title: 'Cheia criptei',
        intro: 'Cripta a fost găsită deschisă, dar cheia nu a părăsit camera de pază. Cine pretinde contrariul?',
        evidence: 'Cheia criptei a fost încuiată în camera de pază la 22:00 și găsită acolo dimineața. Camera nu a fost deschisă.',
        ally: {
            name: 'Iancu',
            role: 'Martor',
            ability: 'Un martor de încredere garantează că unul dintre suspecți este inocent.',
            abilityType: 'witness'
        },
        killerId: 'octav',
        suspects: [
            { id: 'octav', name: 'Octav', role: 'Arhivar', statement: 'Am folosit cheia ca să intru în criptă la 22:10.', avatar: 'images/octav.png' },
            { id: 'ana', name: 'Ana', role: 'Pictoriță', statement: 'Am terminat portretul în atelier înainte de 22:00.', avatar: 'images/ana.png' },
            { id: 'bora', name: 'Bora', role: 'Crescător de albine', statement: 'Am închis stupii înainte să se întunece.', avatar: 'images/bora.png' },
            { id: 'camil', name: 'Camil', role: 'Ajutor de morar', statement: 'Am curățat moara după ultima măcinare.', avatar: 'images/camil.png' },
            { id: 'daria', name: 'Daria', role: 'Muzicantă', statement: 'Am cântat în han până la închidere.', avatar: 'images/daria.png' },
            { id: 'emil', name: 'Emil', role: 'Grăjdar', statement: 'Am hrănit caii la începutul serii.', avatar: 'images/emil.jpg' },
            { id: 'flora', name: 'Flora', role: 'Cercetașă', statement: 'Am urmărit poteca dinspre pădure.', avatar: 'images/flora.png' }
        ]
    }
];

export const abilityInstructions = {
    verify: 'Selectează un suspect pentru a-i verifica declarația.',
    clue: 'Abilitatea nu cere selectarea unui suspect; apasă butonul pentru un indiciu.',
    pair: 'Selectează exact doi suspecți pentru a-i compara.',
    clear: 'Selectează un suspect; Oracolul poate confirma dacă este inocent.',
    witness: 'Abilitatea nu cere selectarea unui suspect; martorul va confirma un inocent.'
};
