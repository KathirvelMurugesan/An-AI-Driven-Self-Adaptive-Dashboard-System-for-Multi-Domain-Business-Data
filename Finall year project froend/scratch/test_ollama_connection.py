
import requests
import json

def test_ollama():
    url = "http://localhost:11434/api/tags"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            print("Ollama is RUNNING.")
            models = response.json().get("models", [])
            print(f"Available models: {[m['name'] for m in models]}")
        else:
            print(f"Ollama returned status code: {response.status_code}")
    except Exception as e:
        print(f"Failed to connect to Ollama at {url}: {e}")

if __name__ == "__main__":
    test_ollama()
