import logging
from app.tasks.celery_app import celery_app

logger = logging.getLogger("EmailTasks")

@celery_app.task(name="tasks.send_notification_email")
def send_notification_email(recipient_email: str, subject: str, body: str):
    logger.info(f"[Celery Email] Sending email to {recipient_email} | Subject: {subject}")
    # SMTP dispatch logic placeholder
    return {"status": "sent", "recipient": recipient_email}

@celery_app.task(name="tasks.send_sms_alert")
def send_sms_alert(phone_number: str, message: str):
    logger.info(f"[Celery SMS] Sending SMS to {phone_number} | Message: {message}")
    return {"status": "sent", "phone": phone_number}
