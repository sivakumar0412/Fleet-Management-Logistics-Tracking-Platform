import io
import csv
import pandas as pd
from typing import List, Dict, Any

def export_to_csv(data: List[Dict[str, Any]]) -> str:
    if not data:
        return ""
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=data[0].keys())
    writer.writeheader()
    writer.writerows(data)
    return output.getvalue()

def export_to_excel(data: List[Dict[str, Any]]) -> bytes:
    df = pd.DataFrame(data)
    output = io.BytesIO()
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Report')
    return output.getvalue()

def export_to_pdf_summary(title: str, data: List[Dict[str, Any]]) -> str:
    # Generates clean formatted text/markdown format representing printable summary
    lines = [f"# {title}", "=" * 40, ""]
    if data:
        headers = list(data[0].keys())
        lines.append(" | ".join(headers))
        lines.append("-" * 40)
        for row in data:
            lines.append(" | ".join(str(row[h]) for h in headers))
    return "\n".join(lines)
