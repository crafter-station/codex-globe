import type { Continent } from "./ambassadors";

export type EventType = "meetup" | "hackathon";

export interface CodexEvent {
  id?: string;
  name: string;
  city: string;
  country: string;
  continent: Continent;
  timezone: string;
  lat: number;
  lng: number;
  date: string;
  startIso?: string;
  type: EventType;
  organizer: string;
  url: string;
}

export const events: CodexEvent[] = [
  {"id":"evt-soAib2PRvXtUPdz@events.lu.ma","name":"Codex Community Build Night: Wellington","city":"Wellington","country":"NZ","continent":"Oceania","timezone":"UTC+13","lat":-41.295513297872525,"lng":174.77270558302547,"date":"Dec 3","startIso":"2026-12-03T05:00:00.000Z","type":"hackathon","organizer":"Charlie Coppinger","url":"https://luma.com/z7hf4l15"},
  {"id":"evt-6NCZH6p63jOqhDu@events.lu.ma","name":"Codex Community Meetup – Edinburgh","city":"Edinburgh","country":"GB","continent":"Europe","timezone":"UTC+0","lat":55.9534203,"lng":-3.187639,"date":"Dec 3","startIso":"2026-12-03T18:00:00.000Z","type":"meetup","organizer":"Darren Dalrymple","url":"https://luma.com/5itdpv4g"},
  {"id":"evt-u3BEWpIMtHoOotW@events.lu.ma","name":"Codex Community Meetup: Bucharest","city":"Bucharest","country":"RO","continent":"Europe","timezone":"UTC+2","lat":44.4307121,"lng":26.0540725,"date":"Dec 4","startIso":"2026-12-04T16:30:00.000Z","type":"meetup","organizer":"Alex Constantin","url":"https://luma.com/udhlqc9n"},
  {"id":"evt-LDBUyyEUpsKLmQl@events.lu.ma","name":"Codex Community Meetup – Caracas","city":"Caracas","country":"VE","continent":"South America","timezone":"UTC-4","lat":10.486210885483152,"lng":-66.86364742536571,"date":"Dec 4","startIso":"2026-12-04T21:00:00.000Z","type":"meetup","organizer":"Emiliano Panelli","url":"https://luma.com/ry8wtoud"},
  {"id":"evt-EOqLCFUSXdHVnsb@events.lu.ma","name":"Codex Community Hackathon – Suwon","city":"Suwon","country":"KR","continent":"Asia","timezone":"UTC+9","lat":37.30017956754535,"lng":127.04512216305804,"date":"Dec 5","startIso":"2026-12-05T03:30:00.000Z","type":"hackathon","organizer":"최원준","url":"https://luma.com/hwl5f9xx"},
  {"id":"evt-iL7O7lRFHJYDCeJ@events.lu.ma","name":"Codex Community LIVE: Hyderabad","city":"Hyderabad","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":17.43189236911996,"lng":78.38677439451577,"date":"Dec 5","startIso":"2026-12-05T08:30:00.000Z","type":"meetup","organizer":"Kushal Vijay","url":"https://luma.com/bdbd0um5"},
  {"id":"evt-zfVzcwamZn1iqx7@events.lu.ma","name":"Codex Community Meetup – Tbilisi","city":"Tbilisi","country":"GE","continent":"Asia","timezone":"UTC+4","lat":41.7036518646456,"lng":44.78590519403548,"date":"Dec 5","startIso":"2026-12-05T08:30:00.000Z","type":"meetup","organizer":"Giorgi Duchidze","url":"https://luma.com/hc01b6g1"},
  {"id":"evt-zATy4B4hlHNM5E1@events.lu.ma","name":"Codex Community Hackathon Berrechid","city":"Berrechid","country":"MA","continent":"Africa","timezone":"UTC+1","lat":33.2655,"lng":-7.5875,"date":"Dec 5","startIso":"2026-12-05T09:00:00.000Z","type":"hackathon","organizer":"Moussaoui othman","url":"https://luma.com/orlsvktj"},
  {"id":"evt-E8blxZJ2grGsDUt@events.lu.ma","name":"Cafe Compute Meetup: Trivandrum","city":"Trivandrum","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":8.557136343082338,"lng":76.88205344641351,"date":"Dec 5","startIso":"2026-12-05T13:30:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/ybk18uzl"},
  {"id":"evt-JbTn9yQUmNVBqNu@events.lu.ma","name":"Codex Community Workshop: Taichung","city":"Taichung","country":"TW","continent":"Asia","timezone":"UTC+8","lat":24.1482639,"lng":120.67364499999998,"date":"Dec 6","startIso":"2026-12-06T06:00:00.000Z","type":"meetup","organizer":"Harry Ng","url":"https://luma.com/gk5dc6xn"},
  {"id":"evt-yrhh8ghqzCZonbJ@events.lu.ma","name":"Cafe Compute Meetup: Bhopal","city":"Bhopal","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":23.2599,"lng":77.4126,"date":"Dec 6","startIso":"2026-12-06T11:00:00.000Z","type":"meetup","organizer":"Arun Chandel","url":"https://luma.com/mjuttu7l"},
  {"id":"evt-Q4eylXTABrzOjr0@events.lu.ma","name":"Codex Community Meetup Milano","city":"Milan","country":"IT","continent":"Europe","timezone":"UTC+1","lat":45.45800170467677,"lng":9.218581825618388,"date":"Dec 6","startIso":"2026-12-06T19:00:00.000Z","type":"meetup","organizer":"Darijan Ducic","url":"https://luma.com/qjsqk3gy"},
  {"id":"evt-DlJn5PUsUqHXLAZ@events.lu.ma","name":"Cafe Compute @ NeurIPS","city":"Sydney","country":"AU","continent":"Oceania","timezone":"UTC+10","lat":-33.87523467667824,"lng":151.20464785414035,"date":"Dec 7","startIso":"2026-12-07T08:00:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/cafeneurips"},
  {"id":"evt-fMmOdgzomKMJGMG@events.lu.ma","name":"Codex Community Meetup: Tokyo (Celebrating 4 years since the launch of ChatGPT)","city":"Tokyo","country":"JP","continent":"Asia","timezone":"UTC+9","lat":35.665542699999996,"lng":139.7382225,"date":"Dec 7","startIso":"2026-12-07T10:00:00.000Z","type":"meetup","organizer":"ぬこ ぬこ","url":"https://luma.com/d6hm4v5l"},
  {"id":"evt-8B1dj6dLWptRoT0@events.lu.ma","name":"Christmas for Good: AI Community Event","city":"Munich","country":"DE","continent":"Europe","timezone":"UTC+1","lat":48.117145549126214,"lng":11.548782289957936,"date":"Dec 7","startIso":"2026-12-07T17:00:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/x4sk06r2"},
  {"id":"evt-YCxbnL4i5nnWRHV@events.lu.ma","name":"Codex Community Meetup – San Diego","city":"San Diego","country":"US","continent":"North America","timezone":"UTC-8","lat":32.763607345747666,"lng":-117.16510362313282,"date":"Dec 9","startIso":"2026-12-09T01:30:00.000Z","type":"meetup","organizer":"Dylan Barth","url":"https://luma.com/hs5lcexw"},
  {"id":"evt-Ly8kaVGf6C6d6lB@events.lu.ma","name":"Codex Community Meetup Fano","city":"Fano","country":"IT","continent":"Europe","timezone":"UTC+1","lat":43.8442501,"lng":13.017333299999999,"date":"Dec 9","startIso":"2026-12-09T18:30:00.000Z","type":"meetup","organizer":"Darijan Ducic","url":"https://luma.com/yjawm5if"},
  {"id":"evt-bA4Zzdl5CLH5oBr@events.lu.ma","name":"Codex Community Hack Night — Video Generation Jam","city":"San Francisco","country":"US","continent":"North America","timezone":"UTC-8","lat":37.78434552117716,"lng":-122.40211984116411,"date":"Dec 10","startIso":"2026-12-10T02:00:00.000Z","type":"hackathon","organizer":"Cathy","url":"https://luma.com/video-generation-jam-with-codex-1"},
  {"id":"evt-XgF3x1gJDTqYgbA@events.lu.ma","name":"Supabase Builder Day × Codex Community: Peshawar","city":"Peshawar","country":"PK","continent":"Asia","timezone":"UTC+5","lat":34.0151,"lng":71.5249,"date":"Dec 10","startIso":"2026-12-10T06:30:00.000Z","type":"meetup","organizer":"saqib ullah","url":"https://luma.com/supabase-builder-day-peshawar"},
  {"id":"evt-NsvUUaMGfes9Y86@events.lu.ma","name":"Supabase Builder Day × Codex Community: Singapore","city":"Singapore","country":"SG","continent":"Asia","timezone":"UTC+8","lat":1.2961669999999998,"lng":103.787009,"date":"Dec 10","startIso":"2026-12-10T10:00:00.000Z","type":"meetup","organizer":"Pamela Chia","url":"https://luma.com/supabase-builder-day-singapore"},
  {"id":"evt-gPywSIKVfQ7Tcfn@events.lu.ma","name":"Codex Community Hackathon Kochi - Fitness Edition","city":"Kochi","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":10.046382534695256,"lng":76.33356865509008,"date":"Dec 10","startIso":"2026-12-10T14:00:00.000Z","type":"hackathon","organizer":"Vaishakh Suresh","url":"https://luma.com/8w3h53m6"},
  {"id":"evt-vSQMieO2DnD2j3K@events.lu.ma","name":"Supabase Builder Day × Codex Community: Manta","city":"Manta","country":"EC","continent":"South America","timezone":"UTC-5","lat":-0.9677,"lng":-80.7089,"date":"Dec 10","startIso":"2026-12-10T15:00:00.000Z","type":"meetup","organizer":"Israel J. Gomez","url":"https://luma.com/supabase-builder-day-manta"},
  {"id":"evt-i9SBWs071zApiKs@events.lu.ma","name":"Cafe Compute Meetup: Manta - Ecuador","city":"Manta","country":"EC","continent":"South America","timezone":"UTC-5","lat":-0.9691884433858763,"lng":-80.70813001134752,"date":"Dec 10","startIso":"2026-12-10T22:00:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/xgc15lrc"},
  {"id":"evt-pxC2QrjXhgvI1eR@events.lu.ma","name":"Supabase Builder Day × Codex Community: San Salvador","city":"San Salvador","country":"SV","continent":"North America","timezone":"UTC-6","lat":13.7149016,"lng":-89.2390824,"date":"Dec 10","startIso":"2026-12-10T22:00:00.000Z","type":"meetup","organizer":"Carol Monroe","url":"https://luma.com/supabase-builder-day-san-salvador"},
  {"id":"evt-1BZLJCk01BAvXN5@events.lu.ma","name":"Codex Community Meetup — Build Stuff Which Matters","city":"Seattle","country":"US","continent":"North America","timezone":"UTC-8","lat":47.61351299358118,"lng":-122.32224891654289,"date":"Dec 11","startIso":"2026-12-11T02:00:00.000Z","type":"meetup","organizer":"Aman Goyal","url":"https://luma.com/moifqrhg"},
  {"id":"evt-YpPleOfGbBWMMHe@events.lu.ma","name":"Codex Community Creative Build Night - Sydney","city":"Sydney","country":"AU","continent":"Oceania","timezone":"UTC+10","lat":-33.86230320001734,"lng":151.20534694908946,"date":"Dec 12","startIso":"2026-12-12T06:30:00.000Z","type":"hackathon","organizer":"Jeremy Yee","url":"https://luma.com/codex-creative-build-night"},
  {"id":"evt-lbvCrwAdM64W3DT@events.lu.ma","name":"Codex Community Live: PUNE","city":"Pune","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":18.5266005455206,"lng":73.87961543451796,"date":"Dec 12","startIso":"2026-12-12T08:30:00.000Z","type":"meetup","organizer":"AMAN MOGAL","url":"https://luma.com/n56md7xp"},
  {"id":"evt-BLoFFQvtqmeJNIm@events.lu.ma","name":"Codex Hackathon Berkane","city":"Berkane","country":"MA","continent":"Africa","timezone":"UTC+1","lat":34.91587160668028,"lng":-2.3603184609320684,"date":"Dec 12","startIso":"2026-12-12T09:00:00.000Z","type":"hackathon","organizer":"Moussaoui othman","url":"https://luma.com/txpqmskg"},
  {"id":"evt-AonO1NxrAOdWQAx@events.lu.ma","name":"Cafe Compute: Vienna","city":"Vienna","country":"AT","continent":"Europe","timezone":"UTC+1","lat":48.22056151544999,"lng":16.358685361384357,"date":"Dec 12","startIso":"2026-12-12T10:30:00.000Z","type":"meetup","organizer":"Riccardo Busetti","url":"https://luma.com/cafe-compute-vienna-1"},
  {"id":"evt-rkx2MBIjZGRHqdY@events.lu.ma","name":"Cafe Compute Meetup: Mumbai","city":"Mumbai","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":18.957216345510616,"lng":72.83349359178513,"date":"Dec 12","startIso":"2026-12-12T11:30:00.000Z","type":"meetup","organizer":"Sumeet G Doshi","url":"https://luma.com/v95owinh"},
  {"id":"evt-bGXNEt2UQ2epl8I@events.lu.ma","name":"Codex Meetup Lagos","city":"Lagos","country":"NG","continent":"Africa","timezone":"UTC+1","lat":6.615023765202052,"lng":3.353721594929704,"date":"Dec 12","startIso":"2026-12-12T12:00:00.000Z","type":"meetup","organizer":"Anthony Ogundipe (Africoders)","url":"https://luma.com/4d35eidq"},
  {"id":"evt-KMv2mB8flupPUEN@events.lu.ma","name":"Codex 工作坊：用 AI 做一份 NFC 聖誕禮物","city":"Taipei","country":"TW","continent":"Asia","timezone":"UTC+8","lat":25.035331334056142,"lng":121.54469588768957,"date":"Dec 13","startIso":"2026-12-13T05:30:00.000Z","type":"meetup","organizer":"Jane","url":"https://luma.com/8lm21esz"},
  {"id":"evt-ueDl2XH5CdGddC1@events.lu.ma","name":"Codex Community Workshop: Balneário Camboriú (Codex for Business)","city":"Balneário Camboriú","country":"BR","continent":"South America","timezone":"UTC-3","lat":-26.9926069,"lng":-48.6445916,"date":"Dec 16","startIso":"2026-12-16T21:00:00.000Z","type":"meetup","organizer":"Deni Torres","url":"https://luma.com/wapbhbh7"},
  {"id":"evt-1zBppbdMuj6nmmG@events.lu.ma","name":"Codex Community Meetup – Kaunas #01","city":"Kaunas","country":"LT","continent":"Europe","timezone":"UTC+2","lat":54.897176430043714,"lng":23.903484924889057,"date":"Dec 17","startIso":"2026-12-17T15:30:00.000Z","type":"meetup","organizer":"Deividas Bukauskas","url":"https://luma.com/8ff2fn2x"},
  {"id":"evt-Zep89jN4oMVO5gF@events.lu.ma","name":"Codex Community Meetup: Build Smarter Fintech with AI","city":"Cyberjaya","country":"MY","continent":"Asia","timezone":"UTC+8","lat":2.9236693,"lng":101.6549227,"date":"Dec 18","startIso":"2026-12-18T09:30:00.000Z","type":"meetup","organizer":"Siow Yen Chong","url":"https://luma.com/29vnga2i"},
  {"id":"evt-jAqHmQhEcwEyHPR@events.lu.ma","name":"Codex Community Build: Linz","city":"Linz","country":"AT","continent":"Europe","timezone":"UTC+1","lat":48.3360476,"lng":14.323159299999999,"date":"Dec 18","startIso":"2026-12-18T14:45:00.000Z","type":"meetup","organizer":"Young AI Leaders Austria","url":"https://luma.com/codex-4dkc"},
  {"id":"evt-ANUQiKytEFGq7ov@events.lu.ma","name":"Codex Community Meetup – Suwon","city":"Suwon","country":"KR","continent":"Asia","timezone":"UTC+9","lat":37.265166985222194,"lng":127.03360801286367,"date":"Dec 19","startIso":"2026-12-19T04:00:00.000Z","type":"meetup","organizer":"최원준","url":"https://luma.com/d7pj0xzb"},
  {"id":"evt-RVBaeeDA0i6kePC@events.lu.ma","name":"Codex Community LIVE: New Delhi","city":"New Delhi","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":28.555464388024816,"lng":77.12436938727893,"date":"Dec 19","startIso":"2026-12-19T08:30:00.000Z","type":"meetup","organizer":"Parampreet Singh","url":"https://luma.com/codexlivedel"},
  {"id":"evt-H0NF5OueE7Vxvj8@events.lu.ma","name":"Codex Community Hackathon – Seoul","city":"Seoul","country":"KR","continent":"Asia","timezone":"UTC+9","lat":37.464826699999996,"lng":126.95719880000001,"date":"Dec 20","startIso":"2026-12-20T01:00:00.000Z","type":"hackathon","organizer":"Junho Kong","url":"https://luma.com/6n85kmom"},
  {"id":"evt-J4l1Lb3OFylKshQ@events.lu.ma","name":"Cafe Compute Meetup: Kolkata","city":"Kolkata","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":22.571952946515502,"lng":88.36258187842397,"date":"Dec 20","startIso":"2026-12-20T11:30:00.000Z","type":"meetup","organizer":"Aniket Sahu","url":"https://luma.com/qciwpe4c"},
  {"id":"evt-ontVxsBFTy7K7sz@events.lu.ma","name":"Cafe Compute Meetup: Indore","city":"Indore","country":"IN","continent":"Asia","timezone":"UTC+5:30","lat":22.71830219203255,"lng":75.85814372303666,"date":"Dec 27","startIso":"2026-12-27T11:30:00.000Z","type":"meetup","organizer":"Aniket Sahu","url":"https://luma.com/mfw96c0u"},
  {"id":"evt-LbEDPu4KDsCKP2b@events.lu.ma","name":"Cafe Compute Meetup: Tirana","city":"Tirana","country":"AL","continent":"Europe","timezone":"UTC+1","lat":41.32923660979572,"lng":19.81937361084181,"date":"Dec 29","startIso":"2026-12-29T17:00:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/8u60wkpu"},
  {"id":"evt-r3uZeB1QLG4EXFy@events.lu.ma","name":"Cafe Compute Meetup: Manila","city":"Manila","country":"PH","continent":"Asia","timezone":"UTC+8","lat":14.553031953785872,"lng":121.05025255587758,"date":"Jan 20, 2027","startIso":"2027-01-20T10:00:00.000Z","type":"meetup","organizer":"Diyi Zhu","url":"https://luma.com/yneq6wv7"},
];

export const eventTypes: EventType[] = ["meetup", "hackathon"];

export function computeEventStats(list: CodexEvent[]) {
  return {
    total: list.length,
    meetups: list.filter((e) => e.type === "meetup").length,
    hackathons: list.filter((e) => e.type === "hackathon").length,
    countries: new Set(list.map((e) => e.country)).size,
    cities: new Set(list.map((e) => `${e.city}|${e.country}`)).size,
  };
}

export const eventStats = computeEventStats(events);
