
import type { EnergyType } from "./EnergyPark";
import type { EnergyContent } from "./EnergyModal";

type EnergyDataEntry = {
  title: string;
  content: EnergyContent;
};

export const energyData: Record<EnergyType, EnergyDataEntry> = {
  bioenergia: {
    title: "BIOENERGIA",
    content: {
      fogalma: (
        <p>
          A bioenergia a növények, állati hulladékok és egyéb szerves anyagok elégetésével vagy biológiai lebontásával előállított energiaforma. Ez 
          az egyik legrégebbi energiatermelési módszer, amelyet már az emberiség kezdetétől fogva használnak. A bioenergia forrásai közé tartoznak a  
          mezőgazdasági hulladékok, faapríték, trágya, kommunális szerves hulladék és energiaültetvények.
        </p>
      ),
      tipusai: (
        <div>
          <ol className="list-decimal list-inside">
            <li><b>Szilárd bioenergia (biomassza)</b>: Tűzifa, pellet, faapríték vagy egyéb növényi hulladék elégetése hőtermelés céljából.</li>
            <li><b>Folyékony bioenergia (bioüzemanyagok)</b>: </li>
              <ul className="list-disc list-inside">
                <li><i>Bioetanol</i>: Kukoricából, cukornádból vagy egyéb növényi alapanyagokból előállított alkohol, 
                  amelyet benzin helyettesítésére vagy keverésére használnak.</li>
                <li><i>Biodízel</i>: Növényi olajokból és állati zsírokból készült üzemanyag, amely dízelmotorokban alkalmazható.</li>
              </ul>
            <li><b>Gáz halmazállapotú bioenergia (biogáz)</b>: Szerves hulladék anaerob lebontásával keletkező metángáz. A metángáz használható 
              villamos energia termelésére vagy fűtési célokra.</li>
          </ol>
        </div>
      ),
      elonyei: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Megújuló és fenntartható</b> – Az erdők és növények megfelelő kezelése esetén a bioenergia folyamatosan pótolható.</li>
            <li><b>Hulladékhasznosítás</b> – Csökkenti a mezőgazdasági és kommunális hulladékok mennyiségét.</li>
            <li><b>Alacsony szén-dioxid-kibocsátás</b> – A növények fotoszintézis révén megkötik a szén-dioxidot, 
              így az elégetés során keletkező CO<sub>2</sub> mennyisége kisebb, mint a fosszilis tüzelőanyagok esetében.</li>
          </ul>
        </div>
      ),
      hatranyai: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Levegőszennyezés</b> – Az égetés során szállópor, szén-monoxid és egyéb szennyező anyagok keletkezhetnek.</li>
            <li><b>Nagy földterületigény</b> – Az energiaültetvények termesztése versenyhelyzetet teremthet az élelmiszertermeléssel.</li>
            <li><b>Alacsonyabb energiasűrűség</b> – A bioenergia energiatartalma alacsonyabb a fosszilis tüzelőanyagokhoz képest, 
              így nagyobb mennyiség szükséges azonos energiamennyiség előállításához.</li>
          </ul>
        </div>
      ),
    },
  },

  geotermikus: {
    title: "GEOTERMIKUS ENERGIA",
    content: {
      fogalma: (
        <p>
          A geotermikus energia a Föld belső hőjéből származik, amely a bolygó keletkezése óta felhalmozódott hőenergia, illetve 
          a radioaktív bomlás következtében folyamatosan termelődik. Ez az energiaforrás hosszú távon fenntartható, és számos 
          alkalmazási lehetőséget kínál, különösen olyan területeken, ahol a geológiai adottságok kedvezőek 
          (például vulkanikus övezetekben).
        </p>
      ),
      tipusai: (
        <div>
        <p>
          „A villamosenergia termelés technológiáját alapvetően befolyásolja a geotermikus fluidum entalpiája. Hőmérsékletük alapján 
          megkülönböztetünk alacsony, közepes és magas entalpiájú termálvizet.” A Magyar Geotermális Egyesület (MGtE) szerint a 
          geotermikus fluidumokat hőmérsékletük alapján az alábbi kategóriákba sorolják: 
        </p>
          <br />
          
          <ol className="list-decimal list-inside">
            <li><b>Alacsony hőmérsékletű geotermikus energia</b></li>
            <ul className="list-disc list-inside">
              <li>90–125 °C-os termálvizek, amelyeket fűtési célokra vagy fürdőkben használnak.</li>
              <li>Magyarországon is elterjedt, különösen a termálfürdők és mezőgazdasági üvegházak fűtésére.</li>
            </ul>
            <li><b>Közepes hőmérsékletű geotermikus energia</b></li>
            <ul className="list-disc list-inside">
              <li>125–150 °C-os hőmérsékletű forrásokat hőcserélők és turbinák segítségével használnak.</li>
              <li>Ipari és távfűtési rendszerekben alkalmazzák.</li>
            </ul>
            <li><b>Magas hőmérsékletű geotermikus energia</b></li>
              <ul className="list-disc list-inside">
                <li>150–225 °C-os hőmérsékletű vízgőz vagy forró víz felhasználásával villamos energiát termelnek 
                  geotermikus erőművekben.</li>
                <li>Leggyakrabban vulkanikus területeken található meg (pl. Izland, Japán, az USA nyugati államai).</li>
              </ul>
            <li><b>Hőszivattyús rendszerek</b></li>
            <ul className="list-disc list-inside">
              <li>A talajhőmérsékletet (kb. 10–15 °C) hasznosítják fűtési és hűtési célokra hőszivattyúk segítségével.</li>
              <li>Lakossági és ipari létesítmények energiahatékony fűtésére is alkalmas.</li>
            </ul>
          </ol>
        </div>
      ),
      elonyei: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Környezetbarát</b> – Nem termel szén-dioxidot vagy más káros anyagokat.</li>
            <li><b>Folyamatosan elérhető</b> – Nem függ az időjárástól, így állandó energiaforrás.</li>
            <li><b>Hosszú távon gazdaságos</b> – A működési költségek alacsonyak, miután a rendszerek kiépültek.</li>
          </ul>
        </div>
      ),
      hatranyai: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Magas beruházási költségek</b> – A fúrás és az infrastruktúra kiépítése drága.</li>
            <li><b>Földrajzi korlátok</b> – Nem minden régióban elérhető megfelelő hőmérsékletű geotermikus forrás.</li>
            <li><b>Talajsüllyedés és földrengésveszély</b> – A mélyfúrások földtani hatásokat idézhetnek elő.</li>
          </ul>
        </div>
      ),
    },
  },

  napenergia: {
    title: "NAPENERGIA",
    content: {
      fogalma: (
        <p>
          A napenergia a Napból érkező elektromágneses sugárzás formájában elérhető energia, amelyet különféle technológiák 
          segítségével villamos és hőenergiává lehet alakítani. Ez az egyik legnagyobb potenciállal rendelkező megújuló energiaforrás, 
          mivel a Földre érkező napsugárzás mennyisége messze meghaladja az emberiség éves energiaigényét.
        </p>
      ),
      tipusai: (
        <div>
          <ol className="list-decimal list-inside">
            <li><b>Fotovoltaikus (PV) rendszerek</b></li>
            <ul className="list-disc list-inside">
              <li>A napsugárzást közvetlenül villamos energiává alakítják félvezető anyagokat tartalmazó napelemek segítségével.</li>
              <li>Legelterjedtebb formája a lakossági és ipari napelemes rendszerek.</li>
            </ul>
            <li><b>Napkollektoros rendszerek</b></li>
            <ul className="list-disc list-inside">
              <li>A Nap hőenergiáját használják fel melegvíz előállítására vagy fűtésre.</li>
              <li>Jellemzően háztartásokban, medencék fűtésére vagy távfűtési rendszerekben alkalmazzák.</li>
            </ul>
            <li><b>Naphőerőművek</b></li>
            <ul className="list-disc list-inside">
              <li>A napenergiát tükrök segítségével koncentrálják egy központi pontba, ahol hőenergiává alakul, majd ezt turbinák 
                hajtására használják.</li>
              <li>Elsősorban nagy léptékű, közüzemi villamosenergia-termelésre alkalmas technológia.</li>
            </ul>
          </ol>
        </div>
      ),
      elonyei: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Korlátlan és ingyenes energiaforrás</b> – A Napból érkező energia gyakorlatilag végtelen, és 
              használata nem jár közvetlen költségekkel.</li>
            <li><b>Környezetbarát</b> – Nem bocsát ki szén-dioxidot vagy más szennyező anyagot működés közben.</li>
            <li><b>Decentralizált energiaellátás</b> – Lakossági rendszerek révén csökkenthető az energiahálózattól való függés.</li>
          </ul>
        </div>
      ),
      hatranyai: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Időjárás- és napszakfüggő termelés</b> – Az energiatermelés csak napsütéses időben lehetséges, 
            éjszaka és felhős időben korlátozott.</li>
            <li><b>Energiatárolási igény</b> – A termelés és fogyasztás időbeli eltérése miatt akkumulátorokra vagy 
            hálózati kiegyenlítésre van szükség.</li>
            <li><b>Magas kezdeti beruházási költség</b> – Bár hosszú távon megtérül, a napelemes rendszerek telepítése jelentős
            kiadással járhat.</li>
          </ul>
        </div>
      ),
    },
  },

  szelenergia: {
    title: "SZÉLENERGIA",
    content: {
      fogalma: (
        <p>
          A szélenergia a légmozgások — vagyis a szél — mozgási energiáját hasznosítja. A szelet a Föld légkörének felmelegedése, 
          a felszín különböző hőkapacitása és a Föld forgása idézi elő — vagyis a Napból származó energia közvetett formája. 
          A szélenergia átalakítása villamos energiává szélturbinák segítségével történik.
        </p>
      ),
      tipusai: (
        <div>
        <p>
          A szélturbinák a szél mozgási energiáját mechanikai energiává, majd generátor segítségével villamos energiává alakítják. 
          A lapátokat a szél megforgatja, ez meghajtja a generátort, ami áramot termel. A turbinák lehetnek:
        </p>
          <br />
          <ol className="list-decimal list-inside">
            <li><b>Szárazföldi szélerőművek:</b> általában mezőgazdasági területeken, dombokon vagy síkságokon telepítik őket.</li>
            <li><b>Tengeri szélerőművek</b>: a tengerbe telepített turbinák, ahol a szél egyenletesebb és erősebb, így nagyobb hatékonyság érhető el.</li>
          </ol>
        </div>
      ),
      elonyei: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Megújuló és tiszta energiaforrás</b> – A szélenergia termelése során nincs szén-dioxid-kibocsátás vagy légszennyezés.</li>
            <li><b>Alacsony üzemeltetési költségek</b> – A telepítés után a karbantartási költségek viszonylag alacsonyak.</li>
            <li><b>Gyors technológiai fejlődés</b> – A szélturbinák egyre hatékonyabbak és gazdaságosabbak.</li>
          </ul>
        </div>
      ),
      hatranyai: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Időjárás- és helyfüggő termelés</b> – A szél nem fúj mindig, így az áramtermelés ingadozó.</li>
            <li><b>Tájképi és zajterhelés</b> – A turbinák látványa és zaja egyes területeken vitákat vált ki, különösen lakóövezetek közelében.</li>
            <li><b>Veszély a madárvilágra</b> – Bizonyos esetekben a turbinák madarakra és denevérekre veszélyesek lehetnek.</li>
          </ul>
        </div>
      ),
    },
  },

  vizenergia: {
    title: "VÍZENERGIA",
    content: {
      fogalma: (
        <p>
          A vízenergia a Föld egyik legősibb és legmegbízhatóbb megújuló energiaforrása, amely a víz mozgási energiáját alakítja át 
          villamos energiává vagy mechanikai munkává. Az energiatermelés alapja a víz körforgása, amelyet a Nap hajt: a víz elpárolog, 
          felhőkké alakul, majd csapadék formájában visszakerül a felszínre, ahol folyókba, tavakba és tengerekbe áramlik.
        </p>
      ),
      tipusai: (
        <div>
        <p>
          A vízenergia többféle módon hasznosítható, attól függően, hogy milyen víztömegek mozgását használjuk ki:
        </p>
          <ol className="list-decimal list-inside">
            <li><b>Folyóvízi erőművek</b>: A folyók természetes áramlását kihasználva termelnek villamos energiát. 
            Ezek lehetnek kisebb méretűek (például kis vízerőművek), vagy nagyobb duzzasztógátakkal kombinált rendszerek.</li>
            <li><b>Tározós vízerőművek</b>: Egy mesterséges tározó segítségével szabályozható az energiatermelés, így az igényeknek 
            megfelelően növelhető vagy csökkenthető a termelés.</li>
            <li><b>Szivattyús energiatározók</b>: Ezek speciális rendszerek, amelyek a felesleges energiát felhasználva vizet szivattyúznak 
            egy magasabb tározóba, majd amikor szükség van rá, a vizet visszaengedik, és energiát termelnek vele.</li>
            <li><b>Árapály- és hullámenergia</b>: A tengerek és óceánok vízmozgását hasznosítják. Az árapályerőművek a dagály és az apály 
            közötti szintkülönbséget, míg a hullámenergia-rendszerek a tenger hullámainak mozgási energiáját alakítják át villamos energiává.</li>
          </ol>
        </div>
      ),
      elonyei: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Megújuló forrás</b> – Soha nem fogy el, mert a víz természetes körforgásán alapul.</li>
            <li><b>Nincs károsanyag-kibocsátás</b> – A működés közben nem termel szén-dioxidot vagy üvegházhatású gázokat.</li>
            <li><b>Rugalmasság</b> – A vízerőművek gyorsan beindíthatók és a kereslethez igazíthatók.</li>
            <li><b>Alacsony üzemeltetés</b> – Olcsó fenntartás a drága kezdeti építés után.</li>
          </ul>
        </div>
      ),
      hatranyai: (
        <div>
          <ul className="list-disc list-inside">
            <li><b>Magas építési költség</b> – A gátak és erőművek megépítése sok időbe telik és rengeteg pénzbe kerül.</li>
            <li><b>Környezetrombolás</b> – A víztározók elárasztják a környező földeket, és megváltoztatják az élőhelyeket.</li>
            <li><b>Ökológiai akadály</b> – Meggátolja a halak vonulását és elrontja a folyók természetes mozgását.</li>
          </ul>
        </div>
      ),
    },
  },
};
