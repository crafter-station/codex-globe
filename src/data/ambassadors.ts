export type Continent =
  | "North America"
  | "South America"
  | "Europe"
  | "Asia"
  | "Oceania"
  | "Africa";

export interface Ambassador {
  name: string;
  displayName?: string;
  city: string;
  country: string;
  continent: Continent;
  timezone: string;
  lat: number;
  lng: number;
  isRegionalLead?: boolean;
  github?: string;
  twitter?: string;
  linkedin?: string;
  website?: string;
  threads?: string;
}

export interface CityCluster {
  id: string;
  city: string;
  country: string;
  continent: Continent;
  lat: number;
  lng: number;
  ambassadors: Ambassador[];
  hasRegionalLead: boolean;
}

export const ambassadors: Ambassador[] = [
  { name: "Aaron Makelky", city: "Casper", country: "US", continent: "North America", timezone: "UTC-7", lat: 42.8501, lng: -106.3252, github: "a-makelky", twitter: "theaaron", linkedin: "https://www.linkedin.com/in/aaron-makelky-m-a-ed-038b852a3", website: "https://aaronmakelky.com" },
  { name: "Adam Alioua", city: "Hamburg", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 53.5511, lng: 9.9937, linkedin: "https://www.linkedin.com/in/adam-alioua", website: "https://adam-alioua.me/" },
  { name: "Adam Chan", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, github: "itsajchan", twitter: "itsajchan", linkedin: "https://www.linkedin.com/in/itsajchan/", website: "https://ajchan.io/" },
  { name: "Adhish Thite", city: "Pune", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 18.5204, lng: 73.8567, github: "adhishthite", linkedin: "https://www.linkedin.com/in/adhish-thite", website: "https://adhishthite.com/" },
  { name: "Adrián Melic", city: "Las Palmas de Gran Canaria", country: "ES", continent: "Europe", timezone: "UTC+0", lat: 28.1235, lng: -15.4363, github: "adrianmelic", twitter: "adrianmelic", linkedin: "https://www.linkedin.com/in/adrianmelic", website: "https://adrianmelic.com" },
  { name: "Adrian Sanchez Castro", city: "Mexico City", country: "MX", continent: "North America", timezone: "UTC-6", lat: 19.4326, lng: -99.1332, twitter: "adrian_aix", linkedin: "https://www.linkedin.com/in/-adrian/", website: "https://x.com/adrian_aix" },
  { name: "Ahmed Ezzat", city: "Helsinki", country: "FI", continent: "Europe", timezone: "UTC+2", lat: 60.1695, lng: 24.9354, linkedin: "https://www.linkedin.com/in/ahmedezzat001", website: "https://www.instagram.com/ahmed.ezzat.ai/" },
  { name: "Ahmed Mohammed", city: "Giza", country: "EG", continent: "Africa", timezone: "UTC+2", lat: 30.0094, lng: 31.2086, twitter: "NagdyWP", linkedin: "https://www.linkedin.com/in/nagdy" },
  { name: "Aileen Villanueva", city: "Monterrey", country: "MX", continent: "North America", timezone: "UTC-6", lat: 25.6866, lng: -100.3161, isRegionalLead: true, github: "aileenvl", twitter: "aileenvl", linkedin: "https://www.linkedin.com/in/aileen-villanueva-31155666/", website: "https://www.aileenvl.com/" },
  { name: "AJ Green", city: "Portland", country: "US", continent: "North America", timezone: "UTC-8", lat: 45.5234, lng: -122.6762, twitter: "AJs_AI", linkedin: "https://www.linkedin.com/in/aj-green-ai" },
  { name: "Alex Constantin", city: "Bucharest", country: "RO", continent: "Europe", timezone: "UTC+2", lat: 44.4268, lng: 26.1025, twitter: "le_alecs", linkedin: "https://www.linkedin.com/in/alexdevmotion/", website: "https://constantin.al/" },
  { name: "Alex Fazio", city: "Milan", country: "IT", continent: "Europe", timezone: "UTC+1", lat: 45.4642, lng: 9.19, twitter: "alxfazio" },
  { name: "Alex Gavrilescu", city: "Vienna", country: "AT", continent: "Europe", timezone: "UTC+1", lat: 48.2082, lng: 16.3738, isRegionalLead: true, github: "MrLesk", twitter: "mrlesk", linkedin: "https://at.linkedin.com/in/alexandrugavrilescu", website: "https://mrlesk.com" },
  { name: "Alexander Solod", city: "Nashville", country: "US", continent: "North America", timezone: "UTC-6", lat: 36.1659, lng: -86.7844, twitter: "gpt_alex", linkedin: "https://www.linkedin.com/in/alexandersolod" },
  { name: "Alexandra Tran", city: "Cambridge", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 52.2, lng: 0.1167, twitter: "LegisLabsLtd", linkedin: "https://www.linkedin.com/in/australiaalexandra/", website: "https://www.instagram.com/australiaalexandra/" },
  { name: "Alonso Astroza Tagle", city: "Santiago", country: "CL", continent: "South America", timezone: "UTC-4", lat: -33.4489, lng: -70.6693, isRegionalLead: true, twitter: "aastroza", linkedin: "https://www.linkedin.com/in/aastrozacl/", website: "https://www.alonsoastroza.com/" },
  { name: "Altan Atabarut", city: "Istanbul", country: "TR", continent: "Europe", timezone: "UTC+3", lat: 41.0082, lng: 28.9784, github: "aatabarezz", twitter: "atabarezz", linkedin: "https://www.linkedin.com/in/altanatabarut", website: "https://atabarezz.com/" },
  { name: "Aman Goyal", city: "Bellevue", country: "US", continent: "North America", timezone: "UTC-8", lat: 47.6104, lng: -122.2007, linkedin: "https://www.linkedin.com/in/amangoyal99" },
  { name: "Aman Mogal", city: "Pune", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 18.5204, lng: 73.8567, github: "amanmogal", twitter: "Aman25m", linkedin: "https://www.linkedin.com/in/aman-mogal-b7773b246/" },
  { name: "An Nguyen", city: "Ho Chi Minh City", country: "VN", continent: "Asia", timezone: "UTC+7", lat: 10.8231, lng: 106.6297, github: "annguyenfoss", twitter: "annguyenfoss", linkedin: "https://www.linkedin.com/in/annguyenfoss/", website: "https://anthng.github.io" },
  { name: "Andreas Ellervee", city: "Tallinn", country: "EE", continent: "Europe", timezone: "UTC+2", lat: 59.437, lng: 24.7535, linkedin: "https://www.linkedin.com/in/andreas-ellervee-29271093" },
  { name: "Andrejs Karpovs", city: "Riga", country: "LV", continent: "Europe", timezone: "UTC+2", lat: 56.946, lng: 24.1059, twitter: "AndrejsKarpovs", linkedin: "https://www.linkedin.com/in/andrejskarpovs", website: "https://genairalist.ai/" },
  { name: "Andy Tyler", city: "London", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 51.5074, lng: -0.1278, isRegionalLead: true, twitter: "Andy_AJT", linkedin: "https://www.linkedin.com/in/andrewjtyler/", website: "https://ajt.dev" },
  { name: "Angela Ferrante", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, linkedin: "https://www.linkedin.com/in/angela-ferrante/", website: "https://angelaferrante.com" },
  { name: "Anirudh Kuchibhatla", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, github: "anirudhkuchibhatla", linkedin: "https://www.linkedin.com/in/anirudh-kuchibhatla", website: "https://anirudhkuchibhatla.com/" },
  { name: "Anish Navalgund", city: "Heilbronn", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 49.1427, lng: 9.2109, github: "AnishNavalgund", twitter: "NavalNiz", linkedin: "https://www.linkedin.com/in/anish-k-navalgund" },
  { name: "Anthony Ogundipe", city: "Lagos", country: "NG", continent: "Africa", timezone: "UTC+1", lat: 6.4541, lng: 3.3947, twitter: "misterdhtml", linkedin: "https://www.linkedin.com/in/anthonyogundipe", website: "https://anthonyogundipe.com/" },
  { name: "Antonio Vidaković", city: "Split", country: "HR", continent: "Europe", timezone: "UTC+1", lat: 43.5089, lng: 16.4392, twitter: "vida994", linkedin: "https://www.linkedin.com/in/antonio-vidakovic", website: "https://vidakovicdesign.com/" },
  { name: "Arafat Tehsin", city: "Sydney", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -33.8688, lng: 151.2093, github: "arafattehsin", twitter: "arafattehsin", linkedin: "https://www.linkedin.com/in/arafattehsin/", website: "https://arafattehsin.com" },
  { name: "Ari Sabogal", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, twitter: "arisabogal_", linkedin: "https://www.linkedin.com/in/ari-sabogal/" },
  { name: "Artur Wala", city: "Warsaw", country: "PL", continent: "Europe", timezone: "UTC+1", lat: 52.2297, lng: 21.0122, github: "awala", twitter: "artur_wala", linkedin: "https://www.linkedin.com/in/artur-wala", website: "https://poland.aitinkerers.org/" },
  { name: "Asahi Iwami", city: "Osaka", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 34.6937, lng: 135.5023, twitter: "asahiXXXXXXXXX" },
  { name: "Baran Berkay Barakçin", city: "Istanbul", country: "TR", continent: "Europe", timezone: "UTC+3", lat: 41.0082, lng: 28.9784, twitter: "baranbbarakcin", linkedin: "https://www.linkedin.com/in/baranberkaybarakcin" },
  { name: "Ben Greenberg", city: "Modi'in", country: "IL", continent: "Asia", timezone: "UTC+2", lat: 31.8939, lng: 35.015, twitter: "hummusonrails", linkedin: "https://www.linkedin.com/in/hummusonrails", website: "https://www.bengreenberg.dev/" },
  { name: "Ben Kim", city: "Mexico City", country: "MX", continent: "North America", timezone: "UTC-6", lat: 19.4326, lng: -99.1332, github: "benkimbuilds", twitter: "benkimbuilds", linkedin: "https://www.linkedin.com/in/benkimbuilds/", website: "http://ben-k.im/" },
  { name: "Benjamin Steinher", city: "Seattle", country: "US", continent: "North America", timezone: "UTC-8", lat: 47.6062, lng: -122.3321, github: "human-bee", twitter: "bee_human_", linkedin: "https://www.linkedin.com/in/bensteinher", website: "https://thought.partners" },
  { name: "Berat Kjamili", city: "Istanbul", country: "TR", continent: "Europe", timezone: "UTC+3", lat: 41.0082, lng: 28.9784, twitter: "kodluyoruz", linkedin: "https://www.linkedin.com/in/beratkjamili", website: "https://www.kjamili.com" },
  { name: "Bishal Ghimire", city: "Kathmandu", country: "NP", continent: "Asia", timezone: "UTC+5:45", lat: 27.7017, lng: 85.3206, twitter: "bishal_ghimire", linkedin: "https://www.linkedin.com/in/bishalghimire", website: "https://bishalg.github.io/" },
  { name: "Boris de Wit", city: "Paris", country: "FR", continent: "Europe", timezone: "UTC+1", lat: 48.8566, lng: 2.3522, isRegionalLead: true, twitter: "borvibe", linkedin: "https://www.linkedin.com/in/boris-de-wit-5ab536200/", website: "https://www.starboat.app" },
  { name: "Brad Groux", city: "Houston", country: "US", continent: "North America", timezone: "UTC-6", lat: 29.7633, lng: -95.3633, twitter: "bradgroux", linkedin: "https://www.linkedin.com/in/bradgroux", website: "https://www.bradgroux.com/" },
  { name: "Brandon Fernandez", city: "San José", country: "CR", continent: "North America", timezone: "UTC-6", lat: 9.9339, lng: -84.0849, twitter: "branfdez_18", linkedin: "https://www.linkedin.com/in/brandonfdez18", website: "https://brandon-fernandez-portfolio.vercel.app/" },
  { name: "Brendan Beh", city: "Kuala Lumpur", country: "MY", continent: "Asia", timezone: "UTC+8", lat: 3.139, lng: 101.6869, twitter: "EigenFunction_", linkedin: "https://www.linkedin.com/in/brendan-beh/", website: "https://brendan-beh.vercel.app" },
  { name: "Brian Chew", city: "Singapore", country: "SG", continent: "Asia", timezone: "UTC+8", lat: 1.3521, lng: 103.8198, isRegionalLead: true, github: "bchewy", twitter: "brianchew", linkedin: "https://sg.linkedin.com/in/brian-chew", website: "https://bchewy.com" },
  { name: "Bryce Harris", city: "Austin", country: "US", continent: "North America", timezone: "UTC-6", lat: 30.2672, lng: -97.7431, linkedin: "https://www.linkedin.com/in/brycelegacy/" },
  { name: "Carlos Alarcón", city: "Bogotá", country: "CO", continent: "South America", timezone: "UTC-5", lat: 4.6097, lng: -74.0817, twitter: "alarcon7a", linkedin: "https://www.linkedin.com/in/alarcon7a", website: "https://www.carlosalarcon.ai/" },
  { name: "Carol Monroe", city: "San Salvador", country: "SV", continent: "North America", timezone: "UTC-6", lat: 13.6929, lng: -89.2182, twitter: "carolmonroe", linkedin: "https://www.linkedin.com/in/carolmonroe", website: "https://carolmonroe.com/" },
  { name: "Charlie Coppinger", city: "Wellington", country: "NZ", continent: "Oceania", timezone: "UTC+12", lat: -41.2866, lng: 174.7756, twitter: "thecoppinger", linkedin: "https://www.linkedin.com/in/charliecoppinger", website: "https://www.rectangle.services/" },
  { name: "Choi Wonjun", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, twitter: "arrakis_ai", website: "https://www.threads.com/@choi.openai" },
  { name: "Cristian Medeiros", city: "Curitiba", country: "BR", continent: "South America", timezone: "UTC-3", lat: -25.4278, lng: -49.2731, linkedin: "https://www.linkedin.com/in/crisdevbr", website: "https://cmedeiros.dev/" },
  { name: "Daeshawn Ballard", city: "Baltimore", country: "US", continent: "North America", timezone: "UTC-5", lat: 39.2904, lng: -76.6122, twitter: "daeshawn", linkedin: "https://www.linkedin.com/in/daeshawn-ballard", website: "https://daeshawnballard.com/" },
  { name: "Daniel Green", city: "Kansas City", country: "US", continent: "North America", timezone: "UTC-6", lat: 39.0997, lng: -94.5786, isRegionalLead: true, twitter: "dgrreen", linkedin: "https://www.linkedin.com/in/danielpgreen/" },
  { name: "Darijan Ducic", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, twitter: "darijan___", linkedin: "https://www.linkedin.com/in/darijan-ducic-12383432b/" },
  { name: "Darren Dalrymple", city: "Edinburgh", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 55.9533, lng: -3.1883, linkedin: "https://www.linkedin.com/in/darrendalrymple/" },
  { name: "Dave Wang", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, twitter: "DaveWangMIA", linkedin: "https://www.linkedin.com/in/davewangmia/", website: "https://www.davewang.ai/" },
  { name: "David Finsterwalder", city: "Goeppingen", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.7025, lng: 9.6528, github: "DFin", twitter: "DFinsterwalder", linkedin: "https://de.linkedin.com/in/david-finsterwalder-3b8985a4", website: "https://noelith.ai" },
  { name: "David Marquez", city: "Manila", country: "PH", continent: "Asia", timezone: "UTC+8", lat: 14.5995, lng: 120.9842, isRegionalLead: true, github: "dayvough", twitter: "dayvough", linkedin: "https://linkedin.com/in/dayvough", website: "http://dayvough.com" },
  { name: "Deividas", city: "Kaunas", country: "LT", continent: "Europe", timezone: "UTC+2", lat: 54.9016, lng: 23.9091, linkedin: "https://www.linkedin.com/in/deividas-bukauskas-8b209a11b" },
  { name: "Denilson Torres de Azevedo", city: "Florianópolis", country: "BR", continent: "South America", timezone: "UTC-3", lat: -27.5967, lng: -48.5492, linkedin: "https://www.linkedin.com/in/denilson-torres-2002/", website: "https://denitorres.com/en" },
  { name: "Dheeraj Shah", city: "Astana", country: "KZ", continent: "Asia", timezone: "UTC+5", lat: 51.1801, lng: 71.446, twitter: "DheerajShah_", linkedin: "https://www.linkedin.com/in/shahdheeraj/", website: "https://dheerajshah.com" },
  { name: "Dmitri Lerko", city: "London", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 51.5074, lng: -0.1278, github: "dmitri-lerko", linkedin: "https://www.linkedin.com/in/lerko", website: "https://deploy.live/" },
  { name: "Dorothy Bartomeo", city: "Middletown", country: "US", continent: "North America", timezone: "UTC-5", lat: 41.4459, lng: -74.4229, twitter: "bonitadreama", linkedin: "https://www.linkedin.com/in/bonitadreama" },
  { name: "Dr Sam Donegan", city: "Melbourne", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -37.8136, lng: 144.9631, twitter: "Sam_Donegan", linkedin: "https://www.linkedin.com/in/samueldonegan/" },
  { name: "Dylan Barth", city: "San Diego", country: "US", continent: "North America", timezone: "UTC-8", lat: 32.7157, lng: -117.1611, github: "dylanjbarth", twitter: "dylan_barth", linkedin: "https://www.linkedin.com/in/dylanjbarth/", website: "https://www.dylanbarth.com" },
  { name: "Eliezer Steinbock", city: "Tel Aviv", country: "IL", continent: "Asia", timezone: "UTC+2", lat: 32.0853, lng: 34.7818, twitter: "elie2222", linkedin: "https://www.linkedin.com/in/elie222", website: "https://elie.tech/" },
  { name: "Elliot Garreffa", city: "Lisbon", country: "PT", continent: "Europe", timezone: "UTC+0", lat: 38.7223, lng: -9.1393, twitter: "elliot_garreffa", linkedin: "https://www.linkedin.com/in/elliotgarreffa/" },
  { name: "Emiliano Panelli", city: "Mendoza", country: "AR", continent: "South America", timezone: "UTC-3", lat: -32.8895, lng: -68.8458, twitter: "emipanelli", linkedin: "https://www.linkedin.com/in/emipanelli" },
  { name: "Erik Taveras", city: "High Point", country: "US", continent: "North America", timezone: "UTC-5", lat: 35.9557, lng: -80.0053, twitter: "ErikTaveras", linkedin: "https://www.linkedin.com/in/eriktaveras", website: "https://eriktaveras.com/" },
  { name: "Eyar Zilberman", city: "Tel Aviv", country: "IL", continent: "Asia", timezone: "UTC+2", lat: 32.0853, lng: 34.7818, linkedin: "https://www.linkedin.com/in/eyar-zilberman/" },
  { name: "Felipe Santana Ferreira", city: "Belo Horizonte", country: "BR", continent: "South America", timezone: "UTC-3", lat: -19.9208, lng: -43.9378, twitter: "felipe_sf05", linkedin: "https://www.linkedin.com/in/felipesf/", website: "https://www.youtube.com/@Stack_tecnologias" },
  { name: "Felipe Sinisterra", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, linkedin: "https://www.linkedin.com/in/sinisterra/", website: "https://www.felipesinisterra.com/" },
  { name: "Felix Jumason", city: "Nairobi", country: "KE", continent: "Africa", timezone: "UTC+3", lat: -1.2921, lng: 36.8219, twitter: "blackie_360", linkedin: "https://www.linkedin.com/in/felix-jumason-9b209a243/" },
  { name: "Filiksyos Destaw", city: "Bahir Dar", country: "ET", continent: "Africa", timezone: "UTC+3", lat: 11.5936, lng: 37.3908, twitter: "filiksyos", linkedin: "https://linkedin.com/in/filiksyos", website: "https://filiksyos.com/" },
  { name: "Filip Hric", city: "Senec", country: "SK", continent: "Europe", timezone: "UTC+1", lat: 48.2195, lng: 17.4004, twitter: "filip_hric", linkedin: "https://www.linkedin.com/in/filip-hric", website: "https://filiphric.com/" },
  { name: "Francisco Gramajo", city: "Irvine", country: "US", continent: "North America", timezone: "UTC-8", lat: 33.6695, lng: -117.8231, twitter: "Franciscoy2h", linkedin: "https://www.linkedin.com/in/francisco-gramajo/", website: "https://fromokaytogreat.com/" },
  { name: "George Pickett", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194, github: "grp06", twitter: "georgepickett", linkedin: "https://www.linkedin.com/in/george-r-pickett", website: "https://www.georgepickett.co" },
  { name: "Georgi Iliev", city: "Nottingham", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 52.9536, lng: -1.1505, linkedin: "https://www.linkedin.com/in/georgi-iliyanov-iliev/", website: "https://ai4smes.co.uk/" },
  { name: "Giorgi Duchidze", city: "Tbilisi", country: "GE", continent: "Asia", timezone: "UTC+4", lat: 41.6914, lng: 44.8341, twitter: "giorgiduchidze_", linkedin: "https://www.linkedin.com/in/giorgiduchidze" },
  { name: "Glaucia Lemos", city: "Rio de Janeiro", country: "BR", continent: "South America", timezone: "UTC-3", lat: -22.9068, lng: -43.1729, github: "glaucia86", twitter: "glaucia_lemos86", linkedin: "https://www.linkedin.com/in/glaucialemos/", website: "https://linktr.ee/glaucia_lemos86" },
  { name: "Goobong Jeong", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, github: "koomook", twitter: "bongbonggg97", linkedin: "https://www.linkedin.com/in/gb-jeong" },
  { name: "Grant Kurz", city: "Miami", country: "US", continent: "North America", timezone: "UTC-5", lat: 25.7617, lng: -80.1918, linkedin: "https://linkedin.com/in/grant-kurz" },
  { name: "Guilherme Tavares", city: "Goiânia", country: "BR", continent: "South America", timezone: "UTC-3", lat: -16.6869, lng: -49.2648, github: "tavaresgmg", twitter: "tavaresgmg", linkedin: "https://www.linkedin.com/in/tavaresgmg" },
  { name: "Gyorgy Bolyki", city: "Watford", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 51.6553, lng: -0.396, twitter: "GeorgeBolyki", linkedin: "https://www.linkedin.com/in/bolyki01/", website: "https://magrathean.uk/" },
  { name: "Hai Nghiem", city: "Ottawa", country: "CA", continent: "North America", timezone: "UTC-5", lat: 45.4112, lng: -75.6981, twitter: "haithehuman", linkedin: "https://www.linkedin.com/in/haiphunghiem" },
  { name: "Harry Ng", city: "Taichung City", country: "TW", continent: "Asia", timezone: "UTC+8", lat: 24.1477, lng: 120.6736, github: "harryworld", twitter: "harryworld", linkedin: "https://tw.linkedin.com/in/harryng", website: "https://buildwithharry.com" },
  { name: "Harys Vizcaino", city: "Santo Domingo", country: "DO", continent: "North America", timezone: "UTC-4", lat: 18.4719, lng: -69.8923, twitter: "harysvizcaino", linkedin: "https://www.linkedin.com/in/harys-vizcaino", website: "https://harysvizcaino.com/" },
  { name: "Heon Hi Teng (Sherlyn)", city: "Seri Kembangan", country: "MY", continent: "Asia", timezone: "UTC+8", lat: 3.0333, lng: 101.7167, linkedin: "https://www.linkedin.com/in/hi-teng" },
  { name: "Isaac Cochran", city: "Provo", country: "US", continent: "North America", timezone: "UTC-7", lat: 40.2338, lng: -111.6585, twitter: "IsaacCochran12", linkedin: "https://www.linkedin.com/in/isaac-cochran-7147b6335/", website: "https://isaacstuff.com/" },
  { name: "Israel J. Gomez", city: "Manta", country: "EC", continent: "South America", timezone: "UTC-5", lat: -0.9498, lng: -80.7089, github: "israelgo93", twitter: "israelgo93", linkedin: "https://ec.linkedin.com/in/israelgo93" },
  { name: "Iz Tecúm", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, github: "iz-tecum", linkedin: "https://www.linkedin.com/in/israel-tramos", website: "https://iz-tecum.github.io/" },
  { name: "James Devonport", city: "Brighton", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 50.8284, lng: -0.1395, twitter: "jamesdevonport", linkedin: "https://linkedin.com/in/jamesdevonport", website: "https://jamesdevonport.com/" },
  { name: "Jan Chen", city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582, linkedin: "https://www.linkedin.com/in/jan-chen-5692851b3/" },
  { name: "Jan Pfrenger", city: "Karlsruhe", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 49.0069, lng: 8.4037, linkedin: "https://linkedin.com/in/janpfrenger", website: "https://janpfrenger.com/" },
  { name: "Janet Brinz", city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582, linkedin: "https://www.linkedin.com/in/dr-janet-brinz/" },
  { name: "Janusz Gradonski", city: "Kraków", country: "PL", continent: "Europe", timezone: "UTC+1", lat: 50.0614, lng: 19.9366, twitter: "0xN0nce", linkedin: "https://www.linkedin.com/in/janusz-gradonski" },
  { name: "Jay Park", city: "Vancouver", country: "CA", continent: "North America", timezone: "UTC-8", lat: 49.2827, lng: -123.1207, github: "AllanT102", twitter: "JayPark_io", linkedin: "https://ca.linkedin.com/in/jaykbpark", website: "https://jaykbpark.com" },
  { name: "Jens Soeldner", city: "Nuremberg", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 49.4542, lng: 11.0775, twitter: "JensSoeldner", linkedin: "https://www.linkedin.com/in/jens-henrik-soeldner/", website: "https://prof-soeldner.de/" },
  { name: "Jeongmin (Tony) Lee", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, twitter: "humantonylee", linkedin: "https://www.linkedin.com/in/jyoung105", website: "https://tonylee.im" },
  { name: "Jeremy Yee", city: "Sydney", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -33.8688, lng: 151.2093, linkedin: "https://www.linkedin.com/in/jrmyyee/" },
  { name: "Jess Yin", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, twitter: "itsjessyin", website: "https://jessyin.world/" },
  { name: "Jhin Lee", city: "Montreal", country: "CA", continent: "North America", timezone: "UTC-5", lat: 45.5017, lng: -73.5673, github: "leehack", twitter: "leehack", linkedin: "https://www.linkedin.com/in/leehack", website: "https://leehack.com" },
  { name: "Jia Keatnuxsuo", city: "Perth", country: "AU", continent: "Oceania", timezone: "UTC+8", lat: -31.9523, lng: 115.8613, linkedin: "https://www.linkedin.com/in/keatnuxsuo/" },
  { name: "João Pedro Tiellet Demari", city: "Porto Alegre", country: "BR", continent: "South America", timezone: "UTC-3", lat: -30.0328, lng: -51.2302, twitter: "joaopdemari", linkedin: "https://www.linkedin.com/in/jo%C3%A3o-pedro-demari/" },
  { name: "John \"JC\" Cosgrove", city: "Brisbane", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -27.4679, lng: 153.0281, twitter: "JB_Cosgrove", linkedin: "https://www.linkedin.com/in/johnnycosgrove/", website: "https://www.youtube.com/@johnbernardcosgrove" },
  { name: "Jonas Kgomo", city: "Johannesburg", country: "ZA", continent: "Africa", timezone: "UTC+2", lat: -26.2023, lng: 28.0436, linkedin: "https://linkedin.com/in/jonas-kgomo", website: "https://jonaskgomo.com/" },
  { name: "Joseph Souassou", city: "Doha", country: "QA", continent: "Asia", timezone: "UTC+3", lat: 25.2855, lng: 51.531, twitter: "j__ramses", linkedin: "https://www.linkedin.com/in/jsouassou", website: "https://www.joeramses.com/" },
  { name: "Josh Rees", city: "Sydney", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -33.8688, lng: 151.2093, linkedin: "https://www.linkedin.com/in/josh-rees-43735a121/", website: "https://reescooks.club/" },
  { name: "Josip Vlah", city: "Zagreb", country: "HR", continent: "Europe", timezone: "UTC+1", lat: 45.815, lng: 15.9819, twitter: "josip_vlah1", linkedin: "https://www.linkedin.com/in/vlahjosip", website: "https://rzlt.io" },
  { name: "JP Caparas", city: "Auckland", country: "NZ", continent: "Oceania", timezone: "UTC+12", lat: -36.8485, lng: 174.7633, github: "jpcaparas", twitter: "zenoware", linkedin: "https://nz.linkedin.com/in/jpcaparas", website: "https://jpcaparas.com" },
  { name: "Juan Cabañas", city: "Madrid", country: "ES", continent: "Europe", timezone: "UTC+1", lat: 40.4168, lng: -3.7038, linkedin: "https://es.linkedin.com/in/jcabanasi", website: "https://sapinn.com/" },
  { name: "Junho Kong", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, linkedin: "https://www.linkedin.com/in/junho-kong" },
  { name: "Justin Beaudry", city: "Toledo", country: "US", continent: "North America", timezone: "UTC-5", lat: 41.6639, lng: -83.5552, twitter: "justinnbeaudry", linkedin: "https://www.linkedin.com/in/justinbeaudry", website: "https://justinbeaudry.com/" },
  { name: "Kai Simpson-Sigurdson", city: "Vancouver", country: "CA", continent: "North America", timezone: "UTC-8", lat: 49.2827, lng: -123.1207, linkedin: "https://www.linkedin.com/in/kai-simpson-270721147/", website: "https://cherryresearch.github.io/home.html" },
  { name: "Kai Wiederhold", city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582 },
  { name: "Kasey Robinson", city: "Melbourne", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -37.8136, lng: 144.9631, github: "bitpixi", twitter: "bitpixi", linkedin: "https://www.linkedin.com/in/bitpixi/", website: "https://bitpixi.com/" },
  { name: "Kaspar Hidayat", city: "Jakarta", country: "ID", continent: "Asia", timezone: "UTC+7", lat: -6.2088, lng: 106.8456, twitter: "aimuggle", linkedin: "https://sg.linkedin.com/in/kasparhidayat", website: "https://kaspar.substack.com/" },
  { name: "Ken Takao", city: "Tokyo", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 35.6762, lng: 139.6503, github: "ken-takao", twitter: "takaoken", linkedin: "https://www.linkedin.com/in/ken-takao/" },
  { name: "Kevin Guamán", city: "Salt Lake City", country: "US", continent: "North America", timezone: "UTC-7", lat: 40.7608, lng: -111.891, twitter: "KCG3D", linkedin: "https://www.linkedin.com/in/kevin-guaman/" },
  { name: "Kiran Gauthier", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, linkedin: "https://www.linkedin.com/in/kiran-gauthier/", website: "https://kirangauthier.github.io/hierarchy/" },
  { name: "Kristi Koik", city: "Tallinn", country: "EE", continent: "Europe", timezone: "UTC+2", lat: 59.437, lng: 24.7535, linkedin: "https://www.linkedin.com/in/kristi-koik" },
  { name: "Kushal Vijay", city: "Hyderabad", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 17.385, lng: 78.4867, github: "KushalVijay", twitter: "KushalVijay_", linkedin: "https://in.linkedin.com/in/kushalvijay" },
  { name: "Lara-Selin Avci", city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582, twitter: "laraavci_", linkedin: "https://www.linkedin.com/in/laraselin-avci/", website: "https://www.laraavci.com/" },
  { name: "Lara-Selin Avci", city: "Berlin", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 52.52, lng: 13.405, twitter: "laraavci_", linkedin: "https://www.linkedin.com/in/laraselin-avci/", website: "https://www.laraavci.com/" },
  { name: "Laura Napoles de Oliveira", city: "São Paulo", country: "BR", continent: "South America", timezone: "UTC-3", lat: -23.5558, lng: -46.6396, linkedin: "https://www.linkedin.com/in/lauranapoles/" },
  { name: "Leonardo Vida", city: "Amsterdam", country: "NL", continent: "Europe", timezone: "UTC+1", lat: 52.3676, lng: 4.9041, github: "leonardovida", twitter: "leonardojvida", linkedin: "https://nl.linkedin.com/in/leonardovida" },
  { name: "Lili Zhu", city: "Cambridge", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 52.2, lng: 0.1167, linkedin: "https://www.linkedin.com/in/lilizhuu/" },
  { name: "Lu Zhang", city: "Los Angeles", country: "US", continent: "North America", timezone: "UTC-8", lat: 34.0522, lng: -118.2437, twitter: "luzhang888", linkedin: "https://www.linkedin.com/in/luzhang8/", website: "https://luzhang.info" },
  { name: "Luis De León", city: "Guatemala City", country: "GT", continent: "North America", timezone: "UTC-6", lat: 14.6407, lng: -90.5133, twitter: "luisdeleondev", linkedin: "https://www.linkedin.com/in/ldeleonb", website: "https://ldeleon.com/" },
  { name: "Luis Gonzalez", city: "Miami", country: "US", continent: "North America", timezone: "UTC-5", lat: 25.7617, lng: -80.1918, twitter: "lglez828", linkedin: "https://www.linkedin.com/in/luisjg8/", website: "https://www.luis-gonzalez.dev" },
  { name: "Macs Dickinson", city: "Leeds", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 53.7965, lng: -1.5478, twitter: "macsdickinson", linkedin: "https://www.linkedin.com/in/macsdickinson", website: "https://macs.dev/" },
  { name: "Mahesh Karthikeyan", city: "Fremont", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.5485, lng: -121.9886, github: "MK-523", linkedin: "https://www.linkedin.com/in/mnkarthikeyan" },
  { name: "Mahinoor Rahman", city: "Dhaka", country: "BD", continent: "Asia", timezone: "UTC+6", lat: 23.7104, lng: 90.4074, twitter: "hi_mahinoor", linkedin: "https://www.linkedin.com/in/mahinoorrahman" },
  { name: "Maksym Anisimov", city: "Kyiv", country: "UA", continent: "Europe", timezone: "UTC+2", lat: 50.4547, lng: 30.5238, twitter: "maksymatalks", linkedin: "https://www.linkedin.com/in/maksym-anisimov-8129371a1/" },
  { name: "Marcelo Okano", city: "São Paulo", country: "BR", continent: "South America", timezone: "UTC-3", lat: -23.5558, lng: -46.6396, twitter: "mhokano", linkedin: "https://www.linkedin.com/in/marcelookano/" },
  { name: "Mark Gatere", city: "Nairobi", country: "KE", continent: "Africa", timezone: "UTC+3", lat: -1.2921, lng: 36.8219, github: "gateremark", twitter: "gatere_mark", linkedin: "https://www.linkedin.com/in/gateremark/", website: "https://gate-re.com/" },
  { name: "Mary Grygleski", city: "Chicago", country: "US", continent: "North America", timezone: "UTC-6", lat: 41.85, lng: -87.65, twitter: "mgrygles", linkedin: "https://www.linkedin.com/in/mary-grygleski", website: "https://maryg.one/" },
  { name: "Matteo Giorgetti", city: "Madrid", country: "ES", continent: "Europe", timezone: "UTC+1", lat: 40.4168, lng: -3.7038, github: "Inventure71", linkedin: "https://es.linkedin.com/in/matteo-giorgetti", website: "https://mgiorgetti.com/" },
  { name: "Matthew Blode", city: "Melbourne", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -37.8136, lng: 144.9631, github: "mblode", twitter: "mattblode", linkedin: "https://www.linkedin.com/in/matthewblode/", website: "https://matthewblode.com/" },
  { name: "Matthew McKinlay", displayName: "Matt McKinlay", city: "Adelaide", country: "AU", continent: "Oceania", timezone: "UTC+9:30", lat: -34.9285, lng: 138.6007, isRegionalLead: true, twitter: "RaygunIcecream", linkedin: "https://www.linkedin.com/in/matthew-mckinlay-490819319/" },
  { name: "Max Aitel", city: "Christchurch", country: "NZ", continent: "Oceania", timezone: "UTC+12", lat: -43.5321, lng: 172.6362, twitter: "AitelMax" },
  { name: "Maximilian Jendrall", city: "Berlin", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 52.52, lng: 13.405, isRegionalLead: true, twitter: "maxjendrall", linkedin: "https://www.linkedin.com/in/jendrall", website: "https://max.berlin" },
  { name: "Maximiliano Firtman", city: "Buenos Aires", country: "AR", continent: "South America", timezone: "UTC-3", lat: -34.6037, lng: -58.3816, github: "firtman", twitter: "firt", linkedin: "https://www.linkedin.com/in/firtman/", website: "https://firt.dev/" },
  { name: "Mayank Raj", city: "Mumbai", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 19.076, lng: 72.8777, github: "rajmayank", twitter: "Mayank9856", linkedin: "https://in.linkedin.com/in/mayank9856", website: "https://mayankraj.com" },
  { name: "Mayra Rodriguez", city: "Bogotá", country: "CO", continent: "South America", timezone: "UTC-5", lat: 4.6097, lng: -74.0817, twitter: "mayrascript", linkedin: "https://www.linkedin.com/in/mayrascript", website: "https://mayrascript.com/" },
  { name: "Mert Gulsun", city: "Berkeley", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.8715, lng: -122.273, github: "setrf", twitter: "mert_gulsun", linkedin: "https://www.linkedin.com/in/mert-gulsun/", website: "https://mertgulsun.com/" },
  { name: "Michael Gritzbach", city: "Boston/Cambridge", country: "US", continent: "North America", timezone: "UTC-5", lat: 42.3601, lng: -71.0589, linkedin: "https://www.linkedin.com/in/michael-gritzbach/", website: "https://michael-gritzbach.eu/" },
  { name: "Michael Rusu", city: "Orlando", country: "US", continent: "North America", timezone: "UTC-5", lat: 28.5383, lng: -81.3792, github: "Michael-RDev", twitter: "reach_mrpie", linkedin: "https://www.linkedin.com/in/michael-rusudev", website: "https://www.michaelml.dev" },
  { name: "Miguel Guerrero", city: "Barcelona", country: "ES", continent: "Europe", timezone: "UTC+1", lat: 41.3874, lng: 2.1686, github: "apolmig", twitter: "apolmig", linkedin: "https://www.linkedin.com/in/miguelguer/" },
  { name: "Mike Grabowski", city: "Warsaw", country: "PL", continent: "Europe", timezone: "UTC+1", lat: 52.2297, lng: 21.0122, github: "grabbou", twitter: "grabbou", linkedin: "https://www.linkedin.com/in/grabbou" },
  { name: "Mike Grabowski", city: "Dubai", country: "AE", continent: "Asia", timezone: "UTC+4", lat: 25.2048, lng: 55.2708, github: "grabbou", twitter: "grabbou", linkedin: "https://www.linkedin.com/in/grabbou" },
  { name: "Minh-Phuc Tran", city: "Da Nang", country: "VN", continent: "Asia", timezone: "UTC+7", lat: 16.0544, lng: 108.2022, twitter: "phuctm97", linkedin: "https://www.linkedin.com/in/phuctm97", website: "https://www.phuctm97.com" },
  { name: "Muhammad Hamza", city: "Toronto", country: "CA", continent: "North America", timezone: "UTC-5", lat: 43.6532, lng: -79.3832, github: "hamzmu", twitter: "hamza72510", linkedin: "https://www.linkedin.com/in/hamz-mu/", website: "https://github.com/hamzmu" },
  { name: "Muhtasham Oblokulov", city: "Munich", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.1351, lng: 11.582, github: "Muhtasham", twitter: "Muhtasham9", linkedin: "https://de.linkedin.com/in/muhtasham", website: "https://muhtasham.github.io/blog" },
  { name: "Nancy Yang", city: "San Francisco", country: "US", continent: "North America", timezone: "UTC-8", lat: 37.7749, lng: -122.4194 },
  { name: "Natalie Yeo", city: "Tokyo", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 35.6762, lng: 139.6503, twitter: "natalieyeo", linkedin: "https://www.linkedin.com/in/natalieplaipin/" },
  { name: "Naufaldi Rafif", city: "Jakarta", country: "ID", continent: "Asia", timezone: "UTC+7", lat: -6.2088, lng: 106.8456, github: "naufaldi", twitter: "F2aldi", linkedin: "https://www.linkedin.com/in/naufaldirafif/", website: "https://faldi.xyz/" },
  { name: "Nikhil Shukla", city: "Faridabad", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 28.4112, lng: 77.3132, twitter: "nikhilsbuilds", linkedin: "https://linkedin.com/in/nikhilsbuilds", website: "https://nikhilshukla.dev/" },
  { name: "Nnenna Ndukwe", city: "Boston", country: "US", continent: "North America", timezone: "UTC-5", lat: 42.3601, lng: -71.0589, github: "nnennandukwe", twitter: "nnennahacks", linkedin: "https://www.linkedin.com/in/nnenna-ndukwe", website: "https://nnennahacks.com/" },
  { name: "Nutchanon Yongsatianchot", city: "Bangkok", country: "TH", continent: "Asia", timezone: "UTC+7", lat: 13.7563, lng: 100.5018, linkedin: "https://www.linkedin.com/in/nutchanon-yongsatianchot-9a560a285/" },
  { name: "Obinna Nwachukwu", city: "Atlanta", country: "US", continent: "North America", timezone: "UTC-5", lat: 33.749, lng: -84.388, twitter: "itsobinnasworld", linkedin: "https://www.linkedin.com/in/obinnanwachukwugt/", website: "https://www.obinnanwachukwu.com" },
  { name: "Oleksandr Tsepukh", city: "Ghent", country: "BE", continent: "Europe", timezone: "UTC+1", lat: 51.0543, lng: 3.7174, twitter: "oleksandrtsp", linkedin: "https://www.linkedin.com/in/oleksandr-tsepukh-ba4985279/", website: "https://oleksandr.md" },
  { name: "Ompragash Viswanathan", city: "Chennai", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 13.0827, lng: 80.2707, github: "Ompragash", twitter: "ompragash_v", linkedin: "https://www.linkedin.com/in/ompragash/" },
  { name: "Oscar Mander-Jones", city: "Sydney", country: "AU", continent: "Oceania", timezone: "UTC+10", lat: -33.8688, lng: 151.2093, linkedin: "https://www.linkedin.com/in/oscar-mander-jones-80a438405/" },
  { name: "Othman Moussaoui", city: "Casablanca", country: "MA", continent: "Africa", timezone: "UTC+1", lat: 33.5731, lng: -7.5898, github: "othman-moussaoui", linkedin: "https://www.linkedin.com/in/othman-moussaoui/" },
  { name: "Parampreet Singh", city: "New Delhi", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 28.6139, lng: 77.209, github: "Param302", twitter: "Param3021", linkedin: "https://www.linkedin.com/in/param302", website: "https://itsparam.in" },
  { name: "Peter Birkholm-Buch", city: "Copenhagen", country: "DK", continent: "Europe", timezone: "UTC+1", lat: 55.6761, lng: 12.5683, github: "peterbb148", linkedin: "https://www.linkedin.com/in/peterbirkholmbuch/", website: "https://birkholm-buch.dk" },
  { name: "Piyalitt Ittichaiwong", city: "Bangkok", country: "TH", continent: "Asia", timezone: "UTC+7", lat: 13.7563, lng: 100.5018, github: "piyalitt", twitter: "piyalitt_i", linkedin: "https://uk.linkedin.com/in/piyalitt" },
  { name: "Pranav Dhingra", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, github: "pcatattacks", twitter: "pcatattacks", linkedin: "https://www.linkedin.com/in/pranav-dhingra/", website: "https://pranavdhingra.com" },
  { name: "Quentin Sinig", city: "Annecy", country: "FR", continent: "Europe", timezone: "UTC+1", lat: 45.9088, lng: 6.1257, twitter: "quentindotpy", linkedin: "https://www.linkedin.com/in/quentinsinig", website: "https://substack.com/@quentindotpy" },
  { name: "Rafael Bittencourt", city: "Brasília", country: "BR", continent: "South America", timezone: "UTC-3", lat: -15.7939, lng: -47.8828, github: "rafaelob", twitter: "rafaelobitten", linkedin: "https://www.linkedin.com/in/rafael-bittencourt-54236858", website: "https://rafaelbittencourt.ai/" },
  { name: "Rafael Tinoco", city: "São Paulo", country: "BR", continent: "South America", timezone: "UTC-3", lat: -23.5558, lng: -46.6396, twitter: "rfltinoco", linkedin: "https://www.linkedin.com/in/rfltinoco/" },
  { name: "Raghu Subramanian", city: "Austin", country: "US", continent: "North America", timezone: "UTC-6", lat: 30.2672, lng: -97.7431, github: "RogueTex", linkedin: "https://linkedin.com/in/raghuraman1", website: "https://raghoo.me/" },
  { name: "Railly Hugo", city: "Lima", country: "PE", continent: "South America", timezone: "UTC-5", lat: -12.0464, lng: -77.0428, github: "Railly", twitter: "RaillyHugo", linkedin: "https://www.linkedin.com/in/railly-hugo", website: "https://www.railly.dev/" },
  { name: "Ramona Sartipi", city: "Toronto", country: "CA", continent: "North America", timezone: "UTC-5", lat: 43.6532, lng: -79.3832, twitter: "ramonable", linkedin: "https://ca.linkedin.com/in/ramonable" },
  { name: "Ray Arayilakath", city: "West Lafayette", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.4259, lng: -86.9081, github: "rayhanadev", twitter: "rayhanadev", linkedin: "https://www.linkedin.com/in/rayhanadev", website: "https://rayhanadev.com" },
  { name: "Rayan Abdul Cader", city: "Salmiya", country: "KW", continent: "Asia", timezone: "UTC+3", lat: 29.3339, lng: 48.0761, twitter: "rayanabdulcader", linkedin: "https://www.linkedin.com/in/rayan-abdul-cader-3a84a586", website: "https://www.minutechbuilds.com/" },
  { name: "Rayan El Idrissi", city: "Paris", country: "FR", continent: "Europe", timezone: "UTC+1", lat: 48.8566, lng: 2.3522, twitter: "rayan_elid", linkedin: "https://www.linkedin.com/in/rayan-elidrissi/", website: "https://rayan-elidrissi.github.io/" },
  { name: "Rebecca Hu", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, twitter: "rebeccayhu", linkedin: "https://www.linkedin.com/in/rebeccayhu", website: "https://www.rebeccayanhu.com" },
  { name: "Richard Huang", city: "New York", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.7128, lng: -74.006, linkedin: "https://www.linkedin.com/in/richardhuang1" },
  { name: "Rodrigo Terron", city: "São Paulo", country: "BR", continent: "South America", timezone: "UTC-3", lat: -23.5558, lng: -46.6396, linkedin: "https://linkedin.com/in/rodrigoterron", website: "https://rodrigoterron.up.railway.app/" },
  { name: "Rogier Muller", city: "Amsterdam", country: "NL", continent: "Europe", timezone: "UTC+1", lat: 52.3676, lng: 4.9041, github: "rogierx", linkedin: "http://linkedin.com/in/rogyr" },
  { name: "Sairohith Thummarakoti", city: "Charlotte", country: "US", continent: "North America", timezone: "UTC-5", lat: 35.2271, lng: -80.8431, linkedin: "https://www.linkedin.com/in/sairohith-t/" },
  { name: "Sami Sytelä", city: "Helsinki", country: "FI", continent: "Europe", timezone: "UTC+2", lat: 60.1695, lng: 24.9354, twitter: "Sami_Sytela", linkedin: "https://www.linkedin.com/in/samisytela" },
  { name: "Saqib Ullah", city: "Peshawar", country: "PK", continent: "Asia", timezone: "UTC+5", lat: 34.008, lng: 71.5785, twitter: "saqibregi" },
  { name: "Saswat Kumar Sahu", city: "Monterrey", country: "MX", continent: "North America", timezone: "UTC-6", lat: 25.6866, lng: -100.3161, twitter: "arbalestpartner", linkedin: "https://www.linkedin.com/in/saswatksahu", website: "https://arbalestpartners.com/" },
  { name: "Saurabh Suri", city: "Toronto", country: "CA", continent: "North America", timezone: "UTC-5", lat: 43.6532, lng: -79.3832, twitter: "surim0n", linkedin: "https://ca.linkedin.com/in/surisuri" },
  { name: "Seowoo Han", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, isRegionalLead: true, github: "swhan0329", twitter: "swhan0329", linkedin: "https://www.linkedin.com/in/swhan0329", website: "https://swhan0329.github.io/", threads: "impact_engineer" },
  { name: "Sergio Mauricio Nuñez", city: "Santa Cruz de la Sierra", country: "BO", continent: "South America", timezone: "UTC-4", lat: -17.7863, lng: -63.1812, twitter: "smnunez404", linkedin: "https://www.linkedin.com/in/smnunez404", website: "https://maurinunez.com/" },
  { name: "Shawn", city: "Vancouver", country: "CA", continent: "North America", timezone: "UTC-8", lat: 49.2827, lng: -123.1207, github: "shawnesquivel", twitter: "shawnbuilds", linkedin: "https://www.linkedin.com/in/shawnesquivel/", website: "https://shawn-builds.com/" },
  { name: "Shivay Lamba", city: "New Delhi", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 28.6139, lng: 77.209, github: "shivaylamba", twitter: "howdevelop", linkedin: "https://www.linkedin.com/in/shivaylamba", website: "https://shivaylamba.me/" },
  { name: "Sigrid Jin", city: "Vancouver", country: "CA", continent: "North America", timezone: "UTC-8", lat: 49.2827, lng: -123.1207, github: "sigridjineth", twitter: "realsigridjin", linkedin: "https://www.linkedin.com/in/sigridjineth/", website: "https://sigridjin.medium.com" },
  { name: "Simon Støvring", city: "Copenhagen", country: "DK", continent: "Europe", timezone: "UTC+1", lat: 55.6761, lng: 12.5683, twitter: "simonbs", linkedin: "https://www.linkedin.com/in/simonbs/", website: "https://simonbs.dev/" },
  { name: "Siow Yen Chong", city: "Kuala Lumpur", country: "MY", continent: "Asia", timezone: "UTC+8", lat: 3.139, lng: 101.6869, github: "SiowYenChong", twitter: "siow_yenc", linkedin: "https://www.linkedin.com/in/chongsiowyen/", website: "https://siowyenchong.vercel.app/" },
  { name: "Shuang Zheng", city: "Stockholm", country: "SE", continent: "Europe", timezone: "UTC+1", lat: 59.3293, lng: 18.0686, linkedin: "https://www.linkedin.com/in/shuangzheng", website: "https://zigroc.com/" },
  { name: "Son Le Thanh", city: "Ho Chi Minh City", country: "VN", continent: "Asia", timezone: "UTC+7", lat: 10.8231, lng: 106.6297, github: "thsonvt", twitter: "thsonvt", linkedin: "https://www.linkedin.com/in/son-the-builder/" },
  { name: "Sriram Kiron", city: "West Lafayette", country: "US", continent: "North America", timezone: "UTC-5", lat: 40.4259, lng: -86.9081, github: "Phineas1500", twitter: "sriramkiron", linkedin: "https://www.linkedin.com/in/sriramkiron/", website: "https://ramaway.com/" },
  { name: "Takuya Futatsugi", city: "Tokyo", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 35.6762, lng: 139.6503, github: "ftnext", twitter: "ftnext", website: "https://nikkie-ftnext.hatenablog.com/" },
  { name: "Ted Murdoch", city: "York", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 53.9576, lng: -1.0827, twitter: "tedbuildsapps", website: "https://uppercutlabs.co.uk/" },
  { name: "Thomas Berger", city: "Landshut", country: "DE", continent: "Europe", timezone: "UTC+1", lat: 48.5296, lng: 12.1618, twitter: "T1Berger", linkedin: "https://www.linkedin.com/in/thomas1berger/" },
  { name: "Thomas Mann", city: "Brighton/London", country: "GB", continent: "Europe", timezone: "UTC+0", lat: 50.8284, lng: -0.1395, twitter: "TomasMann1878", linkedin: "https://www.linkedin.com/in/thomas-m-mann/", website: "https://thomasmannai.com/" },
  { name: "Thu Nguyen", city: "Ho Chi Minh City", country: "VN", continent: "Asia", timezone: "UTC+7", lat: 10.8231, lng: 106.6297, isRegionalLead: true, linkedin: "https://www.linkedin.com/in/thucents" },
  { name: "Tim Haldorsson", city: "Lisbon", country: "PT", continent: "Europe", timezone: "UTC+0", lat: 38.7223, lng: -9.1393, twitter: "TimHaldorsson", linkedin: "https://www.linkedin.com/in/timhaldorsson/", website: "https://espressio.ai/" },
  { name: "Tim Mills", city: "Fayetteville", country: "US", continent: "North America", timezone: "UTC-6", lat: 36.0626, lng: -94.1574, twitter: "Alpha10six" },
  { name: "Tina Austin", city: "Pasadena", country: "US", continent: "North America", timezone: "UTC-8", lat: 34.1478, lng: -118.1445, linkedin: "https://www.linkedin.com/in/tinaaustin", website: "https://tinaaustin.com" },
  { name: "Tom Yang", city: "Taipei", country: "TW", continent: "Asia", timezone: "UTC+8", lat: 25.033, lng: 121.5654, linkedin: "https://linkedin.com/in/tom-yang-b02606234" },
  { name: "Trong-Doan Nguyen", city: "Hanoi", country: "VN", continent: "Asia", timezone: "UTC+7", lat: 21.0278, lng: 105.8342, linkedin: "https://www.linkedin.com/in/doannt/" },
  { name: "Tyler Patrick", city: "Atlanta", country: "US", continent: "North America", timezone: "UTC-5", lat: 33.749, lng: -84.388, linkedin: "https://www.linkedin.com/in/tylerkpatrick" },
  { name: "Tyler Xiao", city: "Los Angeles", country: "US", continent: "North America", timezone: "UTC-8", lat: 34.0522, lng: -118.2437, github: "lordboba", twitter: "tylerxdev", linkedin: "https://www.linkedin.com/in/tyler-xiao", website: "https://www.tylerx.dev/" },
  { name: "Tushar Mehta", city: "Bengaluru", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 12.9716, lng: 77.5946, twitter: "tushaarmehtaa", linkedin: "https://www.linkedin.com/in/tushaarmehtaa", website: "http://tushaarmehtaa.xyz" },
  { name: "Vaishakh Suresh", city: "Kochi", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 9.9312, lng: 76.2673, github: "vaishakh3", linkedin: "https://in.linkedin.com/in/vaishakh3" },
  { name: "Vasilis Tsolis", city: "Athens", country: "GR", continent: "Europe", timezone: "UTC+2", lat: 37.9838, lng: 23.7275, github: "okc0mputex", twitter: "VasilisTsolis", linkedin: "https://www.linkedin.com/in/vasilistsolis/" },
  { name: "Virgile Rietsch", city: "Strasbourg", country: "FR", continent: "Europe", timezone: "UTC+1", lat: 48.5839, lng: 7.7455, twitter: "virgilerietsch", linkedin: "https://www.linkedin.com/in/virgile-rietsch", website: "https://www.virgilerietsch.com/en" },
  { name: "Vlad Tansky", city: "Tel Aviv", country: "IL", continent: "Asia", timezone: "UTC+2", lat: 32.0853, lng: 34.7818, twitter: "vltansky", linkedin: "https://www.linkedin.com/in/vlad-tansky/" },
  { name: "Vladislav Viktorovich Guzey", city: "Chiang Mai", country: "TH", continent: "Asia", timezone: "UTC+7", lat: 18.7883, lng: 98.9853, github: "proflead", linkedin: "https://www.linkedin.com/in/proflead", website: "https://proflead.dev/" },
  { name: "Walter Morales", city: "San Salvador", country: "SV", continent: "North America", timezone: "UTC-6", lat: 13.6929, lng: -89.2182, twitter: "wmoralesdev", linkedin: "https://www.linkedin.com/in/wmoralesdev/", website: "https://wmorales.dev/" },
  { name: "Wenceslao Cárceles", city: "Las Palmas de Gran Canaria", country: "ES", continent: "Europe", timezone: "UTC+0", lat: 28.1235, lng: -15.4363, github: "wensicm", linkedin: "https://www.linkedin.com/in/wensicm" },
  { name: "Woojun Jung", city: "Seoul", country: "KR", continent: "Asia", timezone: "UTC+9", lat: 37.5665, lng: 126.978, github: "w00jun", linkedin: "https://www.linkedin.com/in/w00jun" },
  { name: "Yashraj Nayak", city: "Bengaluru", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 12.9716, lng: 77.5946, isRegionalLead: true, github: "yashrajnayak", twitter: "yashrajnayak", linkedin: "https://www.linkedin.com/in/yashrajnayak/", website: "https://yashrajnayak.com/" },
  { name: "Yogesh Singh", city: "Mumbai", country: "IN", continent: "Asia", timezone: "UTC+5:30", lat: 19.076, lng: 72.8777, twitter: "_yogeshsingh", linkedin: "https://www.linkedin.com/in/yogeshsingh2810/", website: "https://yogeshsingh.space/" },
  { name: "Yuta Hayashi", city: "Tokyo", country: "JP", continent: "Asia", timezone: "UTC+9", lat: 35.6762, lng: 139.6503, isRegionalLead: true, github: "schroneko", twitter: "nukonuko", linkedin: "https://www.linkedin.com/in/yuta-hayashi/", website: "https://yutahayashi.com/" },
  { name: "Zane Chee", city: "Singapore", country: "SG", continent: "Asia", timezone: "UTC+8", lat: 1.3521, lng: 103.8198, github: "injaneity", twitter: "injaneity", linkedin: "https://sg.linkedin.com/in/zanechee", website: "https://zanechee.dev" },
];

