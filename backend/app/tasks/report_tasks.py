import logging
from app.tasks.celery_app import celery_app

logger = logging.getLogger("ReportTasks")

@celery_app.task(name="tasks.generate_async_report")
def generate_async_report(report_type: str, file_format: str, user_id: int):
    logger.info(f"[Celery Report] Generating {report_type} report in {file_format} format for user {user_id}")
    return {"status": "success", "file_url": f"/static/reports/{report_type}_export.{file_format.lower()}"}
