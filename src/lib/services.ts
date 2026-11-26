export type ServiceCard = {
  id: string;
  title: string;
  text: string;
  price?: string;
  order?: string;
  info: string;
  image?: string;
  alt?: string;
};

export const serviceCards: ServiceCard[] = [
  {
    id: "odvoz",
    title: "Odvoz odpadu",
    text: "Zber, odvoz a triedenie komunálneho odpadu v Žarnovici a okolitých obciach.",
    order: "/objednat-sluzbu?sluzba=odvoz",
    info: "/odpady",
    image: "/images/sluzba-zvoz.jpg",
    alt: "Zberové vozidlo MAN Mestského podniku služieb Žarnovica",
  },
  {
    id: "zberny-dvor",
    title: "Zberný dvor",
    text: "Objemný odpad, drobný stavebný odpad, elektroodpad, nebezpečné zložky a záhradný odpad.",
    price: "Drobný stavebný odpad 0,20 €/kg",
    info: "/zberny-dvor",
    image: "/images/zberny-dvor.jpg",
    alt: "Kontajner s objemným odpadom na zbernom dvore",
  },
  {
    id: "zelen",
    title: "Údržba zelene a štiepkovanie",
    text: "Kosenie verejnej zelene a práce mobilným štiepkovačom v Žarnovici a okolí.",
    price: "Štiepkovanie od 50 € s DPH za začatú hodinu",
    order: "/objednat-sluzbu?sluzba=stiepkovanie",
    info: "/oznamy/praca-stiepkovacom",
    image: "/images/sluzba-kosenie.jpg",
    alt: "Pracovník podniku kosí verejnú zeleň kosačkou",
  },
  {
    id: "zima",
    title: "Zimná údržba",
    text: "Údržba miestnych komunikácií a chodníkov podľa operačného plánu na sezónu 2026/2027.",
    info: "/oznamy/operacny-plan-zimnej-udrzby-2026-2027",
  },
  {
    id: "hroby",
    title: "Starostlivosť o hroby",
    text: "Čistenie, úprava a priebežná starostlivosť o hrobové miesto.",
    price: "Od 20 € do 50 € podľa rozsahu",
    order: "/objednat-sluzbu?sluzba=hroby",
    info: "/oznamy/starostlivost-o-hroby",
  },
  {
    id: "doprava",
    title: "Doprava a prenájom techniky",
    text: "Nákladná doprava a prenájom techniky podľa voľných kapacít a cenníka.",
    order: "/objednat-sluzbu?sluzba=doprava",
    info: "/cennik",
    image: "/images/sluzba-technika.jpg",
    alt: "Štiepkovač a nákladné vozidlo na dvore podniku",
  },
  {
    id: "sprava",
    title: "Správa cintorínov, trhoviska a športového areálu",
    text: "Pohrebiská v Žarnovici a Revištskom Podzámčí, mestské trhovisko a športový areál.",
    info: "/o-nas#sprava",
  },
];

export const homeServices = serviceCards.filter((item) =>
  ["odvoz", "zelen", "doprava"].includes(item.id),
);
