import { useEffect } from "react"
import { scrollToTop } from "../helpers/functions.jsx"

export default function TermsPage() {

  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <div className='terms-page'>
      <div className='max-width-block'>
      <h1 className='clash-font'>
        Allmänna Köpvillkor konsument
      </h1>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Allmänt
          </h4>
          <p>
            Avtal om köp ingås mellan dig som konsument (nedan kallad &quot;kunden&quot;, &quot;du&quot;, &quot;din&quot;) och Fair Play
            Print, organisationsnummer: 559454-9676, Kastaregatan 8, 531 61 Lidköping (”Fair Play Print”
            ”vi”, ”oss” ”vår”)
            <br /><br />
            Följande allmänna köpvillkor (”Köpvillkor”) gäller när du genomför ett köp av produkter
            (”Produkt”) på Fair Play Prints webbshop (”Webbshop”). Genom att godkänna och slutföra ett
            köp i Webbshopen accepterar du dessa Köpvillkor.
            <br /><br />
            Du måste ha fyllt 18 år för att få beställa på Webshopen. 
            <br /><br />
            Du ansvarar för att lämnade personuppgifter är korrekta. Information kring hur Fair Play
            Print hanterar personuppgifter finns <a href="/policy">här</a>.
          </p>
        </div>
        <div>
          <h4>
            Friskrivning
          </h4>
          <p>
            Fair Play Print reserverar sig för eventuella fel i produktbeskrivning eller bilder, felaktiga
            priser, skrivfel, felaktigt lagersaldo eller andra fel på webbshopen. Fair Play Print förbehåller
            sig även rätten att korrigera eventuella fel samt göra ändringar av priser och sortiment över tid.
            Vid eventuell slutförsäljning framgår det senast i bekräftelsemeddelandet som skickas via e-post
            som skickas till av dig angiven e-postadress vid beställning. Om du beställer en felaktigt prissatt
            Produkt kommer Fair Play Print att meddela dig inom skälig tid.
            <br /><br />
            Fair Play Print reserverar sig för att Produkten på Webbshopen i viss mån kan avvika från den
            levererade Produkten. Vidare reserverar sig Fair Play Print för variationsskillnader vid
            beställning av fler Produkter inom ramen för samma order liksom att variationsskillnader
            mellan lagd order och tidigare lagd order/ordrar. Detta utgör inte ett fel. 
            Om du har några frågor om Köpvillkoren, vänligen kontakta Fair Play
            Print på <a href="mailto:support@fairplayprint.se">support@fairplayprint.se</a>
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Beställning
          </h4>
          <p>
            Du lämnar ett bindande anbud genom att klicka på knappen ”betala nu” i kassan på
            Webbshopen. Avtal om köp ingås när du har fått ett bekräftelsemeddelande via e-post från Fair Play
            Print vari framgår att din order är redo att tryckas.
            <br /><br />
            Bekräftelsemeddelandet utgör ett kvitto på beställningen och innehåller ordernummer, beräknat
            leveransdatum samt detaljer avseende beställningen. Du uppmanas läsa igenom och spara detta.
            Om något inte stämmer i bekräftelsemeddelandet ska du kontakta Fair Play
            Print på <a href="mailto:support@fairplayprint.se">support@fairplayprint.se</a>, snaras möjligt.
            <br /><br />
            Beställning på webbshopen medför ett betalningsansvar för Produkterna.
            Rabattkoder anges i kassan innan du slutför ditt köp. Det är inte möjligt att kombinera
            rabattkoder med andra rabatter eller flera rabattkoder.
          </p>
        </div>
        <div>
          <h4>
            Pris
          </h4>
          <p>
            Priser på Webbshopen anges i svenska kronor. Det totala priset är inklusive moms efter att
            eventuella rabatter är avdragna. Priset på Produkten framkommer av bekräftelsemeddelandet.
            <br /><br />
            Även om Fair Play Print försöker säkerställa att alla priser är korrekta kan det dock uppstå fel
            (till exempel på grund av tekniska skäl, såsom nätverksfel, överföringsfel etc.). Beroende på
            när Fair Play Print upptäcker felet kommer Fair Play Print att göra följande:
            <br /><br />
            (i) annullera ordern eller förklara avtalet ogiltigt och meddela dig om detta eller
            <br /><br />
            (ii) ge dig möjlighet att bekräfta beställningen till rätt pris.
            <br /><br />
            <h4>
              Betalning 
            </h4>
            Information om betalningsalternativ framkommer i kassan i slutet av beställningsprocessen. Du
            kan betala dina varor på de olika sätten som presenteras nedan:
            <br /><br />
            Swish
            <br /><br />
            Du som är ansluten till Swish kan betala ditt köp genom Swish. Beloppet dras från ditt konto direkt i
            samband med betalning.
            <br /><br />
            Kortbetalning
            <br /><br />
            Fair Play Print erbjuder säkra kortbetalningar med MasterCard, Visa och American Express i
            samarbete med Shopify Payments (”Shopify”). Kortköpen sker direkt hos Shopify i en säker miljö.
            Shopify ansvarar för att hantera information som erhålls genom tjänsten i enlighet med de krav som
            uppställs för certifiering enligt PCI DSS (Payment Card Industry Data Security Standard) och övriga
            tillämpliga säkerhetsföreskrifter. Ingen kortinformation hanteras eller sparas hos Fair Play Print.
            Pengarna dras direkt från ditt konto i samband med att du godkänner transaktionen.
            <br /><br />
            Klarna Faktura
            <br /><br />
            Betalning ska göras inom 14 dagar till det konto som anges på fakturan. Fakturan skickas med
            e-post när din order har lämnat Fair Play Prints lager. För att beställa med betalning via faktura
            måste du uppge ditt fullständiga personnummer. Leverans mot faktura sker bara till din
            folkbokföringsadress. Vid försenad betalning debiterar Klarna en påminnelseavgift om 60 kr,
            samt dröjsmålsränta om 24 % utöver gällande referensränta.
            <br /><br />
            Klarna Konto
            <br /><br />
            Med Klarna konto kan du välja att delbetala ett visst belopp varje månad. Du väljer själv vilket
            belopp du önskar delbetala varje månad, dock lägst en tjugofjärdedel (1/24) av totalbeloppet
            eller 50 kr inklusive aviavgift. Om du har fler än ett delbetalningsköp hos Klarna sammanställs
            de på en månadsfaktura. Du avslutar din delbetalning genom att sätta in det belopp som återstår
            av betalningen.
            <br /><br />
            Banköverföring via internetbank
            <br /><br />
            Om du är kund hos Handelsbanken, Nordea, SEB eller Swedbank kan du betala direkt från din
            internetbank. I kassan skickas du till din internetbank där du loggar in och godkänner
            transaktionen. Beloppet dras sedan från ditt konto. Fair Play Print kan inte komma åt data eller
            ditt bankkonto.
            <br /><br />
            Direktbetalning via Mobilt BankID
            <br /><br />
            Du kan välja att betala direkt från ditt bankkonto genom direktbetalning med Mobilt BankID.
            Beloppet dras från ditt konto när du har godkänt transaktionen.
            <br /><br />
            Mer information och fullständiga villkor för de olika betalningssätten hittar du på Klarnas
            hemsida: <a href="https://www.klarna.com/se/">www.klarna.se</a>.
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Leverans
          </h4>
          <p>
            Fair PlayPrint levererar varan enligt den information vi har lämnat för den specifika Produkten.
            Produkter som har tillverkats efter dina specifikationer eller som har fått en tydlig personlig prägel
            levereras snarast möjligt efter köpet och under förutsättning att vi har mottagit nödvändig tryckdata
            samt betalning.
            <br /><br />
            Om du inte tar emot en vara inom 10 arbetsdagar eller inte finns tillgänglig för mottagande vid
            avtalad hemleverans debiteras du 199 kronor, denna kostnad avser returfrakt,
            postförskottsavgift samt hanteringsavgift. Detta belopp omfattas inte av moms.
            <br /><br />
            Du ska tillse att den adress och de kontaktuppgifter du uppgav vid beställningstillfället är
            korrekta.
            <br /><br />
            Produkter levereras endast till adresser i Sverige.
          </p>
        </div>
        <div>
          <h4>
            Leveranstid
          </h4>
          <p>
            Produkterna skickas inom 2-5 arbetsdagar från datum för bekräftelsemeddelandet, i detta
            meddelande framgår även beräknad leveranstid. Även om Fair Play Print arbetar för att hålla
            leveranstiden kan den dock förlängas vid specialbeställningar eller när Produkten beställs från
            en leverantörs lager. Fair Play Print kontaktar i sådant fall dig med mer information kring
            leveranstid.
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Transportskador
          </h4>
          <p>
            Du ska vid leverans kontrollera Produkterna för transportskador. Vid en transportskada ska du
            kontakta Fair Play Print på <a href="mailto:support@fairplayprint.se">support@fairplayprint.se</a> inom skälig tid från när du upptäckte eller
            borde upptäckt skadan. För att ärendet ska kunna handläggas på snabbast möjliga sätt ska du
            behålla produktens emballage så att detta kan besiktigas. Beroende på skadans
            omfattning företas omleverans, avhjälpande, ersättning för avhjälpande, prisavdrag eller
            hävning av köpet.
          </p>
        </div>
        <div>
          <h4>
            Tredje parts rättigheter och ansvarsfrihet
          </h4>
          <p>
          Innan du lägger en beställning av profilprodukter bör du säkerställa att du har en rätt att använda den
          ifrågavarande bildfilen eller textfilen. Vid beställning av profilprodukt garanterar du att de bilder och
          texter du skickar för tryck inte gör intrång i tredjemans rättigheter som till exempel dennes
          upphovsrätt och varumärkesrätt.
          <br /><br />
          Vi friskriver oss härmed från alla anspråk från tredjeman och du åtar dig att ersätta oss för eventuella
          skador som vi drabbas av som följd av detta, däribland innefattat eventuella juridiska kostnader.
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Ångerrätt
          </h4>
          <p>
            Du som konsument har alltid 14 dagars ångerrätt enligt lag (2005:59) om distansavtal och avtal
            utanför affärslokaler (”Distansavtalslagen”). Ångerfristen börjar löpa från den dag du tagit emot
            varan. Du har rätt att undersöka Produkten, ångrad Produkt ska emellertid alltid returneras i
            väsentligen oförändrat skick med tillhörande original emballage (för ramar inkluderar detta
            plastförsegling runt ramen samt skyddsplast på båda sidor av plexiglaset). Du ska skicka
            tillbaka Produkten inom 14 dagar från att du meddelat Fair Play Print om utnyttjandet av
            ångerrätten. Du står för eventuell returfrakt vid utnyttjande av ångerrätten.
            <br /><br />
            Om du vill utnyttja ångerrätten ska du använda vårt reklamationsformulär som du hittar <a href="/contact">här</a> inom 14 dagar från mottagandet av Produkten. Du kan också använda konsumentverkets
            standardformulär för att utnyttja ångerrätten. Standardformulärtet hittar du <a href="https://publikationer.konsumentverket.se/kontrakt-och-mallar/angerblankett">här</a> och ifyllt
            formulär kan du maila till <a href="mailto:support@fairplayprint.se">support@fairplayprint.se</a>.
            <br /><br />
            Återbetalning sker efter att Fair Play Print tagit emot och godkänt returen. Återbetalning görs av
            hela ordersumman, dock med avdrag för eventuell returfrakt och värdeminskningsavdrag, inom
            7 arbetsdagar från mottagande av den returnerade Produkten. Du behöver endast stå för
            kostnaderna för en eventuell värdeförsämring av varorna om denna värdeförsämring orsakats av ditt
            agerande.
            <br /><br />
            Produkten ska returneras till:
            <br /><br />
            Exakta Print AB
            <br />
            c/o Fair Play Print AB
            <br />
            Gasverksgatan 1, 531 60 Lidköping
          </p>
        </div>
        <div>
          <h4>
            Begräsning i ångerrätten
          </h4>
          <p>
            Ångerrätten gäller inte Produkter som är specialtillverkade efter dina särskilda anvisningar och
            har en tydlig personlig prägel, till exempel personifierade produkter, som har skräddarsytts särskilt
            åt dig eller har en tydlig personlig prägel efter dina önskemål.
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Reklamation
          </h4>
          <p>
            Som konsument har du rätt att reklamera en Produkt som innehåller fel eller vid dröjsmål i leverans.
            Vid reklamation skall du fylla i reklamationsfomuläret som du hittar <a href="/contact">här</a> och uppge
            ordernummer samt orsak till reklamationen. Fair PlayPrint förbehåller sig rätten att neka en
            reklamation om det visar sig att varan inte är felaktig i enlighet med gällande
            konsumentskyddslagstiftning.
            <br /><br />
            Om vi inte lyckas att åtgärda felet eller leverera en liknande produkt, så återbetalar vi dig för den
            defekta produkten i enlighet med gällande konsumentskyddslagstiftning. Vi står även för returfrakt vid
            godkända reklamationer.
            <br /><br />
            Du har 3 års reklamationsrätt. Reklamation av skador som uppstått i transporten måste anmälas till
            support@fairplayprint.se inom 3 dagar från mottagandet av Produkten.
          </p>
        </div>
        <div>
          <h4>
            Force majeure
          </h4>
          <p>
            Fair Play Print ska undantas från skadeståndsansvar och andra påföljder som är orsakade av
            omständigheter bortom Fair Play Prints kontroll. Exempel på sådana omständigheter är statlig
            intervention, ny/ändrad lagstiftning, krig, bränder, översvämningar, avbrott i arbete, förbud,
            restriktioner, sabotage, dåliga transport- och väderförhållanden, utebliven leverans från leverantörer
            eller att Fair Play Print eller dess samarbetspartners skulle vara utsatta för kriminell verksamhet.
          </p>
        </div>
      </div>
      <div className='terms-content-wrapper'>
        <div>
          <h4>
            Lagval och tvist
          </h4>
          <p>
            Ett klagomål på en vara som har köpts hos oss kan lämnas till
            Allmänna reklamationsnämnden, Box 174, 101 23 Stockholm. Du kan lämna in
            klagomål till Allmänna reklamationsnämnden på <a href="https://arn.se/">www.arn.se</a>. 
            <br /><br />
            Du kan även lämna in klagomål på EU-kommissionens webbplats för
            tvistlösning. Detta är särskilt relevant för konsumenter med hemvist i
            ett annat EU-land. Lämna in ditt klagomål här: <a href="https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home.chooseLanguage">www.ec.europa.eu/odr</a>. När du lämnar in ett klagomål
            ska du ange vår e-postadress: <a href="mailto:support@fairplayprint.se">support@fairplayprint.se</a>
            <br /><br />
            Tvist rörande tolkningen eller tillämpningen av dessa Köpvillkor ska tolkas i enlighet med svensk lag
            och avgöras i allmän domstol.
          </p>
        </div>
        <div>
          <h4>
            Ändringar
          </h4>
          <p>
            Fair Play Print förbehåller sig rätten att när som helst ändra Köpvillkoren, utan att meddela dig
            förväg. De Köpvillkor som du godkänner vid beställning gäller för köpet.
          </p>
        </div>
      </div>
      </div>
    </div>
  )
}
