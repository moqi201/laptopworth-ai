import type { LaptopVector } from "@/types/laptop";

export const activityProfiles = {
  kuliah: { label: "Kuliah dan produktivitas", description: "Dokumen, browsing, kelas online, dan aktivitas harian.", target: [58,8,512,75,20] as LaptopVector, weights: [30,20,15,25,10] as LaptopVector },
  office: { label: "Kerja kantor", description: "Multitasking, aplikasi perkantoran, dan daya tahan.", target: [65,16,512,75,25] as LaptopVector, weights: [25,25,15,25,10] as LaptopVector },
  programming: { label: "Programming", description: "Performa prosesor, RAM, dan penyimpanan untuk development.", target: [80,16,512,55,45] as LaptopVector, weights: [35,25,15,10,15] as LaptopVector },
  design: { label: "Desain grafis", description: "Performa CPU dan GPU untuk aplikasi desain.", target: [85,16,512,55,75] as LaptopVector, weights: [25,20,15,10,30] as LaptopVector },
  gaming: { label: "Gaming", description: "Performa grafis dan prosesor untuk bermain game.", target: [90,16,1024,45,95] as LaptopVector, weights: [25,15,10,5,45] as LaptopVector },
  editing: { label: "Video editing", description: "CPU, RAM, SSD, dan GPU untuk proses editing.", target: [90,32,1024,50,90] as LaptopVector, weights: [25,20,15,5,35] as LaptopVector },
} as const;
export type ActivityKey = keyof typeof activityProfiles;
