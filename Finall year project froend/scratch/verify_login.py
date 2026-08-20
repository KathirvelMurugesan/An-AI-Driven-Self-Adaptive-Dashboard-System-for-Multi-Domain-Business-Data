import httpx
import asyncio

async def verify_login():
    url = "http://localhost:8000/api/auth/login"
    payload = {
        "email": "kathir526kk@gmail.com",
        "password": "password"
    }
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(url, json=payload)
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.json()}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(verify_login())
