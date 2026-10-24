from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
# Load environment variables
load_dotenv()

# Add this debug line:
print(f"DEBUG - Is my API key loading? {os.getenv('GEMINI_API_KEY') is not None}")

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Initialize FastAPI
app = FastAPI(title="K2K Travel Planner API")

# Enable CORS so your frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins during development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define the expected data structure from the frontend
class ItineraryRequest(BaseModel):
    destination: str
    startDate: str
    endDate: str
    travelers: str
    budget: str

@app.post("/api/generate-itinerary")
async def generate_itinerary(request: ItineraryRequest):
    try:
        # Basic prompt without K2K USPs yet
        prompt = f"""
        Create a simple, day-by-day travel itinerary for {request.destination} 
        from {request.startDate} to {request.endDate} for {request.travelers} 
        with a budget of ₹{request.budget}. Provide a clean text breakdown of daily activities.
        """

        model = genai.GenerativeModel("gemini-3.8-flash")
        
        # Using the async version of the Gemini call for maximum performance
        response = await model.generate_content_async(prompt)
        
        return {"itinerary": response.text}

    except Exception as e:
        print(f"AI Error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate itinerary")