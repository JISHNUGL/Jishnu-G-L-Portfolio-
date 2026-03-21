from pymongo import MongoClient
import uuid

client = MongoClient('mongodb://localhost:27017')
db = client['jishnu_db']
collection = db['certifications']

new_certs = [
  {
    "id": "mon-1",
    "name": "Partner Implementation Consultant",
    "issuer": "monday.com partner academy",
    "year": "2026",
    "image": "/images/certifications/monday-51086916.png",
    "status": "Certified",
    "category": "Professional"
  },
  {
    "id": "mon-2",
    "name": "Advanced Workflow Badge",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086917.png",
    "status": "Certified",
    "category": "Badge"
  },
  {
    "id": "mon-3",
    "name": "monday CRM official product training for implementer Partners",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086914.png",
    "status": "Certified",
    "category": "Professional"
  },
  {
    "id": "mon-4",
    "name": "monday.com work management badge",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086913.png",
    "status": "Certified",
    "category": "Badge"
  },
  {
    "id": "mon-5",
    "name": "monday service Technical Certification",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086918.png",
    "status": "Certified",
    "category": "Professional"
  },
  {
    "id": "mon-6",
    "name": "Service delivery foundations",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086919.png",
    "status": "Certified",
    "category": "Professional"
  },
  {
    "id": "mon-7",
    "name": "Service delivery admin",
    "issuer": "monday.com",
    "year": "2026",
    "image": "/images/certifications/monday-51086920.png",
    "status": "Certified",
    "category": "Professional"
  },
  {
    "id": "sagi-1",
    "name": "SuperAGI Certification",
    "issuer": "SuperAGI",
    "year": "2026",
    "image": "https://placehold.co/400x400/ffffff/ef4444?text=SuperAGI",
    "status": "Certified",
    "category": "Professional"
  }
]

# Check if they exist already to avoid duplicates
for cert in new_certs:
    existing = collection.find_one({"id": cert["id"]})
    if not existing:
        collection.insert_one(cert)
        print(f"Inserted: {cert['name']}")
    else:
        # Update if it exists
        collection.update_one({"id": cert["id"]}, {"$set": cert})
        print(f"Updated: {cert['name']}")

print("Done inserting new certifications.")
