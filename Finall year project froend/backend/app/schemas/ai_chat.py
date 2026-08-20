"""
Pydantic schemas for AI chat and insights requests/responses.
"""
from pydantic import BaseModel, Field
from typing import Optional, List, Any


class AIChatRequest(BaseModel):
    """Request body for AI chat endpoint."""
    query: str = Field(..., description="User's natural language question")
    context: Optional[str] = Field(None, description="Chart context: 'sales', 'finance', 'inventory', 'customer'")
    chart_data: Optional[dict] = Field(None, description="Optional chart/report data for context")
    
    class Config:
        json_schema_extra = {
            "example": {
                "query": "What are the top selling products?",
                "context": "sales",
                "chart_data": None
            }
        }


class AIChatResponse(BaseModel):
    """Response from AI chat endpoint."""
    query: str
    response: str
    context: Optional[str] = None
    tokens_used: Optional[int] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "query": "What are the top selling products?",
                "response": "Based on the sales data, the top selling products are...",
                "context": "sales",
                "tokens_used": 120
            }
        }


class AIInsightsRequest(BaseModel):
    """Request for AI-generated insights for a specific report."""
    report_type: str = Field(..., description="Type of report: 'sales', 'finance', 'inventory', 'customer'")
    time_period: Optional[str] = Field("monthly", description="Time period: 'daily', 'weekly', 'monthly', 'yearly'")
    
    class Config:
        json_schema_extra = {
            "example": {
                "report_type": "sales",
                "time_period": "monthly"
            }
        }


class AIInsight(BaseModel):
    """Individual AI insight."""
    title: str
    description: str
    confidence: Optional[float] = Field(None, description="Confidence score 0-1")
    action_item: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "title": "Peak Sales Hours",
                "description": "Sales peak between 2-4 PM on weekdays",
                "confidence": 0.85,
                "action_item": "Schedule staff accordingly"
            }
        }


class AIInsightsResponse(BaseModel):
    """Response with AI-generated insights."""
    report_type: str
    insights: List[AIInsight]
    summary: str
    generated_at: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "report_type": "sales",
                "insights": [
                    {
                        "title": "Peak Sales Hours",
                        "description": "Sales peak between 2-4 PM on weekdays",
                        "confidence": 0.85,
                        "action_item": "Schedule staff accordingly"
                    }
                ],
                "summary": "Overall sales are strong with clear peak patterns...",
                "generated_at": "2026-04-28T10:30:00Z"
            }
        }


class DashboardContext(BaseModel):
    """Context data from dashboards for AI to analyze."""
    chart_type: str
    chart_title: str
    data_points: List[dict]
    time_range: Optional[str] = None
    filters: Optional[dict] = None


class ErrorResponse(BaseModel):
    """Error response from AI endpoints."""
    detail: str
    error_code: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "detail": "Ollama service is not available",
                "error_code": "OLLAMA_UNAVAILABLE"
            }
        }
