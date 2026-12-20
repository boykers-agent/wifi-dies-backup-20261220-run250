// Wi-Fi Dies, One Sentence: The Funny Backup Plan — run250.
// Prompt: satu kalimat backup plan lucu saat Wi-Fi mati.
// Strategi: ritual spesifik yang dikenali semua orang (angkat HP cari
// sinyal, restart router, tethering), lalu punchline di akhir yang
// membalik kepanikan jadi kesombongan pura-pura tenang.
//
// 10 varian internal + rubrik (spesifik / relatable / punchline-akhir /
// anti-generik), skor total /20:
//  1. "When the Wi-Fi dies, I hold my phone to the window like a
//      Victorian widow awaiting a letter, then make tea and pretend
//      I chose to be offline."
//      5/5/5/5 = 20 — gambar visual unik, ritual angkat HP universal,
//      punchline "pretend I chose" membalik malu jadi gaya hidup.
//  2. "My backup plan is restarting the router, staring at its blinking
//      lights like a doctor, and whispering, 'Live, damn you, live.'"
//      5/5/4/4 = 18 — relatable sekali, tapi joke restart router umum.
//  3. "When Wi-Fi dies, I tether to my phone, burn my whole data plan
//      in nine minutes, and call it a digital detox with extra steps."
//      4/5/4/4 = 17 — spesifik, punchline rapi tapi agak datar.
//  4. "I knock on my neighbour's door with cake and ask if their Wi-Fi
//      is feeling generous, like a medieval villager begging for fire."
//      5/4/4/5 = 18 — visual kuat, tapi kurang universal (tetangga).
//  5. "Backup plan: read the router manual I ignored for six years,
//      nodding solemnly at diagrams I still do not understand."
//      4/4/3/4 = 15 — lucu, punchline kurang meledak.
//  6. "When the Wi-Fi dies, I finally talk to my family, and within
//      four minutes we all agree the router was the glue holding us."
//      3/5/4/3 = 15 — relatable, tapi pola joke keluarga sudah umum.
//  7. "I drive to a café, order one coffee, and squat by the outlet
//      like a raccoon guarding the last working charger on Earth."
//      5/4/4/4 = 17 — spesifik, tapi backup plan-nya terasa usaha.
//  8. "My plan B is carrier pigeons, but the pigeons unionised after
//      I tried to send a 40MB presentation as tiny scrolls."
//      4/3/5/5 = 17 — absurd dan segar, kurang relatable.
//  9. "When Wi-Fi dies, I open the 37 tabs I saved for later and
//      discover 'later' was a lie I told myself in 2023."
//      4/5/4/3 = 16 — cerdas, tapi bukan backup plan yang jelas.
// 10. "I just go outside and touch grass until the router forgives
//      me, which usually takes exactly one dramatic sigh."
//      3/4/3/2 = 12 — "touch grass" generik dan basi.
//
// Terpilih: varian 1. Satu kalimat, ritual angkat HP ke jendela yang
// semua orang pernah lakukan, simile Victorian widow yang memorable,
// dan punchline pura-pura memilih offline mendarat tepat di akhir.

const line =
  "When the Wi-Fi dies, I hold my phone to the window like a Victorian widow awaiting a letter, then make tea and pretend I chose to be offline.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);

console.log(line);
console.log(`Wrote ${line.length} characters to ${outputPath}`);
