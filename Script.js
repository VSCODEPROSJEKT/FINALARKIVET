const artsnavn = ["Glasselgen", "Tåkefuglen", "Svarteblomsten"];
const valg = [null, null, null];
const introduksjonssetninger = [
  "Jorden har forandret seg.",
  "Havet har steget, kysten har krøpet innover land. Sur nedbør blir vanligere og mange av artene vi kjente, er borte.",
  "Likevel har livet funnet nye veier, og i den forandrede verden har nye arter oppstått.",
  "Du har fått tilgang til et gammelt digitalt arkiv med spor etter tre av dem.",
  "Men arkivet har begrenset plass, og du må velge hva framtiden skal få huske.",
  "Du kan bevare en art i arkivet, slik at mennesker senere kan lære om den, eller slette registreringen og frigjøre plass til andre minner."
];
let gjeldendeIntroduksjon = 0;

function nesteIntroduksjon() {
  if (gjeldendeIntroduksjon < introduksjonssetninger.length - 1) {
    gjeldendeIntroduksjon++;
    document.getElementById("introduksjonstekst").textContent =
      introduksjonssetninger[gjeldendeIntroduksjon];

    if (gjeldendeIntroduksjon === introduksjonssetninger.length - 1) {
      document.getElementById("introduksjonsknapp").textContent = "Gå videre til arkivet";
    }
  } else {
    aapneArkiv();
  }
}

function aapneArkiv() {
  document.querySelector(".introduksjon").hidden = true;
  document.getElementById("arkiv").hidden = false;
}

function toggleLyd() {
  const lyd = document.getElementById("bakgrunnslyd");
  const knapp = document.getElementById("lydknapp");

  if (lyd.paused) {
    lyd.volume = 0.5;
    lyd.play();
    knapp.textContent = "Stopp bakgrunnslyd";
    knapp.setAttribute("aria-pressed", "true");
  } else {
    lyd.pause();
    knapp.textContent = "Start bakgrunnslyd";
    knapp.setAttribute("aria-pressed", "false");
  }
}

function velgArt(artnummer, skalBevares) {
  if (skalBevares && valg[artnummer] !== true) {
    let antallBevarteFraAndreArter = 0;
    for (let i = 0; i < valg.length; i++) {
      if (valg[i] === true) {
        antallBevarteFraAndreArter++;
      }
    }

    if (antallBevarteFraAndreArter >= 1) {
      document.getElementById("melding-" + artnummer).textContent =
        "Arkivet har bare plass til én art. Velg bort den bevarte arten for å frigjøre plassen.";
      return;
    }
  }

  valg[artnummer] = skalBevares;

  const melding = document.getElementById("melding-" + artnummer);
  const status = document.getElementById("status-" + artnummer);
  const kort = status.parentElement;

  if (skalBevares) {
    melding.textContent = artsnavn[artnummer] + " er bevart. Mennesker i framtiden kan lære om den.";
    status.textContent = "Bevart";
    kort.classList.remove("forsvunnet");
    kort.classList.add("bevart");
  } else {
    melding.textContent = "Registreringen av " + artsnavn[artnummer] + " er slettet. En plass er frigjort til et annet minne.";
    status.textContent = "Forsvunnet";
    kort.classList.remove("bevart");
    kort.classList.add("forsvunnet");
  }

  let antallBevarte = 0;
  let alleValgt = true;

  for (let i = 0; i < valg.length; i++) {
    if (valg[i] === true) {
      antallBevarte++;
    } else if (valg[i] === null) {
      alleValgt = false;
    }
  }

  document.getElementById("oppsummering").textContent =
    "Du har valgt å bevare " + antallBevarte + " av 1 art. De to andre må slettes.";

  for (let i = 0; i < valg.length; i++) {
    const bevarKnapp = document.querySelector("#art-" + i + " button");
    bevarKnapp.disabled = antallBevarte >= 1 && valg[i] !== true;
  }

  if (alleValgt) {
    const bevarteListe = document.getElementById("bevarte-liste");
    const slettedeListe = document.getElementById("slettede-liste");
    bevarteListe.textContent = "";
    slettedeListe.textContent = "";

    for (let i = 0; i < valg.length; i++) {
      const punkt = document.createElement("li");
      punkt.textContent = artsnavn[i];
      if (valg[i]) {
        bevarteListe.appendChild(punkt);
      } else {
        slettedeListe.appendChild(punkt);
      }
    }
    document.getElementById("avslutning").hidden = false;
  } else {
    document.getElementById("avslutning").hidden = true;
  }
}

function lagreBeskjed() {
  const tekstfelt = document.getElementById("framtidsbeskjed");
  const beskjed = tekstfelt.value.trim();

  if (beskjed === "") {
    tekstfelt.focus();
    return;
  }

  document.getElementById("beskjedstekst").textContent = beskjed;
  document.getElementById("lagret-beskjed").hidden = false;
  tekstfelt.disabled = true;
  document.querySelector("#avslutning button").hidden = true;
}
