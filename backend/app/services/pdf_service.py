import os
from reportlab.lib.pagesizes import A4 # pyright: ignore[reportMissingModuleSource]
from reportlab.lib.styles import getSampleStyleSheet # type: ignore
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer # pyright: ignore[reportMissingModuleSource]
from reportlab.lib import colors # pyright: ignore[reportMissingModuleSource]
from reportlab.platypus.tables import Table, TableStyle # type: ignore

# PDF save directory
PDF_DIR = "app/pdf_files"

if not os.path.exists(PDF_DIR):
    os.makedirs(PDF_DIR)

def generate_pdf(itinerary_data: dict):
    """
    itinerary_data = {
        "destination": "",
        "itinerary": [],
        "ai_reasoning": ""
    }
    """

    destination = itinerary_data["destination"]
    itinerary = itinerary_data["itinerary"]

    filename = f"{destination.replace(' ', '_')}_itinerary.pdf"
    file_path = os.path.join(PDF_DIR, filename)

    # Create PDF
    doc = SimpleDocTemplate(file_path, pagesize=A4)
    styles = getSampleStyleSheet()
    flow = []

    # Title
    flow.append(Paragraph("<b><font size=20>Smart Travel Planner</font></b>", styles["Title"]))
    flow.append(Spacer(1, 20))

    flow.append(Paragraph(f"<b>Destination:</b> {destination}", styles["Normal"]))
    flow.append(Spacer(1, 10))

    # Itinerary Table
    for day in itinerary:
        flow.append(Paragraph(f"<b>Day {day['day']}</b>", styles["Heading3"]))
        flow.append(Paragraph(f"Weather: {day['weather']['condition']} ({day['weather']['temp']}°C)", styles["Normal"]))
        flow.append(Spacer(1, 6))

        # Table for schedule
        rows = [["Time", "Activity"]]
        for s in day["schedule"]:
            rows.append([s["time"], s["activity"]])

        table = Table(rows, colWidths=[100, 350])
        table.setStyle(
            TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.lightblue),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.black),
                ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                ('BACKGROUND', (0, 1), (-1, -1), colors.whitesmoke),
                ('GRID', (0, 0), (-1, -1), 1, colors.gray)
            ])
        )

        flow.append(table)
        flow.append(Spacer(1, 15))

        flow.append(Paragraph(
            f"<b>Day Cost:</b> ₹{day['day_cost']} &nbsp;&nbsp; "
            f"<b>Remaining:</b> ₹{day['remaining_budget']}",
            styles["Normal"],
        ))
        flow.append(Spacer(1, 15))

    # AI Reasoning
    flow.append(Paragraph("<b>AI Summary:</b>", styles["Heading3"]))
    flow.append(Paragraph(itinerary_data["ai_reasoning"], styles["Normal"]))
    flow.append(Spacer(1, 20))

    # Build PDF
    doc.build(flow)

    return file_path
