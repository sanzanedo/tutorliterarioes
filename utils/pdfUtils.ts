import jsPDF from 'jspdf';

export const generatePDF = (content: string) => {
  const doc = new jsPDF();
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxLineWidth = pageWidth - (margin * 2);
  const lineHeight = 7;

  // Sections registry for Table of Contents
  const sections: { title: string, page: number }[] = [];

  // --- Page 1: Title Page ---
  doc.setFontSize(24);
  doc.setFont("times", "bold");
  doc.setTextColor(60, 20, 20); // Dark red/brown
  doc.text("Resumen de Sesión", pageWidth / 2, pageHeight / 3, { align: "center" });
  
  doc.setFontSize(16);
  doc.setTextColor(100, 100, 100);
  doc.text("Tutor Literario - LitSpain AI", pageWidth / 2, (pageHeight / 3) + 15, { align: "center" });
  
  doc.setFontSize(12);
  doc.setFont("times", "italic");
  const dateStr = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  doc.text(dateStr.charAt(0).toUpperCase() + dateStr.slice(1), pageWidth / 2, (pageHeight / 3) + 30, { align: "center" });

  // --- Page 2: Placeholder for TOC ---
  doc.addPage();
  const tocPageNumber = doc.getNumberOfPages();

  // --- Page 3+: Content ---
  doc.addPage();
  let cursorY = margin;
  
  doc.setFont("times", "normal");
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);

  const checkPageBreak = (heightNeeded: number = lineHeight) => {
    if (cursorY + heightNeeded > pageHeight - margin) {
      doc.addPage();
      cursorY = margin;
    }
  };

  const lines = content.replace(/\r\n/g, '\n').split('\n');

  lines.forEach((line) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) {
        cursorY += lineHeight / 2;
        checkPageBreak();
        return;
    }

    // Detect Headers: Starts with #, or is bolded **Text**, or Roman Numerals
    const isHeader = /^#{1,3}\s/.test(trimmedLine) || 
                     /^\*\*.+\*\*$/.test(trimmedLine) ||
                     /^(I\.|II\.|III\.|IV\.|V\.)\s/.test(trimmedLine);

    if (isHeader) {
        const title = trimmedLine.replace(/^#+\s*/, '').replace(/\*\*/g, '');
        
        cursorY += lineHeight;
        checkPageBreak(lineHeight * 2);

        // Record section for TOC
        const currentPage = doc.getNumberOfPages();
        sections.push({ title, page: currentPage });

        // Print Header
        doc.setFont("times", "bold");
        doc.setFontSize(14);
        doc.setTextColor(150, 50, 50); // Red headers
        
        const headerLines = doc.splitTextToSize(title, maxLineWidth);
        headerLines.forEach((hl: string) => {
            doc.text(hl, margin, cursorY);
            cursorY += lineHeight * 1.5;
        });

        // Reset to body text
        doc.setFont("times", "normal");
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
    } else {
        // Body Text
        const cleanText = trimmedLine.replace(/\*\*/g, ''); 
        const textLines = doc.splitTextToSize(cleanText, maxLineWidth);
        
        textLines.forEach((tl: string) => {
            checkPageBreak();
            doc.text(tl, margin, cursorY);
            cursorY += lineHeight;
        });
    }
  });

  // --- Fill TOC Page ---
  doc.setPage(tocPageNumber);
  
  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.setTextColor(0, 0, 0);
  doc.text("Índice de Contenidos", margin, margin + 15);
  
  let tocY = margin + 35;
  doc.setFont("times", "normal");
  doc.setFontSize(12);

  if (sections.length === 0) {
      doc.text("Resumen general", margin, tocY);
  } else {
      sections.forEach((section) => {
          if (tocY > pageHeight - margin) {
              doc.addPage();
              tocY = margin;
          }

          const title = section.title;
          const pageStr = `${section.page}`;
          
          doc.text(title, margin, tocY);
          
          const pageNumWidth = doc.getTextWidth(pageStr);
          doc.text(pageStr, pageWidth - margin - pageNumWidth, tocY);
          
          // Dots
          const titleWidth = doc.getTextWidth(title);
          const startDots = margin + titleWidth + 2;
          const endDots = pageWidth - margin - pageNumWidth - 2;
          
          if (endDots > startDots) {
              (doc as any).setLineDash([1, 2], 0);
              doc.line(startDots, tocY - 1, endDots, tocY - 1);
              (doc as any).setLineDash([], 0);
          }

          // Link
          doc.link(margin, tocY - 5, pageWidth - (margin * 2), 7, { pageNumber: section.page });

          tocY += 10;
      });
  }

  doc.save("Resumen_Literario_LitSpain.pdf");
};