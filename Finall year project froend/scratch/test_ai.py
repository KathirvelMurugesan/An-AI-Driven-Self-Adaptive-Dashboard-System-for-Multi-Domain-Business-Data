import sys
import os
import asyncio
import json
from dotenv import load_dotenv

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

# Load environment variables
load_dotenv(os.path.join(os.getcwd(), 'backend', '.env'))

from app.services.ai_insights_service import ai_service

async def test_ai():
    print("Checking AI Service availability...")
    available = ai_service.is_available()
    print(f"AI Service Available: {available}")
    
    print("\nTesting chat...")
    response = await ai_service.chat("Hello Nova, can you tell me what you can do?")
    print(f"Nova: {response}")
    
    print("\nTesting sales insights (default list if AI fails)...")
    context = {"total_revenue": 50000}
    insights = await ai_service.generate_sales_insights(context, "67be041c3e390c50d4b8e05e")
    print(f"Sales Insights: {insights}")

if __name__ == "__main__":
    asyncio.run(test_ai())
