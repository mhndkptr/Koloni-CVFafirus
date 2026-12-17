import vrBumiAfedaVideo from "../assets/videos/vr-bumi-afeda-green-hill.mp4";
import vrCafePurwakartaVideo from "../assets/videos/vr-cafe-purwakarta.mp4";
import vrDesainDapur1Video from "../assets/videos/vr-desain-dapur-1.mp4";
import vrDesainDapur2Video from "../assets/videos/vr-desain-dapur-2.mp4";
import vrDesainKbpVideo from "../assets/videos/vr-desain-kbp.mp4";
import vrGrahaBatuKarangVideo from "../assets/videos/vr-graha-batu-karang.mp4";
import vrRumahCisarantenVideo from "../assets/videos/vr-rumah-cisaranten.mp4";

export interface VideoPortfolioItem {
  id: string;
  client: string;
  title: string;
  category: string;
  description: string;
  video: string;
}

export const interiorProjects: VideoPortfolioItem[] = [
  {
    id: "vr-cafe-purwakarta",
    client: "CV. Center Jaya Interior",
    title: "VR Café Purwakarta",
    category: "3D Interior",
    description:
      "Demo tur virtual desain interior kafe dengan penataan ruang komersial, pencahayaan hangat, dan alur pengunjung yang nyaman.",
    video: vrCafePurwakartaVideo,
  },
  {
    id: "vr-desain-kbp",
    client: "PT. Koloni Desain Indonesia",
    title: "VR Desain KBP",
    category: "3D Interior",
    description:
      "Visualisasi interaktif 3D interior hunian modern dengan detail material, komposisi furnitur, dan tata cahaya alami.",
    video: vrDesainKbpVideo,
  },
  {
    id: "vr-desain-dapur-1",
    client: "PT. Dapur Gemilang",
    title: "VR Desain Dapur 1",
    category: "3D Interior",
    description:
      "Simulasi ruang dapur 3D untuk meninjau ergonomi area kerja, komposisi kabinet, serta efisiensi alur aktivitas memasak.",
    video: vrDesainDapur1Video,
  },
  {
    id: "vr-desain-dapur-2",
    client: "PT. Dapur Gemilang",
    title: "VR Desain Dapur 2",
    category: "3D Interior",
    description:
      "Eksplorasi alternatif desain dapur dengan penataan peralatan terintegrasi, material tahan lama, dan tata letak yang rapi.",
    video: vrDesainDapur2Video,
  },
  {
    id: "vr-graha-batu-karang",
    client: "CV. Fafirus Jaya Berkah",
    title: "VR Desain Graha Batu Karang",
    category: "3D Interior",
    description:
      "Presentasi VR 3D interior hunian Graha Batu Karang yang menampilkan keselarasan ruang keluarga, furnitur, dan nuansa elegan.",
    video: vrGrahaBatuKarangVideo,
  },
  {
    id: "vr-rumah-cisaranten",
    client: "CV. Fafirus Jaya Berkah",
    title: "VR Desain Rumah Cisaranten",
    category: "3D Interior",
    description:
      "Walkthrough virtual interior rumah Cisaranten untuk memvisualisasikan proporsi ruangan, sirkulasi, dan finishing sebelum pengerjaan.",
    video: vrRumahCisarantenVideo,
  },
  {
    id: "vr-bumi-afeda-green-hill",
    client: "CV. Fafirus Jaya Berkah",
    title: "VR Bumi Afeda Green Hill",
    category: "3D Interior",
    description:
      "Demo 3D interior hunian Bumi Afeda Green Hill dengan konsep ruang terbuka yang menyatu dengan pencahayaan dan suasana asri.",
    video: vrBumiAfedaVideo,
  },
];
