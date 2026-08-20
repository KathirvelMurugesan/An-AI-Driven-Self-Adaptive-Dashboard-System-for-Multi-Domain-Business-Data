"""
API routes for AI chat and insights endpoints.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from typing import Optional
from datetime import datetime

from app.api.deps import get_current_user
from app.schemas.ai_chat import (
    AIChatRequest, 
    AIChatResponse, 
    AIInsightsRequest,
    AIInsightsResponse,
    AIInsight,
    ErrorResponse
)
from app.services.ai_insights_service import ai_service


router = APIRouter(
    prefix="/api/ai",
    tags=["ai"],
    responses={
        401: {"model": ErrorResponse, "description": "Unauthorized"},
        503: {"model": ErrorResponse, "description": "Service unavailable"}
    }
)


@router.post(
    "/chat",
    response_model=AIChatResponse,
    summary="Chat with AI about dashboard data",
    description="Ask natural language questions about sales, finance, inventory, or customer data"
)
async def ai_chat(
    request: AIChatRequest,
    current_user: dict = Depends(get_current_user)
) -> AIChatResponse:
    """
    Chat endpoint for natural language queries about business data.
    
    Requires authentication. Pass JWT token in Authorization header.
    
    Example:
    - Query: "What are the top selling products?"
    - Context: "sales"
    - Returns: AI-generated response with insights
    """
    
    # Check if AI service is available
    if not ai_service.is_available():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI service is not available. Please ensure Ollama is running on localhost:11434"
        )
    
    try:
        # Generate response from AI using live dashboard data
        user_id = str(current_user["_id"])
        response_text = await ai_service.chat(
            query=request.query,
            context=request.context,
            context_data=request.chart_data,
            user_id=user_id
        )
        
        if not response_text:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to generate AI response"
            )
        
        return AIChatResponse(
            query=request.query,
            response=response_text,
            context=request.context,
            tokens_used=None  # Can be added when tracking token usage
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing chat request: {str(e)}"
        )


@router.get(
    "/insights/sales",
    response_model=AIInsightsResponse,
    summary="Get AI insights for sales dashboard"
)
async def get_sales_insights(
    time_period: Optional[str] = "monthly",
    current_user: dict = Depends(get_current_user)
) -> AIInsightsResponse:
    """
    Generate AI insights for sales dashboard.
    
    Returns actionable insights about sales trends, top products, and recommendations.
    """
    
    try:
        # Get insights from AI service
        user_id = str(current_user["_id"])
        insight_texts = await ai_service.generate_sales_insights(
            context={"time_period": time_period},
            user_id=user_id
        )
        
        # Convert to structured response
        insights = [
            AIInsight(
                title=text.split('\n')[0][:50],  # Extract title from first line
                description=text,
                confidence=0.8
            )
            for text in insight_texts
        ]
        
        summary = f"Generated {len(insights)} key insights for sales analysis. " \
                  "Review insights to identify trends and optimization opportunities."
        
        return AIInsightsResponse(
            report_type="sales",
            insights=insights,
            summary=summary,
            generated_at=datetime.utcnow().isoformat() + "Z"
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating sales insights: {str(e)}"
        )


@router.get(
    "/insights/finance",
    response_model=AIInsightsResponse,
    summary="Get AI insights for finance dashboard"
)
async def get_finance_insights(
    time_period: Optional[str] = "monthly",
    current_user: dict = Depends(get_current_user)
) -> AIInsightsResponse:
    """
    Generate AI insights for finance dashboard.
    
    Returns insights about financial health, key metrics, and recommendations.
    """
    
    try:
        user_id = str(current_user["_id"])
        insight_texts = await ai_service.generate_finance_insights(
            context={"time_period": time_period},
            user_id=user_id
        )
        
        insights = [
            AIInsight(
                title=text.split('\n')[0][:50],
                description=text,
                confidence=0.8
            )
            for text in insight_texts
        ]
        
        summary = f"Generated {len(insights)} key insights for financial analysis. " \
                  "Review to understand financial performance and identify optimization areas."
        
        return AIInsightsResponse(
            report_type="finance",
            insights=insights,
            summary=summary,
            generated_at=datetime.utcnow().isoformat() + "Z"
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating finance insights: {str(e)}"
        )


@router.get(
    "/insights/forecasting",
    response_model=AIInsightsResponse,
    summary="Get AI predictive forecasting insights"
)
async def get_forecasting_insights(
    time_period: Optional[str] = "monthly",
    current_user: dict = Depends(get_current_user)
) -> AIInsightsResponse:
    """
    Generate AI predictive forecasting insights.
    
    Returns predictive analysis based on historical financial and sales data.
    """
    
    try:
        user_id = str(current_user["_id"])
        insight_texts = await ai_service.generate_forecasting_insights(
            context={"time_period": time_period},
            user_id=user_id
        )
        
        insights = [
            AIInsight(
                title=text.split('\n')[0][:50],
                description=text,
                confidence=0.85
            )
            for text in insight_texts
        ]
        
        summary = f"Generated {len(insights)} predictive forecasts. " \
                  "Use these projections to optimize budget allocation and inventory planning."
        
        return AIInsightsResponse(
            report_type="forecasting",
            insights=insights,
            summary=summary,
            generated_at=datetime.utcnow().isoformat() + "Z"
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating forecasting insights: {str(e)}"
        )


@router.get(
    "/insights/inventory",
    response_model=AIInsightsResponse,
    summary="Get AI insights for inventory dashboard"
)
async def get_inventory_insights(
    time_period: Optional[str] = "monthly",
    current_user: dict = Depends(get_current_user)
) -> AIInsightsResponse:
    """
    Generate AI insights for inventory dashboard.
    
    Returns insights about stock health and optimization opportunities.
    """
    
    try:
        user_id = str(current_user["_id"])
        insight_texts = await ai_service.generate_inventory_insights(
            context={"time_period": time_period},
            user_id=user_id
        )
        
        insights = [
            AIInsight(
                title=text.split('\n')[0][:50],
                description=text,
                confidence=0.8
            )
            for text in insight_texts
        ]
        
        summary = f"Generated {len(insights)} key insights for inventory analysis. " \
                  "Focus on stock optimization and preventing stockouts."
        
        return AIInsightsResponse(
            report_type="inventory",
            insights=insights,
            summary=summary,
            generated_at=datetime.utcnow().isoformat() + "Z"
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating inventory insights: {str(e)}"
        )


@router.get(
    "/insights/customer",
    response_model=AIInsightsResponse,
    summary="Get AI insights for customer dashboard"
)
async def get_customer_insights(
    time_period: Optional[str] = "monthly",
    current_user: dict = Depends(get_current_user)
) -> AIInsightsResponse:
    """
    Generate AI insights for customer dashboard.
    
    Returns insights about customer segments and engagement opportunities.
    """
    
    try:
        user_id = str(current_user["_id"])
        insight_texts = await ai_service.generate_customer_insights(
            context={"time_period": time_period},
            user_id=user_id
        )
        
        insights = [
            AIInsight(
                title=text.split('\n')[0][:50],
                description=text,
                confidence=0.8
            )
            for text in insight_texts
        ]
        
        summary = f"Generated {len(insights)} key insights for customer analysis. " \
                  "Focus on retention and lifetime value growth."
        
        return AIInsightsResponse(
            report_type="customer",
            insights=insights,
            summary=summary,
            generated_at=datetime.utcnow().isoformat() + "Z"
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating customer insights: {str(e)}"
        )


@router.get(
    "/health",
    summary="Check AI service health"
)
async def check_ai_health():
    """
    Health check endpoint for AI service.
    
    Returns availability status and service info.
    """
    return {
        "status": "available" if ai_service.is_available() else "unavailable",
        "ollama_url": ai_service.client is not None,
        "model": ai_service.model,
        "enabled": ai_service.enabled
    }
