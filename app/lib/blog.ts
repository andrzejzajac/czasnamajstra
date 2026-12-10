import type { StaticImageData } from "next/image";
import { serviceBySlug } from "./services";
// Фото статей — з Unsplash (безкоштовна ліцензія), 1600×1000.
import photoJakPrzygotowacMieszkanie from "../../public/blog/jak-przygotowac-mieszkanie-do-montazu-kuchni.webp";
import photoJakPowiesicTelewizor from "../../public/blog/jak-powiesic-telewizor-na-scianie.webp";
import photoMalowanieMieszkaniaPrzed from "../../public/blog/malowanie-mieszkania-przed-wynajmem.webp";
import photoSzafaNaWymiar from "../../public/blog/szafa-na-wymiar-czy-gotowa.webp";
import photoJakPrzymocowacRegal from "../../public/blog/jak-przymocowac-regal-i-komode-do-sciany.webp";
import photoDrzwiOcierajaLub from "../../public/blog/drzwi-ocieraja-lub-sie-nie-domykaja.webp";
import photoJakPowiesicLustro from "../../public/blog/jak-powiesic-lustro-i-polke-na-plycie-gk.webp";
import photoJakNaprawicPekniecia from "../../public/blog/jak-naprawic-pekniecia-i-dziury-w-scianie.webp";
import photoJakaFarbeWybrac from "../../public/blog/jaka-farbe-wybrac-do-kuchni-lazienki-i-pokoju.webp";

