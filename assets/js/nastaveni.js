/* =========================================================
   WEBSITE SETTINGS · everything that changes lives here.
   ========================================================= */
window.VIR = {
  kontakt: {
    jmeno: "Soňa Veselá",
    telefon: "+420 777 779 189",
    email: "ulicamarina@seznam.cz",
    adresa: "Marina IV 21, 23234 Vir, Croatia"
  },

  /* Currency used to display prices (see kc() in main.js). */
  mena: { locale: "en-IE", kod: "EUR", tisice: "\u00a0" },

  /* UI text used by main.js. Missing here = main.js falls back to Czech, so keep this complete. */
  texty: {
    zavrit: "Close", predchozi: "Previous", dalsi: "Next",
    dny: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    mesice_zkr: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    az: "to",
    sezona: "Season",
    sobota: "Saturday", obsazeno_zavorka: " (booked)",
    tyden_nezname: " · we'll confirm availability", tyden_obsazeno: " · booked", tyden_volno: " · available",
    odjezd_vzdy: "Departure is always on a Saturday.",
    termin_obsazeny_info: "This apartment is already booked for these dates. Please choose another date, another apartment, or a shorter stay.",
    odjezd_v_sobotu: "Departure on Saturday",
    cena_orientacni: " Estimated price:",
    cena_na_dotaz: " Price for these dates on request.",
    obsazenost_chyba_info: " We couldn't load availability right now. We'll confirm whether the dates are available.",
    termin_obsazeny_chyba: "The selected dates for this apartment are already booked. Please choose another date or apartment.",
    host_neurcen: "No preference, please advise",
    odesilame: "Sending your enquiry…",
    poptavka_ok: "Thank you, your enquiry has been sent. We'll reply by email or phone to confirm your dates.",
    poptavka_chyba_html: "<strong>We couldn't send your enquiry right now.</strong> So that it isn't lost, please send it with one click. Your details are already filled in:",
    odeslat_mailem: "Send by email", poslat_whatsapp: "Send via WhatsApp",
    mail_otevren: "We've opened a pre-filled email for you. Just send it.",
    ukazka_data: "sample data", nenacteno: "not loaded",
    obsazenost_selhala: "We couldn't load availability right now. You can still send an enquiry for any date, and we'll confirm whether it's available.",
    kal: {
      volno: "available", mimo: "outside the season", nezname: "couldn't load availability",
      vymena: "changeover day, booked", obsazeno: "booked",
      prijezd: "available in the morning, booked from the afternoon (arrival)",
      odjezd: "booked until the morning (departure), then available"
    },
    mail: {
      nadpis: "Enquiry from apartmentsvir.eu",
      apartman: "Apartment", prijezd: "Arrival", odjezd: "Departure", sobota_zkr: "(Saturday)",
      dospeli: "Adults", deti: "children", vek: "age", mazlicek: "Pet", ano: "yes", ne: "no",
      odvoz: "Airport transfer", jmeno: "Name", email: "Email", telefon: "Phone",
      predmet: "Enquiry", predmet_od: "from"
    }
  },

  /* Connection to Google Calendar (Apps Script web app).
     While empty, the site shows sample availability.
     Expected response format (JSON):
     { "1": [["2027-07-03","2027-07-17"]], "2": [...], "3": [...] }
     Date "od" = arrival day, "do" = departure day (both Saturdays). */
  kalendarUrl: "https://script.google.com/macros/s/AKfycbzV2wZeN2gw8gAXLJjWYGkP4KzOYxuB3aGHFnkGmVn4mHjlIn9dwhsBLk_az_1Un0yo/exec",

  /* Availability straight from Google Calendar (main path, more reliable than the Apps Script).
     Calendars must be public in "Show only free/busy" mode,
     event titles and guest names never reach the website.
     The key is restricted in Google Cloud to this website and to the Google Calendar API only.
     When Google doesn't respond, the site falls back to kalendarUrl above. */
  googleKalendar: {
    klic: "AIzaSyD-aTAmDYk_ZwjFwyjgT7k3e2euj_5kOPU",
    kalendare: {
      1: "02625d01009ef8495c7937152ff5d966c640a7921f7ff8de9f98eac4ef09729d@group.calendar.google.com", // Apartmán 1 Vir
      2: "711ebb261ba7f981c22c560fcad9ac809a7c150c1cfcbc4aebfe405537fe4cb8@group.calendar.google.com", // Apartmán 2 Vir
      3: "48b7d3ca8b70b2d16ee6726fa90cbaf2e68a405c853941ba740317c11ed3aba1@group.calendar.google.com"  // Apartmán 3 Vir
    }
  },

  /* Where the enquiry is sent (Apps Script web app).
     While empty, a pre-filled e-mail opens for the visitor instead. */
  poptavkaUrl: "https://script.google.com/macros/s/AKfycbzV2wZeN2gw8gAXLJjWYGkP4KzOYxuB3aGHFnkGmVn4mHjlIn9dwhsBLk_az_1Un0yo/exec",

  /* Google Analytics 4: measurement ID (G-XXXXXXXXXX).
     Loads only after visitor consent on the cookie bar. Empty = off.
     Same stream as apartmanyvir.cz (one GA4 property measures both domains). */
  ga4Id: "G-0VEQ3HJTXF",

  /* Calendar and enquiry: from the current month to the end of the year below.
     Empty "do" = automatically to the end of next year. */
  rozsah: { do: "" },

  /* Summer year whose weeks the apartment cards show on the homepage */
  letniSezona: 2027,

  /* Prices per week (Saturday to Saturday), EUR. null = on request */
  ceny: {
    1: { cervenZari: 740, cervenecSrpen: 950 },
    2: { cervenZari: 740, cervenecSrpen: 950 },
    3: { cervenZari: 1000, cervenecSrpen: 1200 }
  },

  apartmany: {
    1: { nazev: "Apartment 1", osob: 4, url: "apartman-1" },
    2: { nazev: "Apartment 2", osob: 4, url: "apartman-2" },
    3: { nazev: "Apartment 3", osob: 6, url: "apartman-3" }
  },

  /* SAMPLE AVAILABILITY · preview only, unused once the calendar is connected */
  ukazkoveRezervace: {
    1: [["2027-07-03", "2027-07-17"], ["2027-08-07", "2027-08-21"]],
    2: [["2027-07-10", "2027-07-24"], ["2027-08-14", "2027-08-28"]],
    3: [["2027-06-26", "2027-07-10"], ["2027-07-31", "2027-08-14"]]
  }
};
