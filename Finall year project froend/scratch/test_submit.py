import requests

res = requests.post('http://localhost:8001/api/auth/login', json={'email': 'admin@kkenterprise.com', 'password': 'password123'})
print("Login:", res.status_code, res.text)
if res.status_code == 200:
    token = res.json().get('access_token')
    
    payload = {
        "productCode": "dr124",
        "productName": "pen",
        "skuId": "ds124",
        "quantity": 1,
        "purchasePrice": 1951,
        "sellingPrice": 2000,
        "category": "General",
        "region": "Localsalem"
    }
    
    headers = {"Authorization": f"Bearer {token}"}
    res2 = requests.post('http://localhost:8001/api/inventory/', json=payload, headers=headers)
    print("Submit:", res2.status_code, res2.text)