// Статті блогу: блок «Blog» на головній, сторінка /blog і сторінка кожної статті /blog/<slug>.
//   service — slug послуги, до якої стаття (посилання внизу статті)
//   excerpt — 1–2 речення для картки й опису в Google
//   sections — розділи статті: підзаголовок і абзаци
//   photo — своє фото статті (необов'язково): import з public/blog/… і photo: …, alt: "…".
//           Без нього береться фото послуги зі слайдера.
// Нова стаття — просто ще один об'єкт у списку (зверху — найновіша).
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  service: string;
  sections: { heading: string; paragraphs: string[] }[];
  photo?: StaticImageData;
  alt?: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "szafa-na-wymiar-czy-gotowa",
    title: "Szafa na wymiar czy gotowa szafa — co wybrać",
    excerpt:
      "Porównujemy szafę na wymiar i gotową szafę ze sklepu: kiedy która ma więcej sensu i o czym pamiętać przed zakupem.",
    service: "montaz-mebli",
    photo: photoSzafaNaWymiar,
    alt: "Garderoba z białymi szafami i szufladami",
    sections: [
      {
        heading: "Kiedy wystarczy gotowa szafa",
        paragraphs: [
          "Gotowa szafa sprawdza się w pokojach o prostym kształcie, gdzie jest wolna, równa ściana. Jest dostępna od ręki, a jej montaż zwykle zajmuje kilka godzin.",
          "Wiele modeli ma moduły w różnych szerokościach, więc da się je dopasować do ściany z dokładnością do kilkunastu centymetrów.",
        ],
      },
      {
        heading: "Kiedy lepsza jest szafa na wymiar",
        paragraphs: [
          "Szafa na wymiar wykorzystuje całą przestrzeń: wnękę, skos pod dachem, miejsce od podłogi do sufitu. Nie zostają szczeliny, w których zbiera się kurz.",
          "To dobry wybór, gdy ściany są krzywe, sufit jest wysoki albo zależy Ci na konkretnym układzie półek, drążków i szuflad.",
        ],
      },
      {
        heading: "Zmierz dokładnie",
        paragraphs: [
          "Mierz szerokość i wysokość w kilku miejscach — przy podłodze, w połowie i pod sufitem. W starszych budynkach różnice potrafią mieć nawet kilka centymetrów.",
          "Sprawdź, gdzie są gniazdka, włączniki, listwy przypodłogowe i kaloryfery, bo mogą przeszkodzić w ustawieniu korpusów.",
        ],
      },
      {
        heading: "Drzwi przesuwne czy otwierane",
        paragraphs: [
          "Drzwi przesuwne nie zabierają miejsca przed szafą, więc dobrze sprawdzają się w wąskich przedpokojach i małych sypialniach. Otwierane dają dostęp do całego wnętrza naraz.",
        ],
      },
    ],
  },
  {
    slug: "jak-przymocowac-regal-i-komode-do-sciany",
    title: "Jak bezpiecznie przymocować regał i komodę do ściany",
    excerpt:
      "Wysokie meble mogą się przewrócić, zwłaszcza gdy w domu są dzieci. Wyjaśniamy, jak je zabezpieczyć.",
    service: "montaz-mebli",
    photo: photoJakPrzymocowacRegal,
    alt: "Drewniana komoda i półki w jasnym pokoju",
    sections: [
      {
        heading: "Dlaczego to ważne",
        paragraphs: [
          "Regał czy komoda z wysuniętymi szufladami łatwo traci równowagę. Wystarczy, że dziecko się na nią wspina albo ktoś pociągnie za górną półkę.",
          "Dlatego producenci dołączają do wysokich mebli okucia do mocowania do ściany. Warto z nich korzystać, nawet jeśli mebel wydaje się stabilny.",
        ],
      },
      {
        heading: "Dobierz kołki do ściany",
        paragraphs: [
          "Kołki dołączone do mebla nie zawsze pasują do Twojej ściany. Do betonu i cegły używamy zwykłych kołków rozporowych, do płyty g-k — kołków do płyt kartonowo-gipsowych albo mocujemy do profilu.",
          "W ścianach z pustakami przydają się dłuższe kołki, które lepiej trzymają w kruchym materiale.",
        ],
      },
      {
        heading: "Ustaw mebel w poziomie",
        paragraphs: [
          "Przed przykręceniem mebel trzeba wypoziomować. Jeśli podłoga jest nierówna, podkładamy podkładki albo regulujemy nóżki, żeby mebel nie bujał się i nie odchylał od ściany.",
        ],
      },
      {
        heading: "Uważaj na instalacje",
        paragraphs: [
          "Przed wierceniem sprawdzamy ścianę wykrywaczem przewodów i rur. Szczególnie ostrożnie trzeba wiercić w pobliżu gniazdek i włączników, bo przewody zwykle biegną od nich pionowo lub poziomo.",
        ],
      },
    ],
  },
  {
    slug: "drzwi-ocieraja-lub-sie-nie-domykaja",
    title: "Drzwi ocierają lub się nie domykają — co można zrobić",
    excerpt:
      "Najczęstsze przyczyny problemów z drzwiami w mieszkaniu i to, jak je naprawić bez wymiany drzwi.",
    service: "zlota-raczka",
    photo: photoDrzwiOcierajaLub,
    alt: "Białe drzwi wewnętrzne w pustym pokoju",
    sections: [
      {
        heading: "Skąd bierze się problem",
        paragraphs: [
          "Drzwi z czasem opadają pod własnym ciężarem, a zawiasy się luzują. Wtedy skrzydło zaczyna ocierać o próg albo ościeżnicę, a zamek nie trafia w zaczep.",
          "Na drzwi wpływa też wilgotność. Drewniane skrzydło może lekko pęcznieć w sezonie grzewczym i latem zachowywać się inaczej niż zimą.",
        ],
      },
      {
        heading: "Regulacja zawiasów",
        paragraphs: [
          "Wiele współczesnych zawiasów ma śruby regulacyjne. Pozwalają podnieść skrzydło, przesunąć je w bok albo docisnąć do uszczelki — często wystarczy kilka obrotów kluczem imbusowym.",
          "Jeśli zawiasy są stare i wyrobione, lepiej je wymienić niż ciągle regulować.",
        ],
      },
      {
        heading: "Zamek i zaczep",
        paragraphs: [
          "Gdy drzwi się domykają, ale zamek nie zaskakuje, zwykle wystarczy przesunąć zaczep w ościeżnicy o kilka milimetrów.",
          "Ciężko chodząca klamka albo zamek często potrzebuje tylko smarowania lub dokręcenia. Zużyty mechanizm wymieniamy na nowy.",
        ],
      },
      {
        heading: "Kiedy potrzeba więcej pracy",
        paragraphs: [
          "Jeśli ościeżnica jest krzywa albo pękła, sama regulacja nie pomoże. Wtedy ocenimy na miejscu, czy da się ją poprawić, czy lepiej wymienić.",
        ],
      },
    ],
  },
  {
    slug: "jak-powiesic-lustro-i-polke-na-plycie-gk",
    title: "Jak powiesić lustro, półkę lub obraz na ścianie z płyty g-k",
    excerpt:
      "Płyta gipsowo-kartonowa wymaga innych mocowań niż beton. Podpowiadamy, co i jak można na niej powiesić.",
    service: "zlota-raczka",
    photo: photoJakPowiesicLustro,
    alt: "Okrągłe lustro i półki na ścianie w przedpokoju",
    sections: [
      {
        heading: "Jak rozpoznać płytę g-k",
        paragraphs: [
          "Ściana z płyty g-k brzmi głucho, gdy się w nią puka, a wiertło wchodzi w nią bardzo łatwo. Za płytą jest pusta przestrzeń i metalowe profile co kilkadziesiąt centymetrów.",
        ],
      },
      {
        heading: "Lekkie rzeczy",
        paragraphs: [
          "Obrazy, ramki i lekkie dekoracje można powiesić na specjalnych haczykach do płyt g-k albo na małych kołkach do płyt.",
          "Zwykłe kołki rozporowe do betonu w płycie nie trzymają — obracają się w otworze i wypadają.",
        ],
      },
      {
        heading: "Cięższe rzeczy",
        paragraphs: [
          "Do luster, półek i szafek używamy kołków, które rozpierają się za płytą, na przykład metalowych kołków typu molly. Rozkładają obciążenie na większą powierzchnię.",
          "Najmocniejsze mocowanie uzyskujemy, przykręcając do metalowego profilu w ścianie. Profil można znaleźć wykrywaczem albo magnesem.",
        ],
      },
      {
        heading: "Co lepiej przemyśleć",
        paragraphs: [
          "Bardzo ciężkie rzeczy — duże telewizory, wiszące szafki kuchenne, umywalki — wymagają wzmocnienia ściany od środka. Najlepiej zaplanować to jeszcze przed zamknięciem ściany płytą.",
        ],
      },
    ],
  },
  {
    slug: "jak-naprawic-pekniecia-i-dziury-w-scianie",
    title: "Jak naprawić pęknięcia i dziury w ścianie przed malowaniem",
    excerpt:
      "Dziury po kołkach, rysy i odpryski — jak je przygotować, żeby po malowaniu ściana była gładka.",
    service: "remont-kosmetyczny",
    photo: photoJakNaprawicPekniecia,
    alt: "Ręce nakładają masę szpachlową na ścianę",
    sections: [
      {
        heading: "Oczyść ubytki",
        paragraphs: [
          "Z dziur wyjmujemy stare kołki, a luźny tynk i odpryski usuwamy szpachelką. Szpachla nie trzyma się dobrze kruchych krawędzi.",
          "Pył po czyszczeniu trzeba usunąć, a mocno chłonne miejsca zagruntować.",
        ],
      },
      {
        heading: "Małe dziury i rysy",
        paragraphs: [
          "Dziury po gwoździach i drobne rysy wypełniamy gotową masą szpachlową. Po wyschnięciu miejsce szlifujemy drobnym papierem ściernym na gładko.",
          "Rysę warto lekko poszerzyć szpachelką w kształt litery V — wtedy masa lepiej ją wypełnia i rzadziej pęka ponownie.",
        ],
      },
      {
        heading: "Większe ubytki i pęknięcia",
        paragraphs: [
          "Głębokie dziury wypełniamy warstwami, czekając, aż każda wyschnie. Na pęknięcia, które wracają, kładziemy taśmę lub siatkę zbrojącą i dopiero na nią szpachlę.",
          "Pęknięcia, które ciągle się powiększają, mogą świadczyć o problemie z konstrukcją. Wtedy warto skonsultować je ze specjalistą, zanim zaczniemy malować.",
        ],
      },
      {
        heading: "Przed malowaniem",
        paragraphs: [
          "Zaszpachlowane miejsca gruntujemy, żeby farba schła równo i nie było widać plam. Dopiero wtedy malujemy całą ścianę.",
        ],
      },
    ],
  },
  {
    slug: "jaka-farbe-wybrac-do-kuchni-lazienki-i-pokoju",
    title: "Jaką farbę wybrać do kuchni, łazienki i pokoju",
    excerpt:
      "Nie każda farba nadaje się do każdego pomieszczenia. Wyjaśniamy, na co patrzeć przy wyborze.",
    service: "remont-kosmetyczny",
    photo: photoJakaFarbeWybrac,
    alt: "Otwarte puszki z kolorowymi farbami",
    sections: [
      {
        heading: "Pokoje i sypialnie",
        paragraphs: [
          "W pokojach dobrze sprawdzają się farby lateksowe lub akrylowe o matowym albo głęboko matowym wykończeniu. Mat ukrywa drobne nierówności ściany.",
          "Do sufitów są osobne farby sufitowe — mocno białe i matowe, żeby nie było widać smug.",
        ],
      },
      {
        heading: "Kuchnia",
        paragraphs: [
          "W kuchni ściany łatwo się brudzą, dlatego wybieramy farby odporne na szorowanie, zwykle oznaczone jako klasa 1 lub 2 odporności na szorowanie na mokro.",
          "Takie ściany można przetrzeć wilgotną ściereczką bez ryzyka, że farba się zetrze.",
        ],
      },
      {
        heading: "Łazienka",
        paragraphs: [
          "Do łazienki potrzebna jest farba odporna na wilgoć, najlepiej z dodatkiem przeciw pleśni. Ważna jest też dobra wentylacja — bez niej nawet najlepsza farba nie pomoże na długo.",
          "Miejsca bezpośrednio przy prysznicu czy wannie lepiej wyłożyć płytkami niż malować.",
        ],
      },
      {
        heading: "Przedpokój",
        paragraphs: [
          "Przedpokój to miejsce, gdzie ściany najczęściej obijają się torbami i butami. Tu również warto wybrać farbę odporną na szorowanie, w nieco ciemniejszym, praktycznym kolorze.",
        ],
      },
    ],
  },
  {
    slug: "jak-przygotowac-mieszkanie-do-montazu-kuchni",
    title: "Jak przygotować mieszkanie do montażu kuchni",
    excerpt:
      "Kilka rzeczy, które warto zrobić przed przyjazdem montażysty, żeby montaż kuchni poszedł szybko i bez niespodzianek.",
    service: "montaz-mebli",
    photo: photoJakPrzygotowacMieszkanie,
    alt: "Nowoczesna kuchnia z szarymi szafkami i białą wyspą",
    sections: [
      {
        heading: "Sprawdź ściany i podłogę",
        paragraphs: [
          "Szafki górne wiszą na ścianie, więc warto wiedzieć, z czego jest zrobiona: beton, cegła czy płyta g-k. Od tego zależy, jakich kołków i wieszaków użyjemy.",
          "Podłoga pod kuchnią powinna być już skończona. Szafki dolne poziomujemy na nóżkach, ale duże nierówności lepiej wyrównać wcześniej.",
        ],
      },
      {
        heading: "Przygotuj przyłącza",
        paragraphs: [
          "Woda, odpływ i gniazdka powinny być w miejscach z projektu kuchni. Przesuwanie ich po zawieszeniu szafek oznacza demontaż i dodatkowy czas.",
          "Jeśli kuchnia ma płytę indukcyjną albo piekarnik, sprawdź, czy jest do nich osobny obwód elektryczny.",
        ],
      },
      {
        heading: "Zrób miejsce",
        paragraphs: [
          "Meble przyjeżdżają w wielu kartonach. Dobrze, jeśli w pokoju obok jest wolne miejsce na ich rozpakowanie i złożenie korpusów.",
          "Kuchnię najlepiej opróżnić całkowicie — wtedy montaż idzie najszybciej, a sprzęt i naczynia są bezpieczne.",
        ],
      },
      {
        heading: "Miej pod ręką projekt",
        paragraphs: [
          "Projekt lub rysunek z wymiarami bardzo ułatwia pracę. Jeśli go nie masz, wystarczy zdjęcie z zaznaczeniem, gdzie ma stać każda szafka.",
        ],
      },
    ],
  },
  {
    slug: "jak-powiesic-telewizor-na-scianie",
    title: "Jak powiesić telewizor na ścianie: o czym pamiętać",
    excerpt:
      "Wysokość, uchwyt, rodzaj ściany i kable — na co zwrócić uwagę, zanim telewizor zawiśnie na ścianie.",
    service: "zlota-raczka",
    photo: photoJakPowiesicTelewizor,
    alt: "Telewizor zawieszony na ścianie nad drewnianym stolikiem",
    sections: [
      {
        heading: "Wybierz wysokość",
        paragraphs: [
          "Najwygodniej, gdy środek ekranu jest mniej więcej na wysokości oczu osoby siedzącej na kanapie. Telewizor powieszony za wysoko męczy kark.",
          "Przed wierceniem warto przykleić na ścianie kartkę lub taśmę w kształcie ekranu i sprawdzić wysokość z miejsca, z którego oglądasz.",
        ],
      },
      {
        heading: "Dobierz uchwyt",
        paragraphs: [
          "Uchwyt musi pasować do rozstawu otworów z tyłu telewizora (standard VESA) i wytrzymać jego wagę. Obie informacje są w instrukcji telewizora.",
          "Uchwyt stały trzyma ekran najbliżej ściany, uchylny pozwala pochylić go w dół, a ruchomy na ramieniu — obrócić w stronę kuchni czy stołu.",
        ],
      },
      {
        heading: "Sprawdź ścianę",
        paragraphs: [
          "Beton i cegła utrzymają praktycznie każdy telewizor. Na płycie g-k trzeba użyć specjalnych kołków albo trafić w profil, a cięższe ekrany wymagają wzmocnienia.",
          "W ścianie mogą biec przewody i rury, dlatego przed wierceniem sprawdzamy miejsce wykrywaczem.",
        ],
      },
      {
        heading: "Pomyśl o kablach",
        paragraphs: [
          "Gniazdko za telewizorem i listwa lub kanał na kable sprawiają, że ściana wygląda porządnie. Warto zdecydować o tym przed montażem uchwytu.",
        ],
      },
    ],
  },
  {
    slug: "malowanie-mieszkania-przed-wynajmem",
    title: "Malowanie mieszkania przed wynajmem: od czego zacząć",
    excerpt:
      "Świeże ściany to najprostszy sposób, żeby mieszkanie lepiej wyglądało na zdjęciach w ogłoszeniu. Podpowiadamy, jak to zaplanować.",
    service: "remont-kosmetyczny",
    photo: photoMalowanieMieszkaniaPrzed,
    alt: "Osoba maluje jasną ścianę wałkiem obok obrazu",
    sections: [
      {
        heading: "Oceń stan ścian",
        paragraphs: [
          "Dziury po kołkach, pęknięcia i odpryski trzeba najpierw zaszpachlować i przeszlifować. Bez tego nawet dobra farba ich nie ukryje.",
          "Plamy z tłuszczu lub zacieki warto pokryć farbą podkładową, żeby nie przebijały przez nową warstwę.",
        ],
      },
      {
        heading: "Wybierz kolor",
        paragraphs: [
          "Do wynajmu najlepiej sprawdzają się jasne, neutralne kolory: biel, złamana biel, jasny szary lub beż. Mieszkanie wydaje się większe, a najemcom łatwiej wyobrazić sobie w nim swoje rzeczy.",
          "Ten sam kolor w całym mieszkaniu ułatwia później poprawki po kolejnych najemcach.",
        ],
      },
      {
        heading: "Zaplanuj czas",
        paragraphs: [
          "Zwykle potrzebne są dwie warstwy farby, a między nimi trzeba poczekać, aż pierwsza wyschnie. Do tego dochodzi czas na szpachlowanie.",
          "Malowanie najlepiej zrobić, zanim mieszkanie zostanie umeblowane, albo przesunąć meble na środek pokoju i dokładnie je zabezpieczyć.",
        ],
      },
      {
        heading: "Zrób zdjęcia po pracy",
        paragraphs: [
          "Świeżo pomalowane, posprzątane mieszkanie to najlepszy moment na zdjęcia do ogłoszenia — w dzień, przy naturalnym świetle.",
        ],
      },
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

// Фото статті: своє або, якщо його немає, фото послуги.
export function articlePhoto(a: Article): { src: StaticImageData; alt: string } {
  if (a.photo) return { src: a.photo, alt: a.alt ?? "" };
  const service = serviceBySlug(a.service)!;
  return { src: service.photo, alt: service.alt };
}
