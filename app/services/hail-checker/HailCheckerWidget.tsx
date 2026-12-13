"use client";

import { useEffect, useRef } from "react";

export default function HailCheckerWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let destroyed = false;
    let mapInstance: any = null;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const ensureLeafletCss = () => {
      if (document.getElementById("mhc-leaflet-css")) return;
      const link = document.createElement("link");
      link.id = "mhc-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    };

    const loadLeafletJs = (): Promise<any> => {
      if ((window as any).L) {
        return Promise.resolve((window as any).L);
      }
      return new Promise((resolve, reject) => {
        const existing = document.getElementById("mhc-leaflet-js") as HTMLScriptElement | null;
        if (existing) {
          existing.addEventListener("load", () => resolve((window as any).L));
          existing.addEventListener("error", reject);
          return;
        }
        const script = document.createElement("script");
        script.id = "mhc-leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        script.onload = () => resolve((window as any).L);
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    ensureLeafletCss();

    loadLeafletJs()
      .then((L) => {
        if (destroyed || !L) return;

        // Exact storm dataset verbatim
        // prettier-ignore
        var H=[[210106,100,"7 NE MILANO",30.76,-96.75],[210316,200,"BROWNWOOD",31.71,-98.99],[210322,100,"5 SSW SAN SABA",31.13,-98.75],[210322,150,"14 SSE EVANT",31.29,-98.06],[210322,150,"12 S EVANT",31.3,-98.17],[210322,300,"5 NNW BURNET",30.83,-98.26],[210322,100,"3 SSE CLIFTON",31.74,-97.56],[210322,175,"BERTRAM",30.74,-98.05],[210322,100,"4 NNW KERRVILLE",30.1,-99.16],[210322,175,"4 SSW TWIN SISTERS",29.95,-98.42],[210322,100,"1 E BOERNE",29.79,-98.71],[210322,175,"3 NW CANYON LAKE",29.9,-98.3],[210322,200,"7 NNE NEW BRAUNFELS",29.79,-98.07],[210322,100,"SAN MARCOS",29.89,-97.94],[210322,100,"4 SW SEA WORLD",29.43,-98.75],[210322,150,"2 NNW MARTINDALE",29.86,-97.86],[210322,100,"1 W MOULTON",29.57,-97.17],[210324,175,"SKEETERVILLE",31.36,-98.96],[210324,175,"1 NW GOLDTHWAITE",31.46,-98.58],[210324,100,"HAMILTON",31.7,-98.13],[210324,200,"4 NE AUSTIN",30.32,-97.69],[210412,275,"2 SW VOCA",30.99,-99.2],[210412,175,"3 W FREDONIA",30.93,-99.16],[210412,175,"7 W VALLEY SPRING",30.85,-98.93],[210412,300,"7 W LLANO",30.75,-98.79],[210412,175,"2 SE LLANO",30.73,-98.65],[210408,100,"CRANFILLS GAP",31.77,-97.83],[210408,100,"3 NNW CRAWFORD",31.58,-97.46],[210408,200,"2 ENE MCGREGOR",31.47,-97.35],[210408,150,"MOODY",31.31,-97.36],[210408,150,"4 E TROY",31.2,-97.23],[210408,100,"5 NNW LOTT",31.28,-97.06],[210408,200,"8 W ROSEBUD",31.06,-97.1],[210408,125,"HEARNE",30.88,-96.6],[210408,125,"2 SSW LAKE BRYAN",30.7,-96.49],[210415,275,"1 S LOYAL VALLEY",30.56,-99.01],[210415,100,"4 E CHEROKEE",30.98,-98.64],[210415,250,"BURNET",30.76,-98.23],[210415,275,"BERTRAM",30.75,-98.05],[210415,200,"1 ESE LEANDER",30.56,-97.84],[210415,200,"2 NW WINDEMERE",30.48,-97.68],[210415,200,"3 ENE PFLUGERVILLE",30.46,-97.58],[210415,250,"3 NNE PFLUGERVILLE",30.48,-97.61],[210415,175,"1 E ELGIN",30.35,-97.36],[210428,150,"3 NNW LACKLAND AFB",29.42,-98.65],[210428,175,"3 NW SEA WORLD",29.48,-98.73],[210428,100,"4 S HELOTES",29.52,-98.69],[210428,175,"6 NW NEW BRAUNFELS",29.77,-98.19],[210428,200,"1 WSW SAN MARCOS",29.88,-97.96],[210428,100,"3 SSW KYLE",29.95,-97.89],[210428,150,"1 SSE KERRVILLE",30.04,-99.13],[210423,100,"MCGREGOR",31.45,-97.38],[210423,100,"4 NNW LAMPASAS",31.11,-98.2],[210423,100,"3 NW SAN ANTONIO",29.45,-98.53],[210503,150,"6 WSW SEA WORLD",29.42,-98.78],[210503,200,"LAKEHILLS",29.59,-98.94],[210503,100,"3 NNE SEA WORLD",29.5,-98.67],[210503,275,"3 NNE ALBERT & BESSIE K",29.78,-98.81],[210503,300,"2 WSW SAN ANTONIO",29.41,-98.53],[210503,100,"5 SE CONVERSE",29.46,-98.27],[210503,200,"NEW BERLIN",29.46,-98.1],[210503,125,"5 S SEGUIN",29.49,-97.95],[210503,175,"2 WSW TROY",31.18,-97.33],[210503,100,"TEMPLE",31.1,-97.36],[210503,100,"2 ENE SAN MARCOS",29.89,-97.92],[210503,150,"4 ENE SAN MARCOS",29.9,-97.88],[210504,175,"4 SE UHLAND",29.91,-97.75],[210504,150,"5 SSW BASTROP",30.04,-97.33],[210504,125,"1 E SMITHVILLE",30.01,-97.15],[210504,100,"1 SE LOCKHART",29.87,-97.65],[210511,100,"2 S LAGO VISTA",30.43,-97.99],[210510,175,"8 S BROWNWOOD",31.62,-99.03],[210509,100,"5 S AQUILLA",31.79,-97.23],[210509,100,"WEST",31.8,-97.09],[210509,250,"4 E MASON",30.74,-99.17],[210509,150,"7 NNW ENCHANTED ROCK ST",30.58,-98.88],[210509,100,"4 W ENCHANTED ROCK STAT",30.5,-98.89],[210509,250,"2 WSW WILLOW CITY",30.39,-98.73],[210509,250,"RICHLAND SPRINGS",31.27,-98.94],[210509,175,"1 E HYE",30.24,-98.56],[210509,150,"MULLIN",31.56,-98.66],[210517,100,"LAMPASAS",31.07,-98.18],[210518,125,"3 WNW NEW BRAUNFELS",29.72,-98.16],[210518,100,"1 SSE KYLE",29.97,-97.86],[210528,125,"14 WNW EVANT",31.58,-98.35],[210528,100,"9 W GATESVILLE",31.44,-97.89],[210528,175,"2 SW TOW",30.86,-98.5],[210528,100,"6 NNE HYE",30.32,-98.53],[210528,100,"KERRVILLE",30.05,-99.14],[210602,100,"1 WSW CALDWELL",30.52,-96.72],[210614,100,"1 ESE HAMILTON",31.7,-98.11],[210615,100,"2 S BANDERA",29.7,-99.07],[220314,100,"ROSS",31.73,-97.1],[220314,100,"6 NW WIXON VALLEY",30.82,-96.41],[220314,175,"6 ENE FRANKLIN",31.05,-96.4],[220321,100,"BLANCO",30.1,-98.42],[220321,150,"1 NNW CIBOLO",29.59,-98.24],[220321,200,"3 WNW NEW BRAUNFELS",29.72,-98.17],[220321,125,"3 WNW NEW BRAUNFELS",29.72,-98.17],[220321,125,"3 S GERONIMO",29.62,-97.97],[220321,150,"GROESBECK",31.52,-96.53],[220321,100,"BEE CAVE",30.31,-97.96],[220321,125,"1 NNW LOCKHART",29.9,-97.68],[220412,125,"ZEPHYR",31.68,-98.79],[220412,150,"12 W HAMILTON",31.67,-98.33],[220412,125,"ZEPHYR",31.68,-98.79],[220412,150,"13 SSE EVANT",31.29,-98.08],[220412,100,"9 NW HAMILTON",31.8,-98.23],[220412,100,"2 N SHAVANO PARK",29.61,-98.56],[220412,150,"BRIGGS",30.89,-97.93],[220412,200,"5 SE TIMBERWOOD PARK",29.66,-98.42],[220412,100,"ANDICE",30.78,-97.85],[220412,150,"BRIGGS",30.89,-97.93],[220412,550,"1 WNW SALADO",30.96,-97.54],[220412,175,"2 WNW KILLEEN",31.11,-97.75],[220412,300,"4 SSW BELTON",31.02,-97.5],[220412,125,"2 ESE COPPERAS COVE",31.11,-97.87],[220412,100,"3 NW COPPERAS COVE",31.15,-97.93],[220412,225,"4 WSW BELTON",31.06,-97.53],[220412,175,"2 NNW KILLEEN",31.13,-97.73],[220412,175,"3 E TEMPLE",31.09,-97.31],[220412,100,"3 WSW BELTON",31.05,-97.51],[220412,175,"3 SE TEMPLE",31.06,-97.33],[220412,100,"4 NNE SALADO",31.01,-97.49],[220412,200,"4 SSW ROSEBUD",31.02,-97],[220412,175,"7 WSW ROSEBUD",31.05,-97.1],[220412,125,"4 N ROGERS",30.99,-97.22],[220412,250,"5 SW ROSEBUD",31.01,-97.03],[220412,125,"6 SSE ROSEBUD",31,-96.92],[220412,100,"FRANKLIN",31.03,-96.49],[220410,100,"2 WSW SHAVANO PARK",29.57,-98.59],[220410,100,"3 WNW LIVE OAK",29.58,-98.39],[220410,100,"1 NNE SCHERTZ",29.58,-98.26],[220417,175,"3 E CENTER POINT",29.94,-98.98],[220417,100,"COMFORT",29.97,-98.9],[220417,100,"2 S BANDERA",29.7,-99.07],[220417,100,"MICO",29.55,-98.92],[220417,100,"RIO MEDINA",29.44,-98.88],[220430,125,"2 SW HUTTO",30.53,-97.56],[220430,175,"2 SW HUTTO",30.53,-97.56],[220430,100,"4 W COUPLAND",30.47,-97.47],[220501,275,"BROOKESMITH",31.55,-99.12],[220505,100,"9 SW COPPERAS COVE",31.04,-98.02],[220505,100,"3 SSE TEHUACANA",31.71,-96.53],[220505,100,"4 SE ENCHANTED ROCK STA",30.46,-98.78],[220505,150,"4 SE LIBERTY HILL",30.63,-97.87],[220505,200,"3 WSW JOHNSON CITY",30.27,-98.46],[220505,125,"2 NNW MARTINDALE",29.86,-97.86],[220505,100,"3 SW NEW BRAUNFELS",29.67,-98.15],[220504,100,"2 E LAKE MEDINA SHORES",29.64,-98.96],[220514,100,"5 NE CHAPPEL",31.1,-98.51],[220524,175,"BROOKESMITH",31.55,-99.12],[220524,100,"4 SSE BROWNWOOD",31.66,-98.96],[220524,100,"ZEPHYR",31.68,-98.8],[220524,175,"FREDONIA",30.93,-99.11],[220521,150,"8 SSW HAMILTON",31.6,-98.19],[220521,100,"4 E BEVERLY HILLS",31.52,-97.09],[220521,175,"5 SE MEDINA",29.76,-99.19],[220521,100,"5 S JOLLYVILLE",30.37,-97.74],[221024,175,"KILLEEN",31.1,-97.72],[221024,100,"MORGAN'S POINT RESORT",31.15,-97.46],[221111,100,"7 N BRIGGS",30.99,-97.92],[221111,125,"LAMPASAS",31.06,-98.18],[221111,125,"9 SW COPPERAS COVE",31.04,-98.02],[221111,175,"5 NW SALADO",31,-97.6],[221111,200,"1 WSW LITTLE RIVER-ACAD",30.99,-97.37],[221125,125,"2 NW GERONIMO",29.69,-97.99],[221210,100,"5 ENE NEW BERLIN",29.48,-98.02],[230208,150,"10 E LOMETA",31.2,-98.23],[230207,150,"2 NW KINGSLAND",30.68,-98.46],[230301,100,"3 WNW LEON VALLEY",29.52,-98.66],[230301,100,"1 ESE LAKE MEDINA SHORE",29.63,-98.97],[230301,100,"1 S FAIR OAKS RANCH",29.72,-98.64],[230301,100,"2 SE TIMBERWOOD PARK",29.68,-98.45],[230301,175,"5 SSW SMITHSON VALLEY",29.75,-98.37],[230301,100,"8 NNE NEW BRAUNFELS",29.81,-98.08],[230301,175,"5 WSW SAN MARCOS",29.85,-98.01],[230301,100,"9 NE INGRAM",30.18,-99.15],[230301,150,"3 NNE FREDERICKSBURG",30.31,-98.85],[230302,100,"6 ESE WILLOW CITY",30.38,-98.6],[230302,100,"2 N JOHNSON CITY",30.31,-98.41],[230302,100,"CONVERSE",29.51,-98.31],[230309,100,"5 W WACO",31.56,-97.27],[230316,100,"3 NE FORT HOOD",31.16,-97.73],[230316,175,"2 WSW FORT HOOD",31.13,-97.8],[230316,100,"6 WSW COPPERAS COVE",31.08,-97.99],[230403,150,"10 N COPPERAS COVE",31.26,-97.91],[230402,175,"3 E BELTON",31.07,-97.42],[230402,150,"ROGERS",30.93,-97.23],[230405,125,"MARTINDALE",29.84,-97.84],[230405,125,"SEGUIN",29.57,-97.96],[230415,100,"5 WNW CISTERN",29.84,-97.29],[230415,150,"4 N MULDOON",29.87,-97.07],[230415,150,"4 ESE MULDOON",29.79,-97.02],[230415,175,"3 WSW MOULTON",29.56,-97.2],[230425,100,"BASTROP",30.11,-97.31],[230425,100,"1 W BRENHAM",30.16,-96.41],[230421,100,"4 W WILLOW CITY",30.41,-98.77],[230422,100,"5 W CHEROKEE",30.98,-98.79],[230422,100,"2 SSE CHEROKEE",30.95,-98.7],[230422,150,"4 WSW VALLEY SPRING",30.84,-98.88],[230422,200,"6 WNW LOYAL VALLEY",30.6,-99.11],[230422,200,"5 S LOYAL VALLEY",30.51,-99.01],[230422,200,"8 WSW CRABAPPLE",30.4,-98.97],[230422,200,"7 NW FREDERICKSBURG",30.36,-98.94],[230422,175,"4 NNE FREDERICKSBURG",30.32,-98.85],[230426,175,"3 WNW VALLEY MILLS",31.68,-97.52],[230426,400,"1 ESE VALLEY MILLS",31.66,-97.46],[230426,100,"1 SW INDIAN CREEK",31.51,-98.99],[230426,400,"4 NNW WACO",31.62,-97.2],[230426,450,"2 S BELLMEAD",31.57,-97.09],[230426,150,"MART",31.54,-96.82],[230426,175,"4 W GROESBECK",31.53,-96.59],[230426,175,"5 SSW EVANT",31.41,-98.18],[230426,175,"DRIPPING SPRINGS",30.19,-98.09],[230426,175,"3 NE TEMPLE",31.14,-97.33],[230426,175,"4 S LOYAL VALLEY",30.52,-99.01],[230426,100,"2 N LIBERTY HILL",30.7,-97.92],[230420,150,"10 WSW HAMILTON",31.64,-98.27],[230420,200,"GATESVILLE",31.44,-97.74],[230420,125,"1 NNE FORT GATES",31.42,-97.7],[230420,100,"3 SW LEANDER",30.53,-97.89],[230420,200,"4 NNW OGLESBY",31.47,-97.54],[230420,175,"2 SSE CRAWFORD",31.5,-97.43],[230420,100,"8 SE FORT GATES",31.31,-97.63],[230420,100,"1 SE KERRVILLE-SCHREINE",29.99,-99.12],[230420,100,"BRUCEVILLE-EDDY",31.31,-97.25],[230420,100,"9 W OLD TUNNEL STATE PA",30.09,-98.98],[230420,125,"3 SSW FORT HOOD",31.1,-97.79],[230420,150,"1 SSW FREDERICKSBURG",30.26,-98.87],[230420,100,"1 E WILLOW CITY",30.4,-98.69],[230420,100,"BURNET",30.76,-98.24],[230420,100,"HOLLAND",30.88,-97.41],[230420,100,"4 SSE LONGHORN CAVERN S",30.63,-98.32],[230420,100,"1 ESE LEON VALLEY",29.49,-98.6],[230420,150,"5 E LIBERTY HILL",30.67,-97.83],[230420,100,"2 SSE CASTLE HILLS",29.5,-98.51],[230420,100,"8 S HEARNE",30.76,-96.58],[230420,150,"7 NE CALDWELL",30.6,-96.61],[230420,100,"4 WSW UP403",30.65,-96.54],[230420,150,"7 NE CALDWELL",30.6,-96.61],[230420,175,"SMITHVILLE",30.01,-97.16],[230420,200,"5 SE SMITHVILLE",29.96,-97.1],[230420,200,"2 S LA GRANGE",29.89,-96.88],[230420,150,"4 SSE CANYON LAKE",29.83,-98.23],[230420,100,"LEON VALLEY",29.5,-98.62],[230504,200,"7 N MULLIN",31.65,-98.65],[230428,300,"10 WSW HAMILTON",31.64,-98.27],[230428,100,"2 N EVANT",31.5,-98.15],[230428,175,"10 W GATESVILLE",31.44,-97.9],[230428,100,"1 SSE FORT GATES",31.39,-97.7],[230428,100,"LAMPASAS",31.07,-98.18],[230428,100,"1 WNW COPPERAS COVE",31.12,-97.92],[230428,175,"8 SE FORT GATES",31.31,-97.63],[230428,125,"1 ESE BURNET",30.76,-98.22],[230428,100,"1 NW KINGSLAND",30.66,-98.45],[230428,100,"2 SSE FORT HOOD",31.11,-97.76],[230428,100,"1 NNE GRANITE SHOALS",30.6,-98.38],[230428,100,"8 W ROSEBUD",31.05,-97.1],[230428,175,"10 SE TROY",31.1,-97.17],[230428,125,"1 N LIBERTY HILL",30.68,-97.92],[230428,100,"2 SSE GEORGETOWN",30.61,-97.68],[230428,100,"2 SSW LEANDER",30.53,-97.87],[230428,100,"HOLLAND",30.88,-97.41],[230428,175,"JARRELL",30.83,-97.61],[230428,150,"2 NW WINDEMERE",30.48,-97.68],[230428,150,"3 W GRANGER",30.71,-97.49],[230428,100,"WELLS BRANCH",30.45,-97.68],[230428,100,"3 WSW MANOR",30.34,-97.61],[230428,200,"BANDERA",29.73,-99.07],[230428,100,"COMFORT",29.97,-98.91],[230428,100,"3 S PIPE CREEK",29.68,-98.93],[230428,100,"2 ENE ALBERT & BESSIE K",29.75,-98.81],[230428,175,"GREY FOREST",29.62,-98.68],[230428,100,"1 NNW HOLLYWOOD PARK",29.61,-98.49],[230428,100,"GIDDINGS",30.19,-96.94],[230428,175,"6 NNE GROESBECK",31.59,-96.48],[230428,100,"2 SE SAN ANTONIO",29.4,-98.47],[230505,100,"4 SSE EARLY",31.69,-98.93],[230505,125,"4 SSW HARKEYVILLE",31.16,-98.81],[230505,100,"5 NNE INKS LAKE STATE P",30.8,-98.35],[230505,250,"4 NE INKS LAKE STATE PA",30.77,-98.32],[230505,275,"BURNET",30.76,-98.23],[230505,150,"4 WSW VALLEY SPRING",30.84,-98.88],[230505,100,"LLANO",30.75,-98.68],[230505,125,"1 E LLANO",30.75,-98.67],[230505,100,"3 W BUCHANAN DAM",30.75,-98.47],[230505,100,"5 W SUNRISE BEACH VILLI",30.59,-98.5],[230505,100,"2 W BERTRAM",30.75,-98.1],[230505,125,"4 SSE LONGHORN CAVERN S",30.63,-98.32],[230505,100,"1 NNW LAGO VISTA",30.47,-97.99],[230505,100,"3 E ENCHANTED ROCK STAT",30.5,-98.77],[230508,100,"LA GRANGE",29.91,-96.88],[230508,150,"6 SW LA GRANGE",29.85,-96.96],[230508,100,"3 SE MULDOON",29.78,-97.04],[230508,175,"6 WNW BRIGGS",30.93,-98.02],[230508,125,"9 NNW BERTRAM",30.87,-98.12],[230508,100,"1 ESE LAKE MEDINA SHORE",29.63,-98.97],[230506,175,"2 N BROWNWOOD",31.74,-98.99],[230506,100,"4 SSW BANGS",31.66,-99.15],[230506,300,"5 NE BROOKESMITH",31.59,-99.05],[230506,325,"4 NE BROOKESMITH",31.59,-99.06],[230506,175,"6 SSW BROWNWOOD",31.64,-99.04],[230519,125,"4 E ROCHELLE",31.24,-99.14],[230519,100,"1 S ZEPHYR",31.66,-98.79],[230519,100,"4 SSE CHEROKEE",30.93,-98.69],[230519,200,"VALLEY SPRING",30.86,-98.82],[230519,100,"3 S BROWNWOOD",31.67,-99],[230519,100,"2 SE BROWNWOOD",31.68,-98.96],[230523,150,"10 ENE BUCHANAN LAKE VI",30.94,-98.29],[230523,200,"2 ENE JONESTOWN",30.5,-97.9],[230523,200,"14 SE EVANT",31.34,-97.98],[230523,150,"9 W GATESVILLE",31.45,-97.89],[230603,200,"4 WNW Pontotoc",30.92,-99.04],[230603,150,"3 N Castell",30.74,-98.95],[230608,175,"1 ENE Bulverde",29.74,-98.44],[230608,150,"6 SE Timberwood Park",29.66,-98.4],[230608,100,"Garden Ridge",29.63,-98.3],[230608,125,"1 N Selma",29.59,-98.31],[230608,100,"2 S Temple",31.07,-97.37],[230612,125,"10 E Mason",30.74,-99.06],[230610,175,"Gatesville",31.44,-97.73],[230610,100,"7 E Mart",31.54,-96.72],[230610,100,"4 SW Hearne",30.83,-96.65],[230610,175,"8 WNW Somerville",30.4,-96.65],[230609,175,"5 NNE Dripping Springs",30.25,-98.04],[230616,125,"3 NNE Fredericksburg",30.31,-98.86],[230616,400,"11 SW Fredericksburg",30.18,-99.01],[230616,100,"4 W Fredericksburg",30.28,-98.94],[230616,150,"Ross",31.73,-97.11],[230616,150,"Lampasas",31.06,-98.18],[230616,325,"Lorena",31.38,-97.21],[230616,100,"4 WSW Fredericksburg",30.26,-98.94],[230616,175,"9 N Copperas Cove",31.25,-97.91],[230616,250,"4 WSW Golinda",31.34,-97.14],[230616,200,"1 WSW Buchanan Lake Vil",30.86,-98.46],[230616,175,"5 W Lott",31.2,-97.11],[230616,100,"1 W Burnet",30.76,-98.25],[230616,150,"5 WNW Leander",30.58,-97.93],[230616,125,"3 S Liberty Hill",30.62,-97.91],[230616,175,"2 SSW Cedar Park",30.49,-97.84],[230616,100,"3 SSW Jollyville",30.41,-97.77],[230616,150,"5 NNE Austin",30.34,-97.71],[230615,125,"4 NE Pontotoc",30.96,-98.94],[230615,125,"2 N San Saba",31.23,-98.72],[230615,100,"Tow",30.89,-98.47],[230615,125,"Burnet",30.76,-98.22],[230617,100,"1 NNE Brownwood",31.73,-98.98],[230617,100,"2 N Indian Creek",31.55,-98.98],[230617,350,"5 W Goldthwaite",31.46,-98.65],[230618,100,"8 ESE Harper",30.27,-99.12],[230618,200,"Kerrville",30.05,-99.14],[230618,175,"1 NNE Kerrville-Schrein",30.01,-99.12],[230914,100,"9 NW Columbus",29.8,-96.66],[230924,100,"3 NW Troy",31.22,-97.34],[230924,100,"9 SE DOSS",30.37,-99],[230924,100,"1 NNW FLORENCE",30.85,-97.8],[230924,250,"2 SW GEORGETOWN",30.63,-97.71],[230924,350,"2 NW ROUND ROCK",30.54,-97.69],[230924,300,"2 S PFLUGERVILLE",30.42,-97.62],[230924,400,"1 NW Round Rock",30.53,-97.68],[230924,375,"1 W ROUND ROCK",30.52,-97.69],[230924,175,"5 NNE AUSTIN",30.35,-97.71],[230924,300,"4 N AUSTIN",30.34,-97.74],[230924,250,"4 NE AUSTIN",30.32,-97.7],[230924,250,"5 N AUSTIN",30.34,-97.73],[230924,200,"3 ENE AUSTIN",30.3,-97.7],[230924,150,"Lorena",31.38,-97.21],[240108,300,"6 W Gonzales",29.51,-97.55],[240108,100,"14 S Columbus",29.5,-96.57],[240122,150,"1 SSE Horseshoe Bay",30.54,-98.36],[240211,175,"9 WNW La Grange",29.94,-97.02],[240211,125,"7 SW Round Top",29.99,-96.78],[240210,100,"2 WNW Boerne",29.81,-98.77],[240210,100,"4 ESE Elgin",30.33,-97.31],[240210,125,"Hamilton",31.7,-98.13],[240210,100,"Clifton",31.78,-97.58],[240315,100,"3 WSW Hallettsville",29.43,-96.99],[240327,100,"7 NNE Dripping Springs",30.28,-98.06],[240321,100,"3 NNE Fredericksburg",30.31,-98.85],[240321,250,"2 SE Leon Valley",29.47,-98.59],[240321,100,"1 SE Olmos Park",29.46,-98.47],[240321,100,"6 NNE New Braunfels",29.79,-98.1],[240401,200,"2 W LBJ State Park",30.24,-98.66],[240401,200,"Johnson City",30.27,-98.41],[240401,150,"2 N Bee Cave",30.33,-97.96],[240401,175,"1 SSW Rio Medina",29.43,-98.89],[240401,100,"5 E Rio Medina",29.43,-98.8],[240401,150,"Leon Valley",29.5,-98.62],[240401,100,"2 NE San Marcos",29.9,-97.92],[240409,100,"Bruceville-Eddy",31.3,-97.25],[240409,100,"1 S Granite Shoals",30.57,-98.38],[240409,250,"5 N Austin",30.35,-97.75],[240409,100,"4 W Manor",30.33,-97.62],[240409,225,"Tow",30.88,-98.47],[240409,300,"10 ENE Buchanan Lake Vi",30.94,-98.3],[240409,200,"Loyal Valley",30.58,-99.01],[240409,400,"9 N Burnet",30.89,-98.23],[240409,125,"9 NE Enchanted Rock Sta",30.59,-98.7],[240409,425,"6 WNW Briggs",30.94,-98.01],[240409,150,"5 S Jollyville",30.38,-97.74],[240409,275,"Horseshoe Bay",30.55,-98.36],[240409,275,"3 SE Marble Falls",30.55,-98.24],[240409,100,"1 WNW Elgin",30.36,-97.39],[240409,250,"2 ESE Marble Falls",30.57,-98.24],[240409,125,"3 S Liberty Hill",30.62,-97.91],[240409,150,"4 SW Elgin",30.32,-97.43],[240409,175,"1 WNW Elgin",30.36,-97.39],[240409,275,"Salado",30.95,-97.53],[240409,100,"3 SW Leander",30.53,-97.89],[240409,100,"1 SSE Dripping Springs",30.18,-98.08],[240409,100,"3 S Blanco",30.05,-98.41],[240409,125,"1 WSW Tanglewood Forest",30.16,-97.86],[240409,100,"1 W Little River-Acade",30.99,-97.38],[240409,175,"1 WSW Taylor",30.56,-97.43],[240409,150,"3 ESE Guadalupe River S",29.84,-98.46],[240409,200,"2 W Bastrop",30.12,-97.34],[240409,100,"5 E Rio Medina",29.43,-98.8],[240409,100,"6 WSW Sea World",29.42,-98.78],[240409,100,"3 NW Somerville",30.38,-96.56],[240409,125,"2 WNW Seguin",29.57,-97.99],[240420,200,"3 NW Timberwood Park",29.73,-98.51],[240420,150,"3 WNW New Braunfels",29.72,-98.17],[240420,100,"5 WNW New Braunfels",29.73,-98.2],[240420,100,"4 N Zorn",29.82,-97.94],[240418,225,"14 WNW Evant",31.58,-98.35],[240418,175,"13 ENE Goldthwaite",31.54,-98.38],[240418,150,"7 SSW Mullin",31.47,-98.73],[240418,150,"San Saba",31.2,-98.72],[240418,150,"4 WSW Chappel",31.04,-98.64],[240428,125,"1 N Groesbeck",31.53,-96.53],[240426,125,"8 ESE Chappel",31.02,-98.44],[240426,100,"5 NE Chappel",31.1,-98.51],[240502,100,"3 NW Troy",31.22,-97.34],[240509,125,"3 NE Fredonia",30.96,-99.07],[240509,100,"1 E Riesel",31.48,-96.91],[240509,100,"9 NE Enchanted Rock Sta",30.59,-98.7],[240509,175,"2 WSW Groesbeck",31.51,-96.56],[240509,625,"Johnson City",30.27,-98.41],[240509,275,"2 SSW Henly",30.17,-98.23],[240509,500,"Johnson City",30.28,-98.41],[240509,300,"4 NNW Woodcreek",30.08,-98.13],[240509,100,"7 WSW Salado",30.91,-97.66],[240509,100,"Andice",30.78,-97.85],[240509,125,"Kosse",31.31,-96.63],[240509,300,"4 WNW San Marcos",29.9,-98],[240509,125,"2 NW Serenada",30.72,-97.71],[240509,175,"Taylor",30.57,-97.41],[240509,100,"Lexington",30.42,-97.01],[240509,200,"Giddings",30.18,-96.94],[240511,100,"3 SSW Bangs",31.67,-99.15],[240511,100,"2 N Indian Creek",31.55,-98.98],[240511,175,"1 N Goldthwaite",31.47,-98.57],[240511,150,"10 E Evant",31.47,-97.97],[240511,175,"1 SE Gatesville",31.43,-97.72],[240511,125,"1 SSW Lorena",31.37,-97.22],[240512,100,"2 E Copperas Cove",31.12,-97.87],[240512,100,"Killeen",31.1,-97.72],[240512,150,"7 ESE Lott",31.18,-96.92],[240512,200,"3 SSW Belton",31.03,-97.48],[240512,175,"4 NNE Temple",31.14,-97.33],[240512,100,"Calvert",30.98,-96.67],[240512,100,"Franklin",31.02,-96.49],[240513,100,"2 NW Kerrville",30.07,-99.17],[240510,150,"Cherokee",30.98,-98.71],[240521,250,"Bangs",31.72,-99.13],[240521,150,"Brownwood",31.71,-98.99],[240516,125,"Bandera",29.73,-99.07],[240522,100,"3 S Lake Brownwood",31.78,-99.09],[240522,100,"3 NNW Evant",31.52,-98.16],[240522,150,"Mullin",31.56,-98.66],[240522,150,"1 W Morgan's Point Reso",31.15,-97.47],[240522,100,"2 SW Waco",31.54,-97.2],[240522,175,"9 NNE Rogers",31.05,-97.19],[240523,100,"Skeeterville",31.35,-98.96],[240523,125,"3 E Troy",31.19,-97.26],[240523,200,"5 W Kosse",31.31,-96.72],[240523,175,"Kosse",31.31,-96.63],[240528,250,"6 W Bandera",29.74,-99.17],[240530,125,"2 SE Troy",31.18,-97.28],[240530,200,"1 S Hutto",30.53,-97.54],[240530,300,"Coupland",30.46,-97.39],[240530,400,"1 E Coupland",30.46,-97.38],[240530,125,"3 SSE Brownwood",31.67,-98.97],[240531,100,"2 SE Sisterdale",29.96,-98.7],[240531,275,"2 SE Voca",30.99,-99.15],[240527,125,"5 SW Sunrise Beach Vill",30.55,-98.46],[240527,175,"4 S Goldthwaite",31.4,-98.57],[240524,100,"Hamilton",31.7,-98.12],[240524,100,"6 WSW Clifton",31.76,-97.67],[240526,150,"New Baden",31.05,-96.42],[241104,200,"2 N Twin Sisters",30.03,-98.41],[241224,100,"7 SW Gholson",31.65,-97.33],[241224,125,"3 NE Elgin",30.38,-97.33],[241224,200,"7 NE Caldwell",30.6,-96.61],[241224,125,"Lexington",30.42,-97.01],[241224,100,"2 NW UR089",30.73,-96.43],[241224,100,"Lexington",30.42,-97.01],[241224,275,"5 E Muldoon",29.81,-96.98],[241228,100,"1 SSW Copperas Cove",31.1,-97.91],[241228,100,"7 SW Gholson",31.66,-97.33],[241228,100,"4 WSW Woodway",31.47,-97.3],[250211,100,"Mustang Ridge",30.05,-97.69],[250314,150,"6 S Caldwell",30.44,-96.7],[250314,100,"3 E Lincoln",30.29,-96.91],[250314,100,"3 WNW Paige",30.23,-97.17],[250314,150,"6 SE Caldwell",30.45,-96.66],[250323,275,"2 NW Kerrville",30.07,-99.17],[250323,100,"Kyle",29.99,-97.88],[250323,200,"1 NE Center Point",29.96,-99.02],[250323,200,"Center Point",29.94,-99.04],[250323,100,"8 SSE Coolidge",31.64,-96.62],[250323,100,"1 NNE Bee Cave",30.32,-97.95],[250323,100,"6 NNW Bergheim",29.91,-98.6],[250323,150,"6 S Mexia",31.6,-96.47],[250323,100,"1 NW Bee Cave",30.32,-97.96],[250323,100,"2 SW Boerne",29.77,-98.76],[250323,100,"Holland",30.88,-97.4],[250323,100,"3 W Shavano Park",29.58,-98.6],[250323,125,"4 N Weir",30.74,-97.59],[250323,100,"3 NNW Zorn",29.79,-97.97],[250323,100,"3 NE Fair Oaks Ranch",29.77,-98.6],[250331,175,"5 W Government Canyon S",29.53,-98.84],[250331,200,"Sea World",29.45,-98.7],[250331,125,"2 W Sea World",29.46,-98.73],[250329,100,"3 SSW Hamilton",31.66,-98.14],[250330,125,"7 S Richland Springs",31.17,-98.95],[250330,100,"1 SSE Jarrell",30.81,-97.6],[250330,100,"3 S Bartlett",30.76,-97.44],[250422,250,"5 SSE Georgetown",30.59,-97.65],[250422,150,"3 SW Weir",30.64,-97.63],[250422,125,"5 S Weir",30.61,-97.62],[250422,150,"4 SE Granger",30.68,-97.4],[250422,100,"2 SE Jarrell",30.8,-97.59],[250422,200,"4 SE Bartlett",30.75,-97.38],[250430,100,"8 N Mullin",31.67,-98.67],[250430,250,"Copperas Cove",31.12,-97.9],[250430,125,"Clifton",31.78,-97.58],[250430,150,"7 E Valley Mills",31.65,-97.36],[250430,100,"1 NE Hewitt",31.46,-97.18],[250430,125,"2 S Killeen",31.07,-97.72],[250430,100,"1 SE Woodway",31.48,-97.22],[250430,150,"4 W Andice",30.79,-97.91],[250430,150,"Holland",30.88,-97.4],[250430,100,"2 SE Jarrell",30.8,-97.59],[250430,250,"2 SW Taylor",30.55,-97.43],[250502,100,"4 NNW Waco",31.62,-97.22],[250502,100,"1 W Bellmead",31.6,-97.1],[250502,100,"4 NNE Troy",31.25,-97.28],[250502,100,"Columbus",29.71,-96.55],[250502,100,"6 S Sisterdale",29.89,-98.73],[250502,100,"La Grange",29.91,-96.88],[250502,150,"2 NNE Bulverde",29.76,-98.44],[250502,100,"2 E Timberwood Park",29.7,-98.45],[250502,100,"6 NW Garden Ridge",29.69,-98.37],[250502,100,"New Braunfels",29.71,-98.13],[250502,150,"Marion",29.57,-98.14],[250502,100,"2 SE Seguin",29.55,-97.94],[250502,100,"Cibolo",29.57,-98.23],[250501,125,"1 SW Copperas Cove",31.1,-97.91],[250501,100,"11 N Copperas Cove",31.28,-97.89],[250501,125,"Fort Cavazos",31.15,-97.77],[250501,450,"1 WSW Copperas Cove",31.11,-97.92],[250501,175,"1 SE Copperas Cove",31.11,-97.9],[250501,275,"1 E Buchanan Lake Villa",30.86,-98.43],[250501,100,"1 SE Copperas Cove",31.11,-97.9],[250501,200,"5 NW Franklin",31.07,-96.54],[250501,175,"5 SSE Mason",30.69,-99.2],[250501,250,"3 NNE Buchanan Dam",30.78,-98.39],[250501,100,"4 W Andice",30.79,-97.91],[250501,275,"5 NE Buchanan Dam",30.81,-98.37],[250501,100,"San Saba",31.19,-98.72],[250501,125,"4 N Burnet",30.82,-98.24],[250501,175,"6 SE Lampasas",31.01,-98.12],[250505,100,"Paige",30.21,-97.11],[250505,125,"2 W Paige",30.21,-97.14],[250505,150,"3 WSW Lincoln",30.26,-97.01],[250505,150,"Burton",30.19,-96.6],[250506,100,"Rogers",30.93,-97.23],[250506,125,"4 WNW Andice",30.81,-97.92],[250506,150,"4 SW Flatonia",29.65,-97.16],[250506,150,"Flatonia",29.68,-97.11],[250506,100,"2 S Schulenburg",29.66,-96.9],[250506,175,"Weimar",29.7,-96.78],[250516,150,"4 E Cherokee",30.98,-98.64],[250516,175,"3 W Lometa",31.22,-98.44],[250516,125,"5 S Evant",31.4,-98.15],[250516,100,"Llano",30.74,-98.68],[250516,100,"Cranfills Gap",31.77,-97.83],[250516,175,"10 N Burnet",30.9,-98.24],[250516,100,"6 WSW Bertram",30.7,-98.14],[250516,125,"2 N Liberty Hill",30.69,-97.92],[250516,100,"Bertram",30.74,-98.05],[250516,300,"4 NW Leander",30.6,-97.9],[250516,100,"5 ENE Leander",30.6,-97.8],[250519,150,"Lorena",31.39,-97.21],[250522,175,"7 SSE Llano",30.66,-98.64],[250522,250,"3 W Buchanan Dam",30.75,-98.46],[250522,100,"2 NNW Martindale",29.86,-97.86],[250522,200,"Martindale",29.84,-97.84],[250522,275,"Uhland",29.96,-97.79],[250522,250,"2 W LBJ State Park",30.24,-98.66],[250522,100,"1 ESE Niederwald",30.01,-97.73],[250522,175,"Mustang Ridge",30.06,-97.69],[250522,300,"6 N LBJ State Park",30.33,-98.63],[250522,275,"2 W LBJ State Park",30.24,-98.66],[250522,275,"2 W LBJ State Park",30.24,-98.66],[250522,150,"1 NNE Kerrville-Schrein",30.01,-99.12],[250522,150,"1 NE Kerrville-Schreine",30.02,-99.12],[250526,200,"3 NW Loyal Valley",30.6,-99.05],[250526,300,"3 WNW Fredericksburg",30.28,-98.92],[250526,175,"8 W Old Tunnel State Pa",30.09,-98.96],[250526,250,"Fredericksburg",30.27,-98.87],[250526,275,"1 S Hye",30.23,-98.57],[250526,250,"8 NNW Comfort",30.08,-98.96],[250526,300,"3 WNW Fredericksburg",30.28,-98.92],[250526,100,"3 SSW Waring",29.91,-98.83],[250526,100,"6 S Sisterdale",29.89,-98.73],[250526,300,"2 SSW Government Canyon",29.52,-98.77],[250526,250,"1 ESE San Geronimo",29.62,-98.79],[250526,100,"3 W Shavano Park",29.58,-98.6],[250528,275,"9 NW Evant",31.57,-98.24],[250528,100,"4 NNW San Saba",31.25,-98.73],[250528,275,"5 E San Saba",31.21,-98.63],[250528,150,"5 E Chappel",31.05,-98.49],[250528,200,"3 S Bertram",30.7,-98.06],[250528,100,"4 NW Liberty Hill",30.7,-97.97],[250528,150,"5 WNW Leander",30.58,-97.93],[250528,200,"1 SSW Cedar Park",30.5,-97.84],[250528,100,"1 NNE Winchell",31.49,-99.15],[250528,150,"2 SE Cedar Park",30.5,-97.81],[250528,175,"2 W Cedar Park",30.51,-97.87],[250528,100,"6 N Austin",30.36,-97.72],[250528,125,"Richland Springs",31.27,-98.94],[250528,150,"8 SW San Saba",31.11,-98.81],[250528,100,"7 SE Cherokee",30.89,-98.66],[250528,100,"Kingsland",30.66,-98.44],[250601,125,"5 SSE Groesbeck",31.47,-96.49],[250601,100,"4 S Golinda",31.31,-97.08],[250603,100,"8 SE Fort Gates",31.31,-97.63],[251101,100,"2 ENE Seguin",29.58,-97.94],[251120,175,"Hallsburg",31.55,-96.95],[260310,175,"Camp Verde",29.89,-99.11],[260310,200,"Comfort",29.97,-98.9],[260307,150,"3 S Pipe Creek",29.67,-98.94],[260307,100,"5 W Lake Medina Shores",29.64,-99.07],[260418,100,"3 SSE Clifton",31.74,-97.55],[260418,100,"2 W Brushy Creek",30.51,-97.78],[260418,100,"4 SE Georgetown",30.61,-97.64],[260412,100,"1 NE Fort Gates",31.42,-97.7],[260412,200,"1 W Cherokee",30.98,-98.72],[260415,100,"Brownwood",31.71,-98.99],[260429,150,"4 N Hamilton",31.77,-98.12],[260429,125,"6 NE Groesbeck",31.58,-96.44],[260428,150,"4 WNW Gholson",31.74,-97.29],[260428,175,"1 NE Groesbeck",31.53,-96.52],[260428,150,"1 SE Bellmead",31.59,-97.09],[260428,275,"Hallsburg",31.55,-96.95],[260428,250,"6 SE Riesel",31.42,-96.86],[260430,100,"Sunset Valley",30.23,-97.8],[260430,100,"Belmont",29.52,-97.69],[260430,150,"8 N Hallettsville",29.56,-96.93],[260509,100,"4 E Pflugerville",30.42,-97.56],[260506,175,"7 NNW Loyal Valley",30.68,-99.04],[260506,125,"Llano",30.74,-98.67],[260506,225,"1 SW Llano",30.73,-98.69],[260506,200,"Buchanan Dam",30.75,-98.42],[260506,150,"Inks Lake State Park",30.74,-98.37],[260506,200,"1 S Llano",30.74,-98.68],[260506,275,"2 WNW Willow City",30.41,-98.74],[260506,200,"1 W Willow City",30.4,-98.72],[260506,200,"4 WSW Round Mountain",30.41,-98.4],[260510,275,"4 N Hamilton",31.77,-98.12],[260510,450,"9 WSW Cranfills Gap",31.74,-97.98],[260510,100,"3 N Goldthwaite",31.5,-98.57],[260510,100,"9 W Gatesville",31.45,-97.89],[260510,175,"Richland Springs",31.27,-98.95],[260510,250,"South Mountain",31.44,-97.68],[260510,175,"Cherokee",30.98,-98.71],[260510,125,"Mcgregor",31.45,-97.38],[260510,100,"1 E Llano",30.75,-98.67],[260510,150,"1 SW Buchanan Dam",30.74,-98.43],[260510,100,"Burnet",30.76,-98.22],[260510,100,"5 SSE Florence",30.77,-97.75],[260510,150,"1 ENE Rogers",30.94,-97.21],[260510,125,"1 S Rockdale",30.64,-97.01],[260510,100,"Brenham",30.16,-96.4],[260519,100,"1 NNW Brownwood",31.73,-99],[260519,100,"Granger",30.72,-97.44],[260519,100,"1 S South Mountain",31.43,-97.68],[260519,100,"4 WSW Bartlett",30.76,-97.5],[260519,150,"1 N Enchanted Rock Stat",30.5,-98.82],[260519,150,"1 NNE Enchanted Rock St",30.5,-98.82],[260519,100,"Andice",30.78,-97.85],[260523,100,"4 E Northcrest",31.64,-97.02],[260526,125,"1 SW Fredonia",30.93,-99.12],[260526,100,"1 N Fredericksburg",30.29,-98.87],[260526,200,"2 W LBJ State Park",30.24,-98.66],[260526,100,"5 SE Andice",30.74,-97.78],[260526,150,"1 SW Center Point",29.93,-99.05],[260602,100,"3 SE Buda",30.05,-97.81],[260911,250,"3 SE Converse",29.49,-98.28],[260911,150,"3 ENE Kirby",29.47,-98.34]];
        var UPDATED = "Dec 7, 2026";

        var OFFICE_LAT = 30.4632616;
        var OFFICE_LON = -97.7930389;
        var LOGO_PIN_URL = "https://blog.mccannicalroofing.com/wp-content/uploads/2026/11/cropped-image-3-1-192x192.webp";
        var ARCGIS_BASE = "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer";
        var SEARCH_EXTENT = "-99.2,29.4,-96.4,31.8";
        var RADIUS_MILES = 5;
        var RADIUS_METERS = 8047;

        var formEl = root.querySelector("#mhc-form") as HTMLFormElement;
        var inputEl = root.querySelector("#mhc-input") as HTMLInputElement;
        var submitBtn = root.querySelector("#mhc-submit") as HTMLButtonElement;
        var dropdownEl = root.querySelector("#mhc-dropdown") as HTMLDivElement;
        var statusEl = root.querySelector("#mhc-status") as HTMLDivElement;
        var resultsEl = root.querySelector("#mhc-results") as HTMLDivElement;
        var verdictEl = root.querySelector("#mhc-verdict") as HTMLDivElement;
        var statTotalEl = root.querySelector("#mhc-stat-total") as HTMLDivElement;
        var statRecentEl = root.querySelector("#mhc-stat-recent") as HTMLDivElement;
        var statLargestEl = root.querySelector("#mhc-stat-largest") as HTMLDivElement;
        var tableWrapEl = root.querySelector("#mhc-table-wrap") as HTMLDivElement;
        var tbodyEl = root.querySelector("#mhc-tbody") as HTMLTableSectionElement;
        var mapEl = root.querySelector("#mhc-map") as HTMLDivElement;
        var updatedEl = root.querySelector("#mhc-updated") as HTMLSpanElement;

        if (updatedEl) {
          updatedEl.textContent = UPDATED;
        }

        // Initialize Leaflet map centered on office
        mapInstance = L.map(mapEl, {
          scrollWheelZoom: false,
        }).setView([OFFICE_LAT, OFFICE_LON], 11);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors",
          maxZoom: 18,
        }).addTo(mapInstance);

        var officeIcon = L.icon({
          iconUrl: LOGO_PIN_URL,
          iconSize: [42, 42],
          iconAnchor: [21, 21],
          popupAnchor: [0, -20],
          className: "mhc-logo-pin",
        });

        var officeMarker = L.marker([OFFICE_LAT, OFFICE_LON], { icon: officeIcon })
          .addTo(mapInstance)
          .bindPopup(
            "<strong>McCannical Roofing &amp; Exteriors</strong><br/>13785 Research Blvd Suite 125<br/>Austin, TX 78750"
          );

        var searchLayer = L.layerGroup().addTo(mapInstance);

        // Helpers
        function parseSpcDate(yymmdd: number): Date {
          var str = String(yymmdd).padStart(6, "0");
          var yy = parseInt(str.slice(0, 2), 10);
          var mm = parseInt(str.slice(2, 4), 10) - 1;
          var dd = parseInt(str.slice(4, 6), 10);
          return new Date(2000 + yy, mm, dd);
        }

        function formatSpcDate(yymmdd: number): string {
          var d = parseSpcDate(yymmdd);
          return d.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        }

        function yearsAgo(dateObj: Date): number {
          var refDate = new Date(UPDATED);
          var now = isNaN(refDate.getTime()) ? new Date() : refDate;
          return (now.getTime() - dateObj.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
        }

        function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
          var R = 3958.8;
          var toRad = function (deg: number) {
            return (deg * Math.PI) / 180;
          };
          var dLat = toRad(lat2 - lat1);
          var dLon = toRad(lon2 - lon1);
          var a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) *
              Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) *
              Math.sin(dLon / 2);
          return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        }

        function formatSize(hundredths: number): string {
          return (hundredths / 100).toFixed(2) + '"';
        }

        function sizeLabel(hundredths: number): string {
          if (hundredths >= 275) return "Baseball+";
          if (hundredths >= 200) return "Hen Egg";
          if (hundredths >= 175) return "Golf Ball";
          if (hundredths >= 150) return "Ping Pong";
          if (hundredths >= 125) return "Half Dollar";
          return "Quarter";
        }

        function escapeHtml(str: string): string {
          return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
        }

        // Autocomplete state
        var suggestions: Array<{ text: string; magicKey: string }> = [];
        var activeIndex = -1;

        function closeDropdown() {
          suggestions = [];
          activeIndex = -1;
          dropdownEl.innerHTML = "";
          dropdownEl.style.display = "none";
        }

        function renderDropdown() {
          if (!suggestions.length) {
            closeDropdown();
            return;
          }
          dropdownEl.innerHTML = suggestions
            .map(function (item, idx) {
              var cls = idx === activeIndex ? "mhc-dd-item active" : "mhc-dd-item";
              return (
                '<button type="button" class="' +
                cls +
                '" data-idx="' +
                idx +
                '">' +
                escapeHtml(item.text) +
                "</button>"
              );
            })
            .join("");
          dropdownEl.style.display = "block";
        }

        async function fetchSuggestions(query: string) {
          if (query.trim().length < 3) {
            closeDropdown();
            return;
          }
          try {
            var url =
              ARCGIS_BASE +
              "/suggest?f=json&text=" +
              encodeURIComponent(query) +
              "&searchExtent=" +
              encodeURIComponent(SEARCH_EXTENT) +
              "&countryCode=USA&maxSuggestions=6";
            var res = await fetch(url);
            var data = await res.json();
            if (destroyed) return;
            suggestions = (data.suggestions || []).map(function (s: any) {
              return { text: s.text, magicKey: s.magicKey || "" };
            });
            activeIndex = -1;
            renderDropdown();
          } catch {
            closeDropdown();
          }
        }

        async function geocodeAddress(address: string, magicKey?: string) {
          statusEl.textContent = "Checking NWS hail records...";
          statusEl.className = "mhc-status";
          submitBtn.disabled = true;

          try {
            var url =
              ARCGIS_BASE +
              "/findAddressCandidates?f=json&SingleLine=" +
              encodeURIComponent(address) +
              "&searchExtent=" +
              encodeURIComponent(SEARCH_EXTENT) +
              "&countryCode=USA&maxLocations=1";
            if (magicKey) {
              url += "&magicKey=" + encodeURIComponent(magicKey);
            }
            var res = await fetch(url);
            var data = await res.json();
            if (destroyed) return;

            var cand = data.candidates && data.candidates[0];
            if (!cand || !cand.location) {
              statusEl.textContent =
                "Address not found in Central Texas. Try including city and state.";
              statusEl.className = "mhc-status mhc-err";
              submitBtn.disabled = false;
              return;
            }

            var lat = cand.location.y;
            var lon = cand.location.x;
            var matchedLabel = cand.address || address;
            statusEl.textContent = "Showing NWS SPC hail reports within 5 miles of " + matchedLabel;
            statusEl.className = "mhc-status";
            runHailCheck(lat, lon, matchedLabel);
          } catch {
            statusEl.textContent =
              "Unable to look up that address right now. Please try again.";
            statusEl.className = "mhc-status mhc-err";
          } finally {
            submitBtn.disabled = false;
          }
        }

        function runHailCheck(lat: number, lon: number, label: string) {
          var matches = H.map(function (row) {
            var yymmdd = row[0] as number;
            var size = row[1] as number;
            var town = row[2] as string;
            var rLat = row[3] as number;
            var rLon = row[4] as number;
            var dist = haversineMiles(lat, lon, rLat, rLon);
            var dateObj = parseSpcDate(yymmdd);
            var ageYrs = yearsAgo(dateObj);
            return {
              yymmdd: yymmdd,
              dateObj: dateObj,
              dateStr: formatSpcDate(yymmdd),
              size: size,
              town: town,
              lat: rLat,
              lon: rLon,
              dist: dist,
              isRecent: ageYrs <= 3,
            };
          })
            .filter(function (item) {
              return item.dist <= RADIUS_MILES;
            })
            .sort(function (a, b) {
              return b.yymmdd - a.yymmdd;
            });

          // Stats
          var totalCount = matches.length;
          var recentWithin3Mi = matches.filter(function (m) {
            return m.isRecent && m.dist <= 3;
          });
          var anyWithin3Mi = matches.filter(function (m) {
            return m.dist <= 3;
          });
          var largest = matches.reduce(function (max, m) {
            return m.size > max ? m.size : max;
          }, 0);

          statTotalEl.textContent = String(totalCount);
          statRecentEl.textContent = String(recentWithin3Mi.length);
          statLargestEl.textContent = largest > 0 ? formatSize(largest) : "None";

          // Verdict logic:
          // Hot (v-hot): Hail >= 1.25" or within 1.5 mi in the last 3 years
          // Warm (v-warm): Qualifying hail within 3 miles older than 3 years
          // Ok (v-ok): No large hail within 3 miles in the last 6 years
          var recentHotCandidates = matches.filter(function (m) {
            return m.isRecent && (m.size >= 125 || m.dist <= 1.5);
          });

          if (recentHotCandidates.length > 0) {
            var highlight = recentHotCandidates.reduce(function (best, cur) {
              if (cur.size !== best.size) return cur.size > best.size ? cur : best;
              return cur.dist < best.dist ? cur : best;
            }, recentHotCandidates[0]);

            verdictEl.className = "mhc-verdict v-hot";
            verdictEl.innerHTML =
              '<div class="mhc-v-title">High Hail Activity Detected Near Your Home</div>' +
              '<div class="mhc-v-desc">A <strong>' +
              formatSize(highlight.size) +
              " (" +
              sizeLabel(highlight.size) +
              ")</strong> hail report was recorded <strong>" +
              highlight.dist.toFixed(1) +
              " mi</strong> away on <strong>" +
              highlight.dateStr +
              "</strong>. Even if no leaks are visible yet, hail can bruise shingles and shorten roof life — we recommend scheduling a free 4K drone inspection.</div>";
          } else if (anyWithin3Mi.length > 0) {
            var oldestOrBest = anyWithin3Mi.reduce(function (best, cur) {
              return cur.size > best.size ? cur : best;
            }, anyWithin3Mi[0]);

            verdictEl.className = "mhc-verdict v-warm";
            verdictEl.innerHTML =
              '<div class="mhc-v-title">Past Hail Reported Within 3 Miles</div>' +
              '<div class="mhc-v-desc">Qualifying hail up to <strong>' +
              formatSize(oldestOrBest.size) +
              "</strong> was reported <strong>" +
              oldestOrBest.dist.toFixed(1) +
              " mi</strong> from your home on <strong>" +
              oldestOrBest.dateStr +
              "</strong>. Older hail impacts can leave hidden granule loss or soft spots — consider a complimentary roof checkup.</div>";
          } else {
            verdictEl.className = "mhc-verdict v-ok";
            verdictEl.innerHTML =
              '<div class="mhc-v-title">No Large Hail Reported Within 3 Miles</div>' +
              '<div class="mhc-v-desc">No official NWS Storm Prediction Center hail reports (1.00"+) were recorded within 3 miles of this address over the last 6 years. Localized storms can still occur outside reporting stations.</div>';
          }

          // Update map
          searchLayer.clearLayers();
          if (officeMarker && mapInstance.hasLayer(officeMarker)) {
            mapInstance.removeLayer(officeMarker);
          }

          var radiusCircle = L.circle([lat, lon], {
            radius: RADIUS_METERS,
            color: "#84C441",
            weight: 2,
            fillColor: "#84C441",
            fillOpacity: 0.08,
          }).addTo(searchLayer);

          var homeIcon = L.divIcon({
            className: "mhc-home-pin",
            html: '<div style="width:18px;height:18px;border-radius:50%;background:#84C441;border:3px solid #fff;box-shadow:0 0 0 4px rgba(132,196,65,0.35);"></div>',
            iconSize: [18, 18],
            iconAnchor: [9, 9],
          });

          L.marker([lat, lon], { icon: homeIcon })
            .addTo(searchLayer)
            .bindPopup("<strong>Searched Home</strong><br/>" + escapeHtml(label));

          matches.forEach(function (m) {
            var color = m.isRecent ? "#ef4444" : "#f97316";
            var radiusPx = Math.min(18, Math.max(6, Math.round((m.size / 100) * 5)));
            L.circleMarker([m.lat, m.lon], {
              radius: radiusPx,
              color: color,
              weight: 2,
              fillColor: color,
              fillOpacity: 0.6,
            })
              .addTo(searchLayer)
              .bindPopup(
                "<strong>" +
                  formatSize(m.size) +
                  " Hail (" +
                  sizeLabel(m.size) +
                  ")</strong><br/>Date: " +
                  m.dateStr +
                  "<br/>Distance: " +
                  m.dist.toFixed(1) +
                  " mi<br/>Near: " +
                  escapeHtml(m.town)
              );
          });

          mapInstance.fitBounds(radiusCircle.getBounds(), { padding: [24, 24] });

          // Populate table (up to 40 reports)
          var limited = matches.slice(0, 40);
          if (limited.length > 0) {
            tbodyEl.innerHTML = limited
              .map(function (m) {
                var badgeCls = m.isRecent ? "mhc-badge-hot" : "mhc-badge-warm";
                return (
                  "<tr>" +
                  "<td>" +
                  m.dateStr +
                  "</td>" +
                  '<td><span class="mhc-size-badge ' +
                  badgeCls +
                  '">' +
                  formatSize(m.size) +
                  "</span> <span class='mhc-size-sub'>" +
                  sizeLabel(m.size) +
                  "</span></td>" +
                  "<td>" +
                  m.dist.toFixed(1) +
                  " mi</td>" +
                  "<td>" +
                  escapeHtml(m.town) +
                  "</td>" +
                  "</tr>"
                );
              })
              .join("");
            tableWrapEl.style.display = "block";
          } else {
            tbodyEl.innerHTML = "";
            tableWrapEl.style.display = "none";
          }

          resultsEl.style.display = "block";
        }

        // Event listeners
        var onInput = function () {
          if (debounceTimer) clearTimeout(debounceTimer);
          var val = inputEl.value;
          debounceTimer = setTimeout(function () {
            fetchSuggestions(val);
          }, 280);
        };

        var onKeyDown = function (e: KeyboardEvent) {
          if (dropdownEl.style.display !== "block" || !suggestions.length) {
            if (e.key === "Escape") closeDropdown();
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            activeIndex = (activeIndex + 1) % suggestions.length;
            renderDropdown();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            activeIndex = (activeIndex - 1 + suggestions.length) % suggestions.length;
            renderDropdown();
          } else if (e.key === "Enter") {
            if (activeIndex >= 0 && suggestions[activeIndex]) {
              e.preventDefault();
              var chosen = suggestions[activeIndex];
              inputEl.value = chosen.text;
              closeDropdown();
              geocodeAddress(chosen.text, chosen.magicKey);
            }
          } else if (e.key === "Escape") {
            closeDropdown();
          }
        };

        var onDropdownClick = function (e: MouseEvent) {
          var target = e.target as HTMLElement | null;
          var btn = target?.closest(".mhc-dd-item") as HTMLElement | null;
          if (!btn) return;
          var idx = parseInt(btn.getAttribute("data-idx") || "-1", 10);
          if (idx >= 0 && suggestions[idx]) {
            var chosen = suggestions[idx];
            inputEl.value = chosen.text;
            closeDropdown();
            geocodeAddress(chosen.text, chosen.magicKey);
          }
        };

        var onFormSubmit = function (e: Event) {
          e.preventDefault();
          var val = inputEl.value.trim();
          if (!val) {
            statusEl.textContent = "Please enter a Central Texas street address.";
            statusEl.className = "mhc-status mhc-err";
            return;
          }
          closeDropdown();
          geocodeAddress(val);
        };

        var onDocClick = function (e: MouseEvent) {
          if (!root.contains(e.target as Node)) {
            closeDropdown();
          }
        };

        inputEl.addEventListener("input", onInput);
        inputEl.addEventListener("keydown", onKeyDown);
        dropdownEl.addEventListener("click", onDropdownClick);
        formEl.addEventListener("submit", onFormSubmit);
        document.addEventListener("click", onDocClick);

        return () => {
          inputEl.removeEventListener("input", onInput);
          inputEl.removeEventListener("keydown", onKeyDown);
          dropdownEl.removeEventListener("click", onDropdownClick);
          formEl.removeEventListener("submit", onFormSubmit);
          document.removeEventListener("click", onDocClick);
        };
      })
      .catch(() => {
        if (destroyed) return;
        const statusEl = root.querySelector("#mhc-status");
        if (statusEl) {
          statusEl.textContent = "Unable to load map library. Please refresh the page.";
        }
      });

    return () => {
      destroyed = true;
      if (debounceTimer) clearTimeout(debounceTimer);
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, []);

  return (
    <div ref={containerRef}>
      <style>{`
        #mhc {
          background: #111;
          border: 1px solid #2a2a2a;
          border-top: 4px solid #84C441;
          border-radius: 16px;
          max-width: 900px;
          margin: 0 auto;
          padding: 28px 24px;
          color: #f3f4f6;
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
          box-sizing: border-box;
        }
        #mhc *, #mhc *::before, #mhc *::after {
          box-sizing: border-box;
        }
        #mhc .mhc-eyebrow {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #84C441;
          margin-bottom: 8px;
        }
        #mhc h2 {
          font-size: 28px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 10px 0;
          line-height: 1.2;
        }
        #mhc .mhc-sub {
          font-size: 14px;
          line-height: 1.6;
          color: #9ca3af;
          margin: 0 0 20px 0;
        }
        #mhc #mhc-form {
          position: relative;
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
        }
        #mhc .mhc-input-wrap {
          position: relative;
          flex: 1;
        }
        #mhc #mhc-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 10px;
          border: 1px solid #333;
          background: #1a1a1a;
          color: #ffffff;
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s ease;
        }
        #mhc #mhc-input:focus {
          border-color: #84C441;
        }
        #mhc #mhc-input::placeholder {
          color: #6b7280;
        }
        #mhc #mhc-submit {
          padding: 13px 22px;
          border-radius: 10px;
          border: none;
          background: #84C441;
          color: #0b1404;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.03em;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s ease, opacity 0.2s ease;
        }
        #mhc #mhc-submit:hover {
          background: #95d252;
        }
        #mhc #mhc-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        #mhc #mhc-dropdown {
          display: none;
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          background: #1b1b1b;
          border: 1px solid #333;
          border-radius: 10px;
          overflow: hidden;
          z-index: 1200;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);
        }
        #mhc .mhc-dd-item {
          display: block;
          width: 100%;
          text-align: left;
          padding: 11px 14px;
          background: transparent;
          border: none;
          border-bottom: 1px solid #262626;
          color: #e5e7eb;
          font-size: 14px;
          cursor: pointer;
        }
        #mhc .mhc-dd-item:last-child {
          border-bottom: none;
        }
        #mhc .mhc-dd-item:hover,
        #mhc .mhc-dd-item.active {
          background: rgba(132, 196, 65, 0.16);
          color: #84C441;
        }
        #mhc .mhc-status {
          font-size: 13px;
          color: #9ca3af;
          min-height: 20px;
          margin-bottom: 14px;
        }
        #mhc .mhc-status.mhc-err {
          color: #f87171;
        }
        #mhc #mhc-results {
          display: none;
          margin-bottom: 18px;
        }
        #mhc #mhc-verdict {
          padding: 16px 18px;
          border-radius: 12px;
          margin-bottom: 16px;
          border: 1px solid transparent;
        }
        #mhc #mhc-verdict.v-hot {
          background: rgba(239, 68, 68, 0.12);
          border-color: rgba(239, 68, 68, 0.45);
        }
        #mhc #mhc-verdict.v-warm {
          background: rgba(249, 115, 22, 0.12);
          border-color: rgba(249, 115, 22, 0.45);
        }
        #mhc #mhc-verdict.v-ok {
          background: rgba(132, 196, 65, 0.12);
          border-color: rgba(132, 196, 65, 0.45);
        }
        #mhc .mhc-v-title {
          font-size: 16px;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 6px;
        }
        #mhc #mhc-verdict.v-hot .mhc-v-title { color: #fca5a5; }
        #mhc #mhc-verdict.v-warm .mhc-v-title { color: #fdba74; }
        #mhc #mhc-verdict.v-ok .mhc-v-title { color: #a7e067; }
        #mhc .mhc-v-desc {
          font-size: 14px;
          line-height: 1.55;
          color: #d1d5db;
        }
        #mhc .mhc-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 18px;
        }
        #mhc .mhc-stat {
          background: #181818;
          border: 1px solid #2a2a2a;
          border-radius: 12px;
          padding: 14px 16px;
        }
        #mhc .mhc-stat-val {
          font-size: 24px;
          font-weight: 800;
          color: #84C441;
          line-height: 1.1;
          margin-bottom: 4px;
        }
        #mhc .mhc-stat-lbl {
          font-size: 12px;
          color: #9ca3af;
          line-height: 1.35;
        }
        #mhc #mhc-map {
          width: 100%;
          height: 360px;
          border-radius: 12px;
          border: 1px solid #2a2a2a;
          overflow: hidden;
          background: #181818;
          z-index: 1;
        }
        #mhc .mhc-logo-pin {
          border-radius: 50%;
          border: 2px solid #84C441;
          background: #111;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
        }
        #mhc #mhc-table-wrap {
          display: none;
          margin-top: 18px;
          max-height: 320px;
          overflow-y: auto;
          border: 1px solid #2a2a2a;
          border-radius: 12px;
          background: #151515;
        }
        #mhc table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        #mhc thead th {
          position: sticky;
          top: 0;
          background: #1d1d1d;
          color: #d1d5db;
          font-weight: 700;
          text-align: left;
          padding: 11px 14px;
          border-bottom: 1px solid #2e2e2e;
          z-index: 2;
        }
        #mhc tbody td {
          padding: 10px 14px;
          border-bottom: 1px solid #232323;
          color: #e5e7eb;
        }
        #mhc tbody tr:last-child td {
          border-bottom: none;
        }
        #mhc tbody tr:hover {
          background: rgba(255, 255, 255, 0.03);
        }
        #mhc .mhc-size-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 12px;
        }
        #mhc .mhc-badge-hot {
          background: rgba(239, 68, 68, 0.18);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.35);
        }
        #mhc .mhc-badge-warm {
          background: rgba(249, 115, 22, 0.18);
          color: #fdba74;
          border: 1px solid rgba(249, 115, 22, 0.35);
        }
        #mhc .mhc-size-sub {
          color: #9ca3af;
          font-size: 12px;
          margin-left: 4px;
        }
        #mhc .mhc-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 20px;
        }
        #mhc .mhc-cta-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 22px;
          border-radius: 10px;
          background: #84C441;
          color: #0b1404;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        #mhc .mhc-cta-primary:hover {
          background: #95d252;
        }
        #mhc .mhc-cta-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 22px;
          border-radius: 10px;
          background: transparent;
          border: 1px solid #3f3f46;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        #mhc .mhc-cta-outline:hover {
          border-color: #84C441;
          background: rgba(132, 196, 65, 0.08);
        }
        #mhc .mhc-fine {
          margin-top: 16px;
          font-size: 12px;
          line-height: 1.55;
          color: #6b7280;
        }
        @media (max-width: 560px) {
          #mhc {
            padding: 22px 16px;
          }
          #mhc h2 {
            font-size: 23px;
          }
          #mhc #mhc-form {
            flex-direction: column;
          }
          #mhc #mhc-submit {
            width: 100%;
          }
          #mhc .mhc-stats {
            grid-template-columns: 1fr;
          }
          #mhc .mhc-ctas a {
            width: 100%;
          }
        }
      `}</style>

      <div id="mhc">
        <div className="mhc-eyebrow">FREE TOOL · CENTRAL TEXAS</div>
        <h2>Has Hail Hit Near Your Home?</h2>
        <p className="mhc-sub">
          Type your Central Texas address below to check official National Weather
          Service Storm Prediction Center (SPC) hail reports (1.00&quot;+) within 5
          miles over the last 6 years.
        </p>

        <form id="mhc-form" autoComplete="off">
          <div className="mhc-input-wrap">
            <input
              id="mhc-input"
              type="text"
              placeholder="Enter your street address (e.g. 13785 Research Blvd, Austin, TX)"
              aria-label="Central Texas street address"
            />
            <div id="mhc-dropdown" role="listbox" />
          </div>
          <button id="mhc-submit" type="submit">
            Check Hail History
          </button>
        </form>

        <div id="mhc-status" className="mhc-status" />

        <div id="mhc-results">
          <div id="mhc-verdict" />
          <div className="mhc-stats">
            <div className="mhc-stat">
              <div id="mhc-stat-total" className="mhc-stat-val">
                0
              </div>
              <div className="mhc-stat-lbl">Total reports within 5 miles</div>
            </div>
            <div className="mhc-stat">
              <div id="mhc-stat-recent" className="mhc-stat-val">
                0
              </div>
              <div className="mhc-stat-lbl">Within 3 miles (last 3 years)</div>
            </div>
            <div className="mhc-stat">
              <div id="mhc-stat-largest" className="mhc-stat-val">
                None
              </div>
              <div className="mhc-stat-lbl">Largest hail diameter nearby</div>
            </div>
          </div>
        </div>

        <div id="mhc-map" />

        <div id="mhc-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Hail size</th>
                <th>Distance</th>
                <th>Reported near</th>
              </tr>
            </thead>
            <tbody id="mhc-tbody" />
          </table>
        </div>

        <div className="mhc-ctas">
          <a
            className="mhc-cta-primary"
            href="https://www.mccannicalroofing.com/contact"
          >
            Book a free roof inspection
          </a>
          <a className="mhc-cta-outline" href="tel:+15122383000">
            Call (512) 238-3000
          </a>
        </div>

        <p className="mhc-fine">
          Nearby hail reports indicate storm proximity rather than guaranteed roof
          damage. Data sourced from National Weather Service Storm Prediction Center
          (SPC) reports (updated periodically; last dataset update:{" "}
          <span id="mhc-updated">Dec 7, 2026</span>). Searched addresses are not
          stored.
        </p>
      </div>
    </div>
  );
}
