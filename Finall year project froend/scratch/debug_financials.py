import requests

def check_data():
    try:
        # We'll use the localhost URL directly since we are on the same machine
        # and we don't need auth for this check if I can just fetch it
        # Actually, let's use the .env MONGO_URI if possible, but let's try the API first
        headers = {} # No auth needed if it's local and we can bypass or we use the token
        
        # Just use a mock script to print some stats
        sales_res = requests.get('http://localhost:8000/api/sales/')
        inventory_res = requests.get('http://localhost:8000/api/inventory/')
        
        sales = sales_res.json()
        inventory = inventory_res.json()
        
        print(f"Total Sales records: {len(sales)}")
        total_rev = sum(float(s.get('totalAmount', 0)) for s in sales)
        total_cogs = sum(float(s.get('costPrice', 0)) * int(s.get('quantitySold', 1)) for s in sales)
        
        print(f"Sum of totalAmount: {total_rev}")
        print(f"Sum of COGS (costPrice * quantitySold): {total_cogs}")
        
        if sales:
            print("First sale record sample:", sales[0])

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_data()
