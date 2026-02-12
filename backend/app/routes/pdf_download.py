from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from reportlab.pdfgen import canvas # pyright: ignore[reportMissingModuleSource]
import os
import uuid

router = APIRouter(prefix="/itinerary", tags=["PDF Download"])

@router.post("/download-pdf")
def download_pdf(data: dict):
    try:
        itinerary = data.get("itinerary", [])
        destination = data.get("destination", "Unknown Trip")
        weather = data.get("weather", {})

        filename = f"{uuid.uuid4()}.pdf"
        filepath = f"generated_pdfs/{filename}"

        os.makedirs("generated_pdfs", exist_ok=True)

        # Create PDF
        pdf = canvas.Canvas(filepath)
        pdf.setFont("Helvetica", 14)

        y = 800
        pdf.drawString(50, y, f"Travel Itinerary - {destination}")
        y -= 40
        pdf.drawString(50, y, f"Weather: {weather.get('condition')} ({weather.get('temp')}°C)")
        y -= 40

        for day in itinerary:
            pdf.drawString(50, y, f"Day {day['day']} - {day['weather']['condition']}")
            y -= 25

            for s in day["schedule"]:
                pdf.drawString(70, y, f"{s['time']} - {s['activity']}")
                y -= 20

            y -= 20

        pdf.save()

        return FileResponse(
            filepath,
            media_type="application/pdf",
            filename=f"itinerary_{destination}.pdf"
        )
    
    except Exception as e:
        print("PDF error:", e)
        raise HTTPException(status_code=500, detail="Failed to generate PDF")
