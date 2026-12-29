import { WorkExperience } from "@/interfaces/workExperience.interface";

const workExperiences: WorkExperience[] = [
  {
    companyDescription:
      "Farsoft develops and supports information systems for the fresh produce industry, focusing largely on international fruit exports.",
    companyName: "Farsoft Solutions",
    endDate: new Date(2022, 5, 30),
    languages: [
      {
        frameworks: [
          ".NET WPF",
          "Avalonia (Linux)",
          "Xamarin",
          ".NET Ports + Sockets",
          "ZXing (Barcodes + QR)",
        ],
        languageName: "C#",
      },
      {
        frameworks: ["Android SDK", "Retrofit", "OkHttp"],
        languageName: "Kotlin",
      },
      {
        frameworks: ["Flutter Web", "Dio"],
        languageName: "Dart",
      },
      {
        frameworks: ["NetTalk"],
        languageName: "Clarion",
      },
      {
        frameworks: ["MySQL"],
        languageName: "Data & cloud",
      },
      {
        frameworks: [
          "Ranorex",
          "Git",
          "SVN",
          "TortoiseSVN",
          "Trello",
          "Google Play Console",
        ],
        languageName: "Tooling",
      },
      {
        frameworks: ["MVVM", "Class Library", "UX & UI design"],
        languageName: "Practices",
      },
    ],
    startDate: new Date(2020, 6, 1),
  },
  {
    companyDescription:
      "Mediclinic Southern Africa operates a range of multi-disciplinary acute care private hospitals in South Africa and Namibia and focuses on providing value to our patients through safe, quality care in a patient friendly environment.",
    companyName: "Mediclinic",
    endDate: new Date(2024, 5, 30),
    languages: [
      {
        frameworks: [
          ".NET 6",
          ".NET API",
          ".NET Framework 4",
          ".NET MVC",
          "Blazor",
        ],
        languageName: "C#",
      },
      {
        frameworks: ["Flutter Mobile", "Riverpod", "Bloc"],
        languageName: "Dart",
      },
      {
        frameworks: ["jQuery", "React Native"],
        languageName: "JavaScript",
      },
      {
        frameworks: ["SQL", "T-SQL", "Firestore", "Firebase", "Azure"],
        languageName: "Data & cloud",
      },
      {
        frameworks: ["xUnit", "flutter_test", "Git"],
        languageName: "Tooling",
      },
      {
        frameworks: ["HTML", "CSS"],
        languageName: "Markup & styling",
      },
      {
        frameworks: ["AJAX", "Class Library", "Unit testing"],
        languageName: "Practices",
      },
    ],
    startDate: new Date(2022, 5, 1),
  },
  {
    companyDescription:
      "dotDigital Group PLC is a software-as-a-service technology company. The company provides software as an omnichannel service and managed services to digital marketing professionals.",
    companyName: "DotDigital",
    languages: [
      {
        frameworks: [".NET API"],
        languageName: "C#",
      },
      {
        frameworks: ["Angular"],
        languageName: "TypeScript",
      },
      {
        frameworks: ["SQL", "BigQuery", "Azure", "Azure Service Bus"],
        languageName: "Data & cloud",
      },
      {
        frameworks: ["nUnit", "Grafana", "Git"],
        languageName: "Tooling",
      },
      {
        frameworks: ["HTML", "SCSS"],
        languageName: "Markup & styling",
      },
      {
        frameworks: ["Class Library", "Unit testing"],
        languageName: "Practices",
      },
    ],
    startDate: new Date(2024, 5, 1),
  },
];

workExperiences.sort(
  (a, b) => b.startDate.getUTCFullYear() - a.startDate.getUTCFullYear(),
);

export default workExperiences;
