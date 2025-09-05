import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function exportToPdf(ref, format = "A4") {
  if (!ref || !ref.current) return alert("Nothing to export");

  const input = ref.current;
  const a4 = format === "A4";
  // px -> mm conversion depends on DPI; we rely on jsPDF units "mm"
  const pdf = new jsPDF(a4 ? "p" : "p", "mm", a4 ? "a4" : "letter");
  const canvas = await html2canvas(input, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("resume.pdf");
}
