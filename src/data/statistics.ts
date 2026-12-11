export interface StatisticItem {
  id: string;
  valueText: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  label: string;
}

export const statisticsData: StatisticItem[] = [
  {
    id: "speed",
    valueText: "10%",
    numericTarget: 10,
    suffix: "%",
    label: "MÁS RAPIDEZ EN LAS ENTREGAS",
  },
  {
    id: "retention",
    valueText: "+35%",
    numericTarget: 35,
    prefix: "+",
    suffix: "%",
    label: "MAYOR RETENCIÓN",
  },
  {
    id: "weeks",
    valueText: "Semanas,",
    label: "NO MESES",
  },
  {
    id: "deliverables",
    valueText: "+1500",
    numericTarget: 1500,
    prefix: "+",
    formatLocale: true,
    label: "ENTREGABLES POR AÑO",
  },
  {
    id: "sessions",
    valueText: "3x",
    numericTarget: 3,
    suffix: "x",
    label: "SESIONES MÁS ÁGILES",
  },
];
