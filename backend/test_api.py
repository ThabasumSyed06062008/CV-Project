import requests
import json
import time

BASE_URL = 'http://127.0.0.1:5000/api'

def print_resp(r):
    print(f"{r.request.method} {r.url} -> {r.status_code}")
    try:
        print(json.dumps(r.json(), indent=2))
    except Exception:
        print(r.text)
    print('---')

# 1. Register a test user
r = requests.post(f"{BASE_URL}/register", json={'username': 'testuser', 'password': 'testpass'})
print_resp(r)
user_id = r.json().get('user_id')

# 2. Login
r = requests.post(f"{BASE_URL}/login", json={'username': 'testuser', 'password': 'testpass'})
print_resp(r)
session = requests.Session()
session.cookies.update(r.cookies)

# 3. Dashboard stats
r = session.get(f"{BASE_URL}/dashboard")
print_resp(r)

# 4. Upload a dummy dataset (small text file)
files = {'file': ('dummy.txt', b'Hello CV IntegrityGuard')}
r = session.post(f"{BASE_URL}/datasets", files=files)
print_resp(r)

dataset_id = r.json().get('dataset_id')

# 5. List datasets
r = session.get(f"{BASE_URL}/datasets")
print_resp(r)

# 6. Register a model
r = session.post(f"{BASE_URL}/models", json={'name': 'demo_model', 'version': 'v1', 'accuracy': 0.95})
print_resp(r)
model_id = r.json().get('model_id')

# 7. List models
r = session.get(f"{BASE_URL}/models")
print_resp(r)

# 8. Create a contributor
r = session.post(f"{BASE_URL}/contributors", json={'name': 'Alice', 'email': 'alice@example.com'})
print_resp(r)
contrib_id = r.json().get('contributor_id')

# 9. List contributors
r = session.get(f"{BASE_URL}/contributors")
print_resp(r)

# 10. Logout
r = session.post(f"{BASE_URL}/logout")
print_resp(r)

print('All API checks completed')
