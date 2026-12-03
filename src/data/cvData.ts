// Data khusus CV (tidak ditampilkan di situs). Sumber: ekspor data LinkedIn pemilik, 3 Des 2026.
// Hanya sertifikat yang relevan untuk peran software engineer; sertifikat kehadiran tidak dicantumkan.

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export const CERTIFICATIONS: Certification[] = [
  { name: "Certificate of Completion, My Digital Academy Batch 2", issuer: "PT Bank Mandiri (Persero) Tbk", date: "Sep 2024" },
  { name: "General Banking Level 1", issuer: "PT Bank Mandiri (Persero) Tbk", date: "Jun 2024" },
  { name: "Backend Developer, Excellent Grade", issuer: "Rakamin Academy", date: "Apr 2024" },
  { name: "TOEFL ITP", issuer: "ETS", date: "Jul 2023" },
  { name: "Competency Certificate, Video Editor", issuer: "Badan Nasional Sertifikasi Profesi (BNSP)", date: "May 2023" },
  { name: "MSIB Kampus Merdeka Graduate, Full Stack Engineer", issuer: "Investree", date: "Dec 2022" },
  { name: "Apsara Clouder: Operate and Manage a Cloud Server", issuer: "Alibaba Cloud", date: "Feb 2021" },
];

export const LANGUAGES: { name: string; level: string }[] = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
  { name: "Batak", level: "Professional working proficiency" },
];
