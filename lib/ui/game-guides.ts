import type { GameType } from '@/lib/schema/common';

interface GameGuide {
  title: string;
  steps: string[];
  example: string;
}

export const GAME_GUIDES: Partial<Record<GameType, GameGuide>> = {
  sudoku: {
    title: 'Cum rezolvi un Sudoku 9×9',
    steps: [
      'Începe cu un rând, o coloană sau un bloc de 3×3 care are multe cifre completate. Notează cifrele care lipsesc.',
      'Pentru o celulă goală, elimină cifrele deja prezente pe rândul, coloana și blocul ei. Dacă rămâne o singură cifră posibilă, completeaz-o.',
      'Dacă o cifră se potrivește într-o singură celulă dintr-un bloc, pune-o acolo chiar dacă acea celulă mai are și alți candidați. Butonul Notițe te ajută să păstrezi candidații în grilă.',
    ],
    example: 'Pe un rând lipsesc 2 și 7. Dacă în coloana primei căsuțe goale există deja 7, acolo intră 2, iar în cealaltă căsuță intră 7.',
  },
  rebus: {
    title: 'Cum completezi un rebus',
    steps: [
      'Începe cu o definiție la care răspunsul îți vine imediat. Numără căsuțele din acea direcție ca să verifici lungimea răspunsului.',
      'Citește apoi definițiile care se intersectează cu răspunsul tău. O literă din intersecție îți oferă un punct de pornire pentru fiecare cuvânt nou.',
      'Dacă două răspunsuri nu se potrivesc, recitește definițiile. Verifică dacă soluția trebuie să fie la singular sau plural și dacă ai ales sensul potrivit al cuvântului.',
    ],
    example: 'La definiția „Pasăre care imită vorbirea”, șapte căsuțe pot primi PAPAGAL. Dacă ultimul L se intersectează cu un cuvânt vertical, păstrează-l ca indiciu când citești definiția verticală.',
  },
  nonograma: {
    title: 'Cum citești indiciile unei nonograme',
    steps: [
      'Un număr indică un grup de căsuțe colorate consecutive. Două numere pe același rând indică două grupuri separate de cel puțin o căsuță goală.',
      'Începe cu liniile în care grupurile ocupă aproape tot spațiul. Când mai multe poziții ale unui grup se suprapun, căsuțele comune pot fi colorate sigur.',
      'Verifică fiecare căsuță colorată și pe direcția perpendiculară. Folosește modul de marcare pentru a indica spațiile pe care le-ai dedus ca fiind goale.',
    ],
    example: 'Pe un rând de cinci căsuțe cu indiciile 2 și 2, colorezi primele două și ultimele două. A treia rămâne goală, fiindcă separă grupurile.',
  },
};
