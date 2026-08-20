import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        
        await page.goto("http://localhost:5173/login")
        
        auth_data = '{"token": "dummy", "user": {"role": "admin", "name": "Admin"}}'
        await page.evaluate(f"window.localStorage.setItem('admin_auth', '{auth_data}');")
        
        await page.goto("http://localhost:5173/sales")
        await page.wait_for_timeout(3000)
        
        await page.screenshot(path="scratch/screenshot_sales.png")
        print("Screenshot taken.")
        
        await browser.close()

asyncio.run(run())
