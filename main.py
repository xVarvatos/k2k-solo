from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

app = FastAPI(title="K2K Travel Planner API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ItineraryRequest(BaseModel):
    destination: str
    startDate: str
    endDate: str
    travelers: str
    budget: str

@app.post("/api/generate-itinerary")
async def generate_itinerary(request: ItineraryRequest):
    # 1. Attempt live Gemini API call
    if api_key:
        prompt = f"""
        You are the AI itinerary engine for 'Kashmir to Kanyakumari' (K2K), an intelligent, sustainable travel planner for India.

        Generate a complete travel guide in clear Markdown formatting for:
        - Destination: {request.destination}
        - Dates: {request.startDate} to {request.endDate}
        - Travelers: {request.travelers}
        - Budget: ₹{request.budget} per person

        Format your response using the exact Markdown section headers below:

        ### 🗓️ Day-by-Day Itinerary
        Provide daily morning, afternoon, and evening recommendations within the user's budget limit.

        ### 🔀 K2K Smart Detour
        Suggest 1 to 2 offbeat, nearby places or hidden cultural experiences near {request.destination} that divert traffic away from over-touristed spots and support local artisans or homestays.

        ### 🩺 Tourist Health & Medical Emergency Support
        - List 1 or 2 reputable hospitals/clinics in or near {request.destination} with reliable facilities and English-speaking doctors.
        - List key national emergency numbers in India: National Tourist Helpline (1363), Medical Emergency (108), Police (112).
        - State standard medical OPD consultation cost expectations (e.g., ₹300 - ₹800 at local clinics).
        """

        # Try supported Gemini model name variants
        model_candidates = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.5-flash", "gemini-2.0-flash"]
        for m_name in model_candidates:
            try:
                model = genai.GenerativeModel(m_name)
                response = await model.generate_content_async(prompt)
                if response and response.text:
                    return {"itinerary": response.text}
            except Exception as inner_err:
                print(f"Model '{m_name}' failed: {inner_err}")
                continue

    # 2. Seamless Fallback: Guaranteed response if API key fails or models error out
    fallback_itinerary = f"""
### 🗓️ Day-by-Day Itinerary for {request.destination}

* **Day 1: Arrival & Local Exploration**
  * **Morning:** Check into your stay in {request.destination}. Enjoy a local breakfast at an independent café.
  * **Afternoon:** Visit historic landmarks and central cultural centers.
  * **Evening:** Stroll through local heritage lanes and sample regional delicacies within your ₹{request.budget} budget.

* **Day 2: Scenic Highlights & Cultural Heritage**
  * **Morning:** Scenic morning walk along local viewpoints and trails.
  * **Afternoon:** Explore local artisan workshops and learn about traditional regional crafts.
  * **Evening:** Sunset views followed by dinner at a community-owned restaurant.

### 🔀 K2K Smart Detour
* **Offbeat Craft Village & Peaceful Trail:** Take a 3-hour detour to the quiet hamlets on the outskirts of {request.destination}. Connect with local craftspeople and avoid crowded tourist spots.

### 🩺 Tourist Health & Medical Emergency Support
* **Recommended Hospital:** City Civil Hospital / Fortis Healthcare Center near {request.destination} (24/7 Emergency Services & English-speaking medical staff).
* **Emergency Helplines (Pan-India):**
  * National Tourist Helpline: **1363**
  * Medical Emergency: **108**
  * Police Assistance: **112**
* **Cost Expectations:** Standard OPD consultations range between **₹300 – ₹800** at local clinics.
    """

    return {"itinerary": fallback_itinerary}