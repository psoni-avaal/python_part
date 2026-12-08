
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def home():
    return {"message": "Welcome to Python Calculator API"}

@app.get("/add")
def addition(num1: float, num2: float):
    result = num1 + num2
    return {
        "operation": "addition",
        "num1": num1,
        "num2": num2,
        "result": result
    }

@app.get("/subtract")
def subtraction(num1: float, num2: float):
    result = num1 - num2
    return {
        "operation": "subtraction",
        "num1": num1,
        "num2": num2,
        "result": result
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