export const continents: Continent[] = [
  "North America",
  "South America",
  "Europe",
  "Asia",
  "Oceania",
  "Africa",
];

export const regionalLeads = ambassadors.filter((a) => a.isRegionalLead);

export function getCityKey(a: Pick<Ambassador, "city" | "country">): string {
  return `${a.city}|${a.country}`;
}

export function groupAmbassadorsByCity(list: Ambassador[]): CityCluster[] {
  const map = new Map<string, CityCluster>();
  for (const amb of list) {
    const id = getCityKey(amb);
    const existing = map.get(id);
    if (existing) {
      existing.ambassadors.push(amb);
      if (amb.isRegionalLead) existing.hasRegionalLead = true;
    } else {
      map.set(id, {
        id,
        city: amb.city,
        country: amb.country,
        continent: amb.continent,
        lat: amb.lat,
        lng: amb.lng,
        ambassadors: [amb],
        hasRegionalLead: !!amb.isRegionalLead,
      });
    }
  }
  return Array.from(map.values());
}

export const stats = {
  totalMembers: ambassadors.length,
  ambassadorsWithCity: ambassadors.length,
  countries: [...new Set(ambassadors.map((a) => a.country))].length,
  cities: new Set(ambassadors.map((a) => getCityKey(a))).size,
  regionalLeads: regionalLeads.length,
};
