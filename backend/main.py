from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal

app = FastAPI(title="Calculator API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CalculationRequest(BaseModel):
    num1: float
    num2: float
    operation: Literal["add", "subtract", "multiply", "divide"]


class CalculationResponse(BaseModel):
    result: float
    expression: str


@app.get("/")
async def root():
    return {"message": "Calculator API is running"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/calculate", response_model=CalculationResponse)
async def calculate(request: CalculationRequest):
    num1 = request.num1
    num2 = request.num2
    operation = request.operation

    if operation == "add":
        result = num1 + num2
        expression = f"{num1} + {num2} = {result}"
    elif operation == "subtract":
        result = num1 - num2
        expression = f"{num1} - {num2} = {result}"
    elif operation == "multiply":
        result = num1 * num2
        expression = f"{num1} × {num2} = {result}"
    elif operation == "divide":
        if num2 == 0:
            raise HTTPException(status_code=400, detail="Division by zero is not allowed")
        result = num1 / num2
        expression = f"{num1} ÷ {num2} = {result}"
    else:
        raise HTTPException(status_code=400, detail="Invalid operation")

    return CalculationResponse(result=result, expression=expression)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
