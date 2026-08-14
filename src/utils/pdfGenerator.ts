import { jsPDF } from 'jspdf';
import { PERSONAL_INFO, EXPERIENCES, SKILLS } from '../data/portfolioData';

export function generateResumeJsPDF(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Helper: Check page overflow
  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  // --- Header Section ---
  // Candidate Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39); // #111827
  doc.text(PERSONAL_INFO.name, margin, y);
  y += 7;

  // Subtitle / Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(79, 70, 229); // Indigo #4F46E5
  doc.text(PERSONAL_INFO.title, margin, y);
  y += 5;

  // Contact info line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128); // #6B7280
  const contactLine = `${PERSONAL_INFO.email}   |   ${PERSONAL_INFO.location}   |   ${PERSONAL_INFO.availability}`;
  doc.text(contactLine, margin, y);
  y += 4;

  // Divider
  doc.setDrawColor(229, 231, 235); // #E5E7EB
  doc.setLineWidth(0.4);
  doc.line(margin, y, margin + contentWidth, y);
  y += 6;

  // --- Professional Summary ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(79, 70, 229);
  doc.text('PROFESSIONAL SUMMARY', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(55, 65, 81);
  const summaryLines = doc.splitTextToSize(PERSONAL_INFO.bio, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.2 + 4;

  // --- Work Experience ---
  checkPageBreak(15);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(79, 70, 229);
  doc.text('WORK EXPERIENCE', margin, y);
  y += 5;

  EXPERIENCES.forEach((exp) => {
    checkPageBreak(25);

    // Role and Company
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 24, 39);
    doc.text(`${exp.role}`, margin, y);

    const companyText = `@ ${exp.company}`;
    const roleWidth = doc.getTextWidth(`${exp.role} `);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(79, 70, 229);
    doc.text(companyText, margin + roleWidth, y);

    // Date / Duration on the right
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(107, 114, 128);
    const durationLocation = `${exp.duration}  |  ${exp.location}`;
    const durationWidth = doc.getTextWidth(durationLocation);
    doc.text(durationLocation, margin + contentWidth - durationWidth, y);
    y += 4.5;

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 99);
    const descLines = doc.splitTextToSize(exp.description, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 4 + 1;

    // Achievements (bullet points)
    exp.achievements.forEach((ach) => {
      checkPageBreak(8);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(55, 65, 81);

      // Bullet point dot
      doc.setFillColor(79, 70, 229);
      doc.circle(margin + 2, y - 1, 0.7, 'F');

      const bulletLines = doc.splitTextToSize(ach, contentWidth - 6);
      doc.text(bulletLines, margin + 5, y);
      y += bulletLines.length * 3.8 + 1;
    });

    // Skills tags text
    checkPageBreak(7);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(107, 114, 128);
    doc.text(`Tech: ${exp.skills.join(', ')}`, margin + 5, y);
    y += 5.5;
  });

  y += 1;

  // --- Core Technical Skills ---
  checkPageBreak(25);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(79, 70, 229);
  doc.text('TECHNICAL SKILLS & ARCHITECTURE', margin, y);
  y += 5;

  // Categorized skills
  const frontendSkills = SKILLS.filter((s) => s.category === 'Frontend').map((s) => s.name).join(', ');
  const backendSkills = SKILLS.filter((s) => s.category === 'Backend').map((s) => s.name).join(', ');
  const uiSkills = SKILLS.filter((s) => s.category === 'UI/UX').map((s) => s.name).join(', ');
  const devopsSkills = SKILLS.filter((s) => s.category === 'DevOps').map((s) => s.name).join(', ');
  const aiSkills = SKILLS.filter((s) => s.category === 'AI').map((s) => s.name).join(', ');

  const skillCategories = [
    { label: 'Frontend', skills: frontendSkills },
    { label: 'Backend', skills: backendSkills },
    { label: 'UI/UX & Design', skills: uiSkills },
    { label: 'DevOps & Cloud', skills: devopsSkills },
    { label: 'AI & Systems', skills: aiSkills },
  ];

  skillCategories.forEach((cat) => {
    checkPageBreak(7);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 24, 39);
    doc.text(`${cat.label}: `, margin, y);

    const labelWidth = doc.getTextWidth(`${cat.label}: `);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(75, 85, 99);
    const skillLines = doc.splitTextToSize(cat.skills, contentWidth - labelWidth);
    doc.text(skillLines, margin + labelWidth, y);
    y += Math.max(skillLines.length * 4, 4.5);
  });

  y += 2;

  // --- Education Section ---
  checkPageBreak(18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(79, 70, 229);
  doc.text('EDUCATION & CREDENTIALS', margin, y);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text('B.S. in Computer Science & Engineering', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(107, 114, 128);
  const gradYear = '2019 - 2023';
  const gradWidth = doc.getTextWidth(gradYear);
  doc.text(gradYear, margin + contentWidth - gradWidth, y);
  y += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text('Anna University, Chennai', margin, y);

  return doc;
}

export async function downloadResumePDF(filename: string = 'Ramya_shree_Resume.pdf'): Promise<boolean> {
  try {
    const doc = generateResumeJsPDF();
    doc.save(filename);
    return true;
  } catch (error) {
    console.error('jsPDF download error:', error);
    return false;
  }
}

export async function printResumeDocument(): Promise<boolean> {
  try {
    const doc = generateResumeJsPDF();
    const blob = doc.output('blob');
    const blobUrl = URL.createObjectURL(blob);

    // Create print iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.src = blobUrl;

    document.body.appendChild(iframe);

    return new Promise((resolve) => {
      iframe.onload = () => {
        setTimeout(() => {
          try {
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
            resolve(true);
          } catch (e) {
            console.warn('Iframe print failed, falling back to window.print', e);
            try {
              window.print();
              resolve(true);
            } catch (err) {
              console.error('window.print failed too', err);
              resolve(false);
            }
          } finally {
            setTimeout(() => {
              if (document.body.contains(iframe)) {
                document.body.removeChild(iframe);
              }
              URL.revokeObjectURL(blobUrl);
            }, 60000);
          }
        }, 300);
      };
    });
  } catch (error) {
    console.error('printResumeDocument error:', error);
    try {
      window.print();
      return true;
    } catch {
      return false;
    }
  }
}
