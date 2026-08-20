import smtplib
import asyncio
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

def send_email_sync(to_email: str, subject: str, html_content: str):
    try:
        # Don't try to send if credentials are placeholders
        if settings.EMAIL_USER == "your-email@gmail.com":
            logger.info(f"Mock email sent to {to_email} (configure actual SMTP in .env)")
            return

        msg = MIMEMultipart()
        msg['From'] = settings.EMAIL_USER
        msg['To'] = to_email
        msg['Subject'] = subject
        
        msg.attach(MIMEText(html_content, 'html'))
        
        server = smtplib.SMTP(settings.EMAIL_HOST, settings.EMAIL_PORT)
        server.starttls()
        server.login(settings.EMAIL_USER, settings.EMAIL_PASS)
        server.send_message(msg)
        server.quit()
        logger.info(f"Email sent successfully to {to_email}")
    except Exception as e:
        logger.error(f"Failed to send email to {to_email}: {str(e)}")

async def send_registration_email(to_email: str, name: str):
    subject = "Welcome to KK Enterprises - Registration Successful"
    html_content = f"""
    <html>
        <body>
            <h2>Welcome {name}!</h2>
            <p>Thank you for registering with KK Enterprises Business Suite.</p>
            <p>Your account has been successfully created.</p>
            <br/>
            <p>Regards,<br/><b>KK Enterprises Team</b></p>
        </body>
    </html>
    """
    await asyncio.to_thread(send_email_sync, to_email, subject, html_content)

async def send_login_email(to_email: str, name: str):
    subject = "New Login to Your KK Enterprises Account"
    html_content = f"""
    <html>
        <body>
            <h2>Hello {name},</h2>
            <p>We detected a new login to your KK Enterprises account.</p>
            <p>If this was you, you can ignore this email. If this wasn't you, please contact support immediately.</p>
            <br/>
            <p>Regards,<br/><b>KK Enterprises Team</b></p>
        </body>
    </html>
    """
    await asyncio.to_thread(send_email_sync, to_email, subject, html_content)
