from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime, timedelta
import numpy as np
from collections import deque

app = FastAPI(title="MindBridge VR Therapy Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TherapySession(BaseModel):
    session_id: str
    patient_id: str
    therapy_type: str
    level: int
    start_time: str
    end_time: Optional[str]
    vitals: Dict[str, List[float]]
    anxiety_scores: List[int]

class VitalsData(BaseModel):
    heart_rate: float
    stress_level: float
    anxiety_level: float
    timestamp: str

class TherapyEngine:
    def __init__(self):
        self.sessions = {}
        self.patients = {}
        self.vitals_history = deque(maxlen=10000)
        
    def create_session(self, session: TherapySession):
        self.sessions[session.session_id] = session.dict()
        return session.session_id
    
    def update_vitals(self, session_id: str, vitals: VitalsData):
        if session_id not in self.sessions:
            raise HTTPException(status_code=404, detail="Session not found")
        
        self.sessions[session_id]['vitals']['heart_rate'].append(vitals.heart_rate)
        self.sessions[session_id]['vitals']['stress_level'].append(vitals.stress_level)
        self.sessions[session_id]['vitals']['anxiety_level'].append(vitals.anxiety_level)
        self.vitals_history.append({
            "session_id": session_id,
            **vitals.dict()
        })
        
        return {"status": "updated"}
    
    def calculate_anxiety_reduction(self, session_id: str) -> float:
        if session_id not in self.sessions:
            raise HTTPException(status_code=404, detail="Session not found")
        
        anxiety_scores = self.sessions[session_id]['anxiety_scores']
        if len(anxiety_scores) < 2:
            return 0.0
        
        initial = anxiety_scores[0]
        final = anxiety_scores[-1]
        reduction = ((initial - final) / initial) * 100 if initial > 0 else 0.0
        return round(reduction, 2)
    
    def get_therapy_recommendation(self, patient_id: str) -> Dict:
        patient_sessions = [s for s in self.sessions.values() if s['patient_id'] == patient_id]
        
        if not patient_sessions:
            return {"recommendation": "Start with Level 1 exposure"}
        
        last_session = patient_sessions[-1]
        reduction = self.calculate_anxiety_reduction(last_session['session_id'])
        
        if reduction > 50:
            return {"recommendation": "Advance to next level", "next_level": last_session['level'] + 1}
        elif reduction > 30:
            return {"recommendation": "Continue current level", "next_level": last_session['level']}
        else:
            return {"recommendation": "Repeat current level", "next_level": last_session['level']}

therapy_engine = TherapyEngine()

@app.on_event("startup")
async def startup_event():
    therapy_engine.create_session(TherapySession(
        session_id="S001",
        patient_id="P001",
        therapy_type="Acrophobia",
        level=3,
        start_time=datetime.now().isoformat(),
        end_time=None,
        vitals={"heart_rate": [], "stress_level": [], "anxiety_level": []},
        anxiety_scores=[78, 65, 52, 38, 32]
    ))

@app.get("/")
async def root():
    return {
        "name": "MindBridge VR Therapy Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Virtual reality exposure therapy management system"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/session/create")
async def create_session(session: TherapySession):
    session_id = therapy_engine.create_session(session)
    return {"session_id": session_id, "status": "created"}

@app.get("/session/{session_id}")
async def get_session(session_id: str):
    if session_id not in therapy_engine.sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    return therapy_engine.sessions[session_id]

@app.post("/vitals/update")
async def update_vitals(session_id: str, vitals: VitalsData):
    return therapy_engine.update_vitals(session_id, vitals)

@app.get("/session/{session_id}/reduction")
async def get_anxiety_reduction(session_id: str):
    return {"reduction_percentage": therapy_engine.calculate_anxiety_reduction(session_id)}

@app.get("/patient/{patient_id}/recommendation")
async def get_recommendation(patient_id: str):
    return therapy_engine.get_therapy_recommendation(patient_id)

@app.get("/sessions")
async def get_sessions():
    return {"sessions": list(therapy_engine.sessions.values())}

@app.get("/metrics")
async def get_metrics():
    total_sessions = len(therapy_engine.sessions)
    avg_reduction = np.mean([
        therapy_engine.calculate_anxiety_reduction(sid)
        for sid in therapy_engine.sessions.keys()
    ]) if total_sessions > 0 else 0
    
    return {
        "total_sessions": total_sessions,
        "average_anxiety_reduction": round(avg_reduction, 2),
        "active_sessions": sum(1 for s in therapy_engine.sessions.values() if s['end_time'] is None),
        "total_vitals_records": len(therapy_engine.vitals_history)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
