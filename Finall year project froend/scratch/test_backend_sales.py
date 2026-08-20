import urllib.request
import json

def test_fetch():
    try:
        url = 'http://localhost:8000/api/sales/'
        with urllib.request.urlopen(url) as response:
            status = response.getcode()
            print(f"Status Code: {status}")
            data = json.loads(response.read().decode())
            print("Data received (count):", len(data))
            if len(data) > 0:
                print("First item sample:", json.dumps(data[0], indent=2))
    except Exception as e:
        print(f"Connection failed: {e}")

if __name__ == "__main__":
    test_fetch()
