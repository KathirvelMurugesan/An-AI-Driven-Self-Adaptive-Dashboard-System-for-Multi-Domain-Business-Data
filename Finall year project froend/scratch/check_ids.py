import json
import urllib.request

try:
    with urllib.request.urlopen('http://localhost:8000/api/sales/') as response:
        data = response.read()
        sales = json.loads(data)
        ids = [s.get('_id') for s in sales]
        print(f"Total sales: {len(sales)}")
        print(f"IDs: {ids}")
        # Also check other fields that might indicate a duplicate
        samples = []
        for s in sales:
            samples.append({
                'id': s.get('_id'),
                'product': s.get('productName'),
                'total': s.get('totalAmount'),
                'date': s.get('dateOfPurchase')
            })
        print(f"Samples: {json.dumps(samples, indent=2)}")
except Exception as e:
    print(f"Error: {e}")
