import { jsPDF } from 'jspdf';
import {
  formatCurrency,
  formatPayback,
  type ROIMetrics,
  type ROIInputs,
} from '@/lib/agenticROI';

export interface AgenticROIContact {
  fullName: string;
  workEmail: string;
  companyName: string;
  companyWebsite: string;
  phone?: string;
  jobTitle: string;
  country: string;
}

interface ReportData {
  metrics: ROIMetrics;
  inputs: ROIInputs;
  insights: string[];
  contact: AgenticROIContact;
}

const COLORS = {
  primary: [12, 69, 148] as const,
  accent: [27, 157, 216] as const,
  ink: [15, 23, 42] as const,
  muted: [71, 85, 105] as const,
  line: [226, 232, 240] as const,
  surface: [248, 250, 252] as const,
  green: [5, 150, 105] as const,
  white: [255, 255, 255] as const,
};

export function getAgenticROIReportFilename(companyName: string) {
  const company = companyName.trim()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
  return `${company || 'your'}-agentic-ai-savings-report.pdf`;
}

export function createAgenticROIPdf({ metrics, inputs, insights, contact }: ReportData): Blob {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;

  doc.setFillColor(...COLORS.primary);
  doc.rect(0, 0, pageWidth, 118, 'F');
  doc.setFillColor(...COLORS.accent);
  doc.rect(0, 114, pageWidth, 4, 'F');

  doc.setTextColor(...COLORS.white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('SHIVAAMI', margin, 35);
  doc.setFontSize(24);
  doc.text('Agentic AI Savings Report', margin, 68);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Gemini Enterprise ROI assessment', margin, 91);

  const companyTitle = contact.companyName.trim()
    ? `${contact.companyName.trim()} — personalized report`
    : 'Your personalized report';
  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(doc.splitTextToSize(companyTitle, contentWidth), margin, 151);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.muted);
  doc.text(`Prepared for ${contact.fullName} · ${contact.jobTitle}`, margin, 170);

  const cardGap = 10;
  const cardWidth = (contentWidth - cardGap * 2) / 3;
  const summaryCards = [
    { label: 'TOTAL ANNUAL SAVINGS', value: formatCurrency(metrics.totalAnnualGain), color: COLORS.green },
    { label: 'PAYBACK PERIOD', value: formatPayback(metrics.paybackMonths), color: COLORS.primary },
    { label: '3-YEAR NET VALUE', value: formatCurrency(metrics.threeYearNetValue), color: COLORS.accent },
  ];

  summaryCards.forEach((card, index) => {
    const x = margin + index * (cardWidth + cardGap);
    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.line);
    doc.roundedRect(x, 190, cardWidth, 84, 8, 8, 'FD');
    doc.setFillColor(card.color[0], card.color[1], card.color[2]);
    doc.roundedRect(x, 190, 5, 84, 2, 2, 'F');
    doc.setTextColor(...COLORS.muted);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.text(doc.splitTextToSize(card.label, cardWidth - 22), x + 14, 211);
    doc.setTextColor(...COLORS.ink);
    doc.setFontSize(19);
    doc.text(card.value, x + 14, 250);
  });

  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Your ROI metrics', margin, 308);

  const metricCards = [
    { label: 'Annual Productivity Value', value: formatCurrency(metrics.annualProductivityValue) },
    { label: 'Tool Costs Eliminated (Annual)', value: formatCurrency(metrics.legacyCostsAnnual) },
    { label: 'Hours Reclaimed / Person / Week', value: `${metrics.hoursReclaimedPerPerson.toFixed(1)} hrs` },
    { label: 'Estimated Revenue Uplift — Year 1', value: formatCurrency(metrics.revenueUplift) },
  ];
  const metricWidth = (contentWidth - cardGap) / 2;

  metricCards.forEach((card, index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = margin + column * (metricWidth + cardGap);
    const y = 326 + row * 66;
    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.line);
    doc.roundedRect(x, y, metricWidth, 56, 6, 6, 'FD');
    doc.setTextColor(...COLORS.muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(card.label, x + 12, y + 18);
    doc.setTextColor(...COLORS.ink);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(card.value, x + 12, y + 41);
  });

  doc.setTextColor(...COLORS.ink);
  doc.setFontSize(13);
  doc.text('Key insights', margin, 481);

  let y = 503;
  insights.forEach((insight, index) => {
    const lines = doc.splitTextToSize(insight, contentWidth - 34) as string[];
    const itemHeight = Math.max(36, lines.length * 12 + 13);

    if (y + itemHeight > 729) {
      addFooter(doc, pageWidth);
      doc.addPage();
      y = 48;
    }

    doc.setFillColor(...COLORS.primary);
    doc.circle(margin + 9, y + 9, 9, 'F');
    doc.setTextColor(...COLORS.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(String(index + 1), margin + 9, y + 12, { align: 'center' });
    doc.setTextColor(...COLORS.ink);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(lines, margin + 28, y + 6, { lineHeightFactor: 1.3 });
    y += itemHeight;
  });

  if (y + 88 > 780) {
    addFooter(doc, pageWidth);
    doc.addPage();
    y = 48;
  }

  doc.setDrawColor(...COLORS.line);
  doc.line(margin, y + 7, pageWidth - margin, y + 7);
  doc.setTextColor(...COLORS.ink);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Assessment inputs', margin, y + 29);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.muted);
  const inputLines = [
    `${inputs.industry} · ${inputs.region} · ${inputs.fte.toLocaleString()} full-time employees`,
    `Weekly hours per employee: ${inputs.meetHrs} in meetings · ${inputs.docHrs} on email/documents · ${inputs.researchHrs} on research`,
    `Monthly spend on other AI tools: ${formatCurrency(inputs.monthlyRedundantSpend)}`,
  ];
  doc.text(inputLines, margin, y + 47, { lineHeightFactor: 1.45 });

  addFooter(doc, pageWidth);
  return doc.output('blob');
}

function addFooter(doc: jsPDF, pageWidth: number) {
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setDrawColor(...COLORS.line);
  doc.line(40, pageHeight - 44, pageWidth - 40, pageHeight - 44);
  doc.setTextColor(...COLORS.muted);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Agentic AI ROI Report — Powered by Shivaami', 40, pageHeight - 27);
  doc.text('www.shivaami.com', pageWidth - 40, pageHeight - 27, { align: 'right' });
}
