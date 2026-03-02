from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone
import pandas as pd
import csv
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    if 'client' in globals() and client:
        client.close()
        logging.info("MongoDB connection closed")


ROOT_DIR = Path(__file__).parent
env_path = ROOT_DIR / '.env'
if env_path.exists():
    load_dotenv(env_path)
else:
    logging.warning(f".env file not found at {env_path}")

# MongoDB connection settings
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'jishnu_db')

try:
    client = AsyncIOMotorClient(mongo_url, serverSelectionTimeoutMS=2000)
    db = client[db_name]
    logging.info(f"Initialized MongoDB client for {mongo_url}")
except Exception as e:
    logging.error(f"Failed to initialize MongoDB client: {e}")
    db = None

CSV_FILE = ROOT_DIR / 'contacts.csv'
BLOGS_FILE = ROOT_DIR / 'blogs_backup.json'

def save_blog_local(blog_data: dict):
    try:
        import json
        blogs = []
        if BLOGS_FILE.exists():
            with open(BLOGS_FILE, 'r', encoding='utf-8') as f:
                blogs = json.load(f)
        
        # Check if updating or adding
        existing_idx = next((i for i, b in enumerate(blogs) if b['id'] == blog_data['id']), -1)
        if existing_idx >= 0:
            blogs[existing_idx] = blog_data
        else:
            blogs.append(blog_data)
            
        with open(BLOGS_FILE, 'w', encoding='utf-8') as f:
            json.dump(blogs, f, indent=4)
        logging.info("Saved blog to local backup")
    except Exception as e:
        logging.error(f"Failed to save blog locally: {e}")

def delete_blog_local(blog_id: str):
    try:
        import json
        if not BLOGS_FILE.exists():
            return
        with open(BLOGS_FILE, 'r', encoding='utf-8') as f:
            blogs = json.load(f)
        blogs = [b for b in blogs if b['id'] != blog_id]
        with open(BLOGS_FILE, 'w', encoding='utf-8') as f:
            json.dump(blogs, f, indent=4)
        logging.info(f"Deleted blog {blog_id} from local backup")
    except Exception as e:
        logging.error(f"Failed to delete blog locally: {e}")

def save_to_csv(data: dict):
    file_exists = CSV_FILE.exists()
    try:
        with open(CSV_FILE, mode='a', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=data.keys())
            if not file_exists:
                writer.writeheader()
            writer.writerow(data)
        logging.info(f"Saved contact to CSV: {CSV_FILE}")
    except Exception as e:
        logging.error(f"Failed to save to CSV: {e}")

async def send_to_google_sheets(data: dict):
    webhook_url = os.environ.get('GOOGLE_SHEETS_WEBHOOK_URL')
    if not webhook_url:
        return
    
    try:
        import requests
        # Convert datetime to string for JSON serialization if needed
        json_data = {k: str(v) if isinstance(v, datetime) else v for k, v in data.items()}
        response = requests.post(webhook_url, json=json_data, timeout=5)
        if response.status_code == 200:
            logging.info("Successfully sent data to Google Sheets")
        else:
            logging.warning(f"Google Sheets webhook returned {response.status_code}")
    except Exception as e:
        logging.error(f"Failed to send to Google Sheets: {e}")

# Create the main app with lifespan
app = FastAPI(lifespan=lifespan)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: str = ""
    lookingFor: str = ""
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    company: str = ""
    lookingFor: str = ""
    message: str

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    excerpt: str
    category: str
    readTime: str
    image: str = ""
    content: str
    date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    category: str
    readTime: str
    image: str = ""
    content: str

class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    client: str
    industry: str
    category: str
    tagline: str
    tags: List[str]
    problem: str
    solution: str
    impact: List[str]
    image: str = ""
    liveUrl: str = ""
    codeUrl: str = ""

