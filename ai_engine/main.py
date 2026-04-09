from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from routes import router
from utils.helpers import get_logger

logger = get_logger("main")

app = FastAPI(
    title="InterviewTwin AI Engine", 
    description="Production-grade decoupled ML pipeline for Speech and Semantic analytics.",
    version="1.0.0"
)

# Robust CORS Configuration suitable for an isolated API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Standalone API, restrict as necessary in deployment
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global unified Exception capturing ensures the server NEVER crashes 
# and always sends parsable structured error responses.
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.critical(f"FATAL UNHANDLED EXCEPTION on {request.method} {request.url}: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={
            "error": "Critical Engine Failure", 
            "details": "The AI service encountered an unrecoverable exception but managed to catch it safely."
        }
    )

app.include_router(router)

@app.get("/")
def health_check():
    return {"status": "AI Engine is completely initialized and ready."}

if __name__ == "__main__":
    import uvicorn
    # Use port 8001 to distinguish from the primary backend running on 8000
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
