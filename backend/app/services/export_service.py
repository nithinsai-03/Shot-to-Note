from io import BytesIO
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib import colors
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class ExportService:
    """Service for exporting notes to various formats"""

    @staticmethod
    def export_to_pdf(note_data: dict) -> BytesIO:
        """Export note to PDF"""
        try:
            buffer = BytesIO()
            doc = SimpleDocTemplate(buffer, pagesize=letter)
            elements = []

            # Styles
            styles = getSampleStyleSheet()
            title_style = ParagraphStyle(
                'CustomTitle',
                parent=styles['Heading1'],
                fontSize=24,
                textColor=colors.HexColor('#3b82f6'),
                spaceAfter=30,
                fontName='Helvetica-Bold'
            )
            heading_style = ParagraphStyle(
                'CustomHeading',
                parent=styles['Heading2'],
                fontSize=14,
                textColor=colors.HexColor('#1f2937'),
                spaceAfter=12,
                spaceBefore=12,
                fontName='Helvetica-Bold'
            )

            # Title
            title = Paragraph(note_data.get('title', 'Untitled Note'), title_style)
            elements.append(title)

            # Date
            date_text = Paragraph(
                f"<font size=10 color='#6b7280'>Created: {datetime.now().strftime('%Y-%m-%d %H:%M')}</font>",
                styles['Normal']
            )
            elements.append(date_text)
            elements.append(Spacer(1, 0.3 * inch))

            # Extracted Text
            if note_data.get('extracted_text'):
                elements.append(Paragraph('Extracted Text', heading_style))
                text_para = Paragraph(
                    note_data['extracted_text'].replace('\n', '<br/>'),
                    styles['Normal']
                )
                elements.append(text_para)
                elements.append(Spacer(1, 0.2 * inch))

            # Bullet Points
            if note_data.get('bullet_points'):
                elements.append(Paragraph('Key Points', heading_style))
                for point in note_data['bullet_points']:
                    bullet = Paragraph(f"• {point}", styles['Normal'])
                    elements.append(bullet)
                elements.append(Spacer(1, 0.2 * inch))

            # Summary
            if note_data.get('summary'):
                elements.append(Paragraph('Summary', heading_style))
                summary_para = Paragraph(note_data['summary'], styles['Normal'])
                elements.append(summary_para)
                elements.append(Spacer(1, 0.2 * inch))

            # Key Concepts
            if note_data.get('key_concepts'):
                elements.append(Paragraph('Key Concepts', heading_style))
                concepts_text = ', '.join(note_data['key_concepts'])
                concepts_para = Paragraph(concepts_text, styles['Normal'])
                elements.append(concepts_para)

            # Build PDF
            doc.build(elements)
            buffer.seek(0)
            return buffer

        except Exception as e:
            logger.error(f"Error exporting to PDF: {e}")
            raise Exception(f"PDF export failed: {str(e)}")

    @staticmethod
    def export_to_text(note_data: dict) -> str:
        """Export note to plain text"""
        try:
            lines = []
            
            # Title
            lines.append(f"# {note_data.get('title', 'Untitled Note')}")
            lines.append(f"Created: {datetime.now().strftime('%Y-%m-%d %H:%M')}")
            lines.append("\n" + "="*50 + "\n")

            # Extracted Text
            if note_data.get('extracted_text'):
                lines.append("EXTRACTED TEXT:")
                lines.append("-" * 30)
                lines.append(note_data['extracted_text'])
                lines.append("\n")

            # Bullet Points
            if note_data.get('bullet_points'):
                lines.append("KEY POINTS:")
                lines.append("-" * 30)
                for point in note_data['bullet_points']:
                    lines.append(f"• {point}")
                lines.append("\n")

            # Summary
            if note_data.get('summary'):
                lines.append("SUMMARY:")
                lines.append("-" * 30)
                lines.append(note_data['summary'])
                lines.append("\n")

            # Key Concepts
            if note_data.get('key_concepts'):
                lines.append("KEY CONCEPTS:")
                lines.append("-" * 30)
                lines.append(", ".join(note_data['key_concepts']))

            return "\n".join(lines)

        except Exception as e:
            logger.error(f"Error exporting to text: {e}")
            raise Exception(f"Text export failed: {str(e)}")