class Certification(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    issuer: str
    year: str
    image: str = ""
    status: str = "Certified"
    secondaryColor: str = ""
    category: str = "Professional"

class Experience(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    role: str
    company: str
    year: str
    achievement: str
    type: str = "Work" # Work, Internship

class Education(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    degree: str
    institution: str
    year: str
    description: str = ""
    grade: str = ""

# Local Storage Helpers
PROJECTS_FILE = ROOT_DIR / 'projects_backup.json'
CERTS_FILE = ROOT_DIR / 'certs_backup.json'
EXP_FILE = ROOT_DIR / 'experience_backup.json'
EDU_FILE = ROOT_DIR / 'education_backup.json'

def save_local_json(file_path, data, identifier='id'):
    try:
        import json
        items = []
        if file_path.exists():
            with open(file_path, 'r', encoding='utf-8') as f:
                items = json.load(f)
        
        existing_idx = next((i for i, item in enumerate(items) if item[identifier] == data[identifier]), -1)
        if existing_idx >= 0:
            items[existing_idx] = data
        else:
            items.append(data)
            
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(items, f, indent=4)
        logging.info(f"Saved to {file_path.name}")
    except Exception as e:
        logging.error(f"Failed to save locally: {e}")

def delete_local_json(file_path, item_id, identifier='id'):
    try:
        import json
        if not file_path.exists():
            return
        with open(file_path, 'r', encoding='utf-8') as f:
            items = json.load(f)
        items = [item for item in items if item[identifier] != item_id]
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(items, f, indent=4)
        logging.info(f"Deleted {item_id} from {file_path.name}")
    except Exception as e:
        logging.error(f"Failed to delete locally: {e}")

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    if db is not None:
        try:
            await db.status_checks.insert_one(doc)
            logging.info("Saved status check to MongoDB")
        except Exception as e:
            logging.error(f"MongoDB status save failed: {e}")
            
    return status_obj

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    msg_dict = input.model_dump()
    msg_obj = ContactMessage(**msg_dict)
    doc = msg_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    # Always save to CSV (Excel compatible)
    save_to_csv(doc)
    
    # Try sending to Google Sheets if configured
    await send_to_google_sheets(doc)
    
    # Try saving to MongoDB if available
    if db is not None:
        try:
            await db.contact_messages.insert_one(doc)
            logging.info("Saved to MongoDB")
        except Exception as e:
            logging.error(f"MongoDB save failed: {e}")
            # We don't fail the request since we have the CSV
            
    return msg_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = []
    if db is not None:
        try:
            status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB status fetch failed: {e}")
            
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = []
    if db is not None:
        try:
            messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB contact fetch failed: {e}")
            
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    return messages

@api_router.delete("/contact/{msg_id}")
async def delete_contact_message(msg_id: str):
    if db is not None:
        try:
            await db.contact_messages.delete_one({"id": msg_id})
            logging.info(f"Deleted contact message {msg_id} from MongoDB")
        except Exception as e:
            logging.error(f"MongoDB contact delete failed: {e}")
    return {"status": "success"}

@api_router.post("/blogs", response_model=BlogPost)
async def create_blog_post(input: BlogPostCreate):
    blog_dict = input.model_dump()
    blog_obj = BlogPost(**blog_dict)
    doc = blog_obj.model_dump()
    doc['date'] = doc['date'].isoformat()
    
    # Always save locally as backup
    save_blog_local(doc)
    
    if db is not None:
        try:
            await db.blogs.insert_one(doc)
            logging.info("Saved blog to MongoDB")
        except Exception as e:
            logging.error(f"MongoDB blog save failed: {e}")
    
    return blog_obj

@api_router.put("/blogs/{blog_id}", response_model=BlogPost)
async def update_blog_post(blog_id: str, input: BlogPostCreate):
    # Check for existing
    update_data = input.model_dump()
    update_data['date'] = datetime.now(timezone.utc).isoformat()
    update_data['id'] = blog_id
    
    # Update local
    save_blog_local(update_data)
    
    if db is not None:
        try:
            await db.blogs.update_one({"id": blog_id}, {"$set": update_data})
            logging.info(f"Updated blog {blog_id} in MongoDB")
        except Exception as e:
            logging.error(f"MongoDB blog update failed: {e}")
    
    return BlogPost(**update_data)

@api_router.delete("/blogs/{blog_id}")
async def delete_blog_post(blog_id: str):
    # Delete local
    delete_blog_local(blog_id)
    
    if db is not None:
        try:
            await db.blogs.delete_one({"id": blog_id})
            logging.info(f"Deleted blog {blog_id} from MongoDB")
        except Exception as e:
            logging.error(f"MongoDB blog delete failed: {e}")
    
    return {"status": "success", "message": f"Blog {blog_id} deleted"}

@api_router.get("/blogs", response_model=List[BlogPost])
async def get_blogs():
    blogs_list = []
    
    # Try MongoDB first
    if db is not None:
        try:
            blogs_list = await db.blogs.find({}, {"_id": 0}).sort("date", -1).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB fetch failed: {e}")
    
    # Fallback/Merge with local if list is empty or db down
    if not blogs_list and BLOGS_FILE.exists():
        try:
            import json
            with open(BLOGS_FILE, 'r', encoding='utf-8') as f:
                blogs_list = json.load(f)
                blogs_list.sort(key=lambda x: x['date'], reverse=True)
        except Exception as e:
            logging.error(f"Local backup fetch failed: {e}")

    for blog in blogs_list:
        if isinstance(blog['date'], str):
            blog['date'] = datetime.fromisoformat(blog['date'])
            
    return blogs_list

# Projects CRUD
@api_router.post("/projects", response_model=Project)
async def create_project(input: Project):
    doc = input.model_dump()
    save_local_json(PROJECTS_FILE, doc)
    if db is not None:
        try:
            await db.projects.insert_one(doc)
        except Exception as e:
            logging.error(f"MongoDB 프로젝트 저장 실패: {e}")
    return input

@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects_list = []
    if db is not None:
        try:
            projects_list = await db.projects.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB fetch failed: {e}")
    if not projects_list and PROJECTS_FILE.exists():
        import json
        with open(PROJECTS_FILE, 'r', encoding='utf-8') as f:
            projects_list = json.load(f)
    return projects_list

@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, input: Project):
    doc = input.model_dump()
    doc['id'] = project_id
    save_local_json(PROJECTS_FILE, doc)
    if db is not None:
        try:
            await db.projects.update_one({"id": project_id}, {"$set": doc})
        except Exception as e:
            logging.error(f"MongoDB 프로젝트 업데이트 실패: {e}")
    return Project(**doc)

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    delete_local_json(PROJECTS_FILE, project_id)
    if db is not None:
        try:
            await db.projects.delete_one({"id": project_id})
        except Exception as e:
            logging.error(f"MongoDB 프로젝트 삭제 실패: {e}")
    return {"status": "success"}

# Certifications CRUD
@api_router.post("/certifications", response_model=Certification)
async def create_cert(input: Certification):
    doc = input.model_dump()
    save_local_json(CERTS_FILE, doc)
    if db is not None:
        try:
            await db.certifications.insert_one(doc)
        except Exception as e:
            logging.error(f"MongoDB 인증서 저장 실패: {e}")
    return input

@api_router.get("/certifications", response_model=List[Certification])
async def get_certs():
    certs_list = []
    if db is not None:
        try:
            certs_list = await db.certifications.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB fetch failed: {e}")
    if not certs_list and CERTS_FILE.exists():
        import json
        with open(CERTS_FILE, 'r', encoding='utf-8') as f:
            certs_list = json.load(f)
    return certs_list

@api_router.put("/certifications/{cert_id}", response_model=Certification)
async def update_cert(cert_id: str, input: Certification):
    doc = input.model_dump()
    doc['id'] = cert_id
    save_local_json(CERTS_FILE, doc)
    if db is not None:
        try:
            await db.certifications.update_one({"id": cert_id}, {"$set": doc})
        except Exception as e:
            logging.error(f"MongoDB 인증서 업데이트 실패: {e}")
    return Certification(**doc)

@api_router.delete("/certifications/{cert_id}")
async def delete_cert(cert_id: str):
    delete_local_json(CERTS_FILE, cert_id)
    if db is not None:
        try:
            await db.certifications.delete_one({"id": cert_id})
        except Exception as e:
            logging.error(f"MongoDB 인증서 삭제 실패: {e}")
    return {"status": "success"}

# Experience CRUD
@api_router.post("/experience", response_model=Experience)
async def create_exp(input: Experience):
    doc = input.model_dump()
    save_local_json(EXP_FILE, doc)
    if db is not None:
        try:
            await db.experience.insert_one(doc)
        except Exception as e:
            logging.error(f"MongoDB 경험 저장 실패: {e}")
    return input

@api_router.get("/experience", response_model=List[Experience])
async def get_exp():
    exp_list = []
    if db is not None:
        try:
            exp_list = await db.experience.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB fetch failed: {e}")
    if not exp_list and EXP_FILE.exists():
        import json
        with open(EXP_FILE, 'r', encoding='utf-8') as f:
            exp_list = json.load(f)
    return exp_list

@api_router.put("/experience/{exp_id}", response_model=Experience)
async def update_exp(exp_id: str, input: Experience):
    doc = input.model_dump()
    doc['id'] = exp_id
    save_local_json(EXP_FILE, doc)
    if db is not None:
        try:
            await db.experience.update_one({"id": exp_id}, {"$set": doc})
        except Exception as e:
            logging.error(f"MongoDB 경험 업데이트 실패: {e}")
    return Experience(**doc)

@api_router.delete("/experience/{exp_id}")
async def delete_exp(exp_id: str):
    delete_local_json(EXP_FILE, exp_id)
    if db is not None:
        try:
            await db.experience.delete_one({"id": exp_id})
        except Exception as e:
            logging.error(f"MongoDB 경험 삭제 실패: {e}")
    return {"status": "success"}

# Education CRUD
@api_router.post("/education", response_model=Education)
async def create_edu(input: Education):
    doc = input.model_dump()
    save_local_json(EDU_FILE, doc)
    if db is not None:
        try:
            await db.education.insert_one(doc)
        except Exception as e:
            logging.error(f"MongoDB 교육 저장 실패: {e}")
    return input

@api_router.get("/education", response_model=List[Education])
async def get_edu():
    edu_list = []
    if db is not None:
        try:
            edu_list = await db.education.find({}, {"_id": 0}).to_list(1000)
        except Exception as e:
            logging.error(f"MongoDB fetch failed: {e}")
    if not edu_list and EDU_FILE.exists():
        import json
        with open(EDU_FILE, 'r', encoding='utf-8') as f:
            edu_list = json.load(f)
    return edu_list

@api_router.put("/education/{edu_id}", response_model=Education)
async def update_edu(edu_id: str, input: Education):
    doc = input.model_dump()
    doc['id'] = edu_id
    save_local_json(EDU_FILE, doc)
    if db is not None:
        try:
            await db.education.update_one({"id": edu_id}, {"$set": doc})
        except Exception as e:
            logging.error(f"MongoDB 교육 업데이트 실패: {e}")
    return Education(**doc)

@api_router.delete("/education/{edu_id}")
async def delete_edu(edu_id: str):
    delete_local_json(EDU_FILE, edu_id)
    if db is not None:
        try:
            await db.education.delete_one({"id": edu_id})
        except Exception as e:
            logging.error(f"MongoDB 교육 삭제 실패: {e}")
    return {"status": "success"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)