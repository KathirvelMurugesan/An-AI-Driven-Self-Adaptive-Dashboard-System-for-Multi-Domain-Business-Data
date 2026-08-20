"""
AI Insights Service - Handles Ollama integration and insight generation.
"""
import json
import logging
import time
from typing import Optional, Dict, Any, List
from datetime import datetime
from app.core.ollama_config import ollama_config
from app.core.config import settings
from app.services.sales_service import get_sales
from app.services.inventory_service import get_inventory
from app.services.finance_service import get_finances
from app.services.customer_service import get_customers

logger = logging.getLogger(__name__)


class AIInsightsService:
    """Service for generating AI insights using Ollama."""
    
    def __init__(self):
        self.client = None
        self.model = settings.OLLAMA_MODEL
        self.enabled = settings.AI_INSIGHTS_ENABLED
        self._cache = {}  # {key: (timestamp, data)}
        self._cache_ttl = 300  # 5 minutes
        self._initialize_client()
    
    def _initialize_client(self):
        """Initialize Ollama client."""
        if not self.enabled:
            logger.info("AI Insights disabled via settings")
            return
        
        try:
            self.client = ollama_config.get_client()
            if self.client:
                logger.info(f"Ollama client initialized with model: {self.model}")
        except Exception as e:
            logger.warning(f"Failed to initialize Ollama client: {e}")
            self.client = None
    
    def is_available(self) -> bool:
        """Check if AI service is available."""
        if not self.enabled:
            return False
        return ollama_config.is_available()
    
    async def _fetch_context_data(self, context: Optional[str], user_id: Optional[str]) -> Dict[str, Any]:
        """Fetch real DB data based on context name with time-based summaries."""
        data = {}
        now = datetime.utcnow()
        try:
            # Helper to check if a date is within X days
            def is_within_days(date_str, days):
                if not date_str: return False
                try:
                    # Handle both string and datetime objects
                    dt = date_str if isinstance(date_str, datetime) else datetime.fromisoformat(str(date_str).replace('Z', '+00:00'))
                    # Ensure dt is naive for comparison if now is naive, or both aware
                    if dt.tzinfo: dt = dt.replace(tzinfo=None)
                    return (now - dt).days <= days
                except: return False

            if context == "inventory":
                items = await get_inventory()
                total_value = sum(float(i.get("price", 0)) * float(i.get("quantity", 0)) for i in items)
                low_stock = [i for i in items if float(i.get("quantity", 0)) < 10]
                data = {
                    "total_items": len(items),
                    "total_inventory_value": round(total_value, 2),
                    "low_stock_count": len(low_stock),
                    "low_stock_items": [{"name": i.get("productName", i.get("name", "Unknown")), "qty": i.get("quantity", 0)} for i in low_stock[:5]],
                    "sample_items": [{"name": i.get("productName", i.get("name", "Unknown")), "qty": i.get("quantity", 0), "price": i.get("price", 0)} for i in items[:15]]
                }
            elif context == "sales" and user_id:
                sales = await get_sales(user_id)
                last_7_days_rev = sum(float(s.get("totalAmount", 0)) for s in sales if is_within_days(s.get("dateOfPurchase"), 7))
                prev_7_days_rev = sum(float(s.get("totalAmount", 0)) for s in sales if is_within_days(s.get("dateOfPurchase"), 14) and not is_within_days(s.get("dateOfPurchase"), 7))
                
                data = {
                    "total_revenue": round(sum(float(s.get("totalAmount", 0)) for s in sales), 2),
                    "last_7_days_revenue": round(last_7_days_rev, 2),
                    "revenue_growth_7d": round(((last_7_days_rev - prev_7_days_rev) / prev_7_days_rev * 100) if prev_7_days_rev > 0 else 0, 2),
                    "top_products": sorted(list(set([s.get("productName") for s in sales])), key=lambda x: sum(float(s.get("totalAmount", 0)) for s in sales if s.get("productName") == x), reverse=True)[:5],
                    "recent_sales": [{"item": s.get("productName"), "amt": s.get("totalAmount"), "date": s.get("dateOfPurchase")} for s in sales[:10]]
                }
            elif context == "finance" and user_id:
                finance = await get_finances(user_id)
                l7_income = sum(float(f.get("amount", 0)) for f in finance if f.get("type") == "income" and is_within_days(f.get("transactionDate"), 7))
                l7_expense = sum(float(f.get("amount", 0)) for f in finance if f.get("type") == "expense" and is_within_days(f.get("transactionDate"), 7))
                
                data = {
                    "last_7_days_income": round(l7_income, 2),
                    "last_7_days_expense": round(l7_expense, 2),
                    "last_7_days_net": round(l7_income - l7_expense, 2),
                    "total_net_profit": round(sum(float(f.get("amount", 0)) if f.get("type") == "income" else -float(f.get("amount", 0)) for f in finance), 2),
                    "recent_transactions": [{"type": f.get("type"), "cat": f.get("category"), "amt": f.get("amount"), "date": f.get("transactionDate")} for f in finance[:10]]
                }
            elif context == "customer" and user_id:
                customers = await get_customers(user_id)
                data = {
                    "total_customers": len(customers),
                    "avg_spend": round(sum(float(c.get("totalSpent", 0)) for c in customers) / len(customers), 2) if customers else 0,
                    "top_customers": [{"name": c.get("customerName"), "spent": c.get("totalSpent")} for c in sorted(customers, key=lambda x: float(x.get("totalSpent", 0)), reverse=True)[:5]]
                }
        except Exception as e:
            logger.warning(f"Failed to fetch context data for '{context}': {e}")
        return data

    async def chat(self, query: str, context: Optional[str] = None,
                   context_data: Optional[Dict[str, Any]] = None,
                   user_id: Optional[str] = None) -> Optional[str]:
        """
        Generate a response to a natural language query using real DB data.
        """
        if not self.client or not self.enabled:
            return self._generate_fallback_response(query)

        try:
            # Auto-fetch live dashboard data
            live_data = await self._fetch_context_data(context, user_id)
            if context_data:
                live_data.update(context_data)

            context_prompt = f"\n\nLIVE BUSINESS DATA:\n{json.dumps(live_data, indent=2, default=str)}" if live_data else ""

            # Check if user wants a "deep" answer
            is_deep_query = any(word in query.lower() for word in ["deep", "detail", "explain", "why", "elaborate", "more"])

            system_prompt = (
                "You are 'Nova', the Advanced BI AI for Unified Business Suite.\n\n"
                "Rules:\n"
                "1. INITIAL RESPONSE LIMIT: Your answer MUST be 4 lines maximum unless the user explicitly asks for details, more info, or uses words like 'deeply'.\n"
                "2. PROBLEM & FIX: If the user asks about a loss, decline, or problem, state exactly WHAT happened and suggest a specific FIX based on data.\n"
                "3. ACCURACY: Use the provided LIVE BUSINESS DATA. Mention real numbers (revenue, stock levels, etc.).\n"
                "4. DEEP DIVE: If (and only if) the user asks to go 'deep' or for 'more details', ignore the 4-line limit and provide a comprehensive analysis with bullet points.\n"
                "5. PERSONALITY: Professional, data-driven, and proactive."
            )

            prompt = f"{system_prompt}\n\nUser Question: {query}{context_prompt}\n\nNova's Response:"

            response = self.client.generate(
                model=self.model,
                prompt=prompt,
                stream=False
            )

            return response.get("response", "").strip()

        except Exception as e:
            logger.error(f"Error in AI chat: {e}")
            return self._generate_fallback_response(query)

    def _generate_fallback_response(self, query: str) -> str:
        """Fallback response when AI service is unavailable."""
        query_lower = query.lower()
        if any(word in query_lower for word in ["hi", "hello", "hey"]):
            return "Hello! I'm Nova, your AI assistant. Currently, my advanced processing core (Ollama) is offline, but I can still help you navigate the dashboard!"
        
        if "sale" in query_lower:
            return "It looks like you're asking about sales. Without my AI core active, I recommend checking the Sales Dashboard for real-time revenue and product performance metrics."
        
        if "inventory" in query_lower or "stock" in query_lower:
            return "For inventory questions, the Smart Stock Optimization view provides detailed insights into your current stock levels and reorder needs."
            
        return "I'm sorry, but my AI processing engine (Ollama) is currently unavailable. Please ensure the service is running on your machine to enable full analytical capabilities."
    
    async def generate_sales_insights(self, context: Dict[str, Any], user_id: str) -> List[str]:
        """Generate insights for sales dashboard using real data with caching."""
        cache_key = f"sales_insights_{user_id}_{context.get('time_period', 'monthly')}"
        
        # Check cache
        if cache_key in self._cache:
            timestamp, data = self._cache[cache_key]
            if time.time() - timestamp < self._cache_ttl:
                logger.info(f"Returning cached sales insights for user {user_id}")
                return data

        if not self.client or not self.enabled:
            return self._get_default_sales_insights()
        
        try:
            # Fetch real sales data if not provided
            sales_data = await get_sales(user_id)
            
            insights = []
            
            # Insight 1: Top performing products and revenue analysis
            prompt = f"""Analyze this real business sales data. Identify the top 3 products by revenue and comment on the overall sales health.
Be professional, concise, and specific. Use numbers where possible.

Sales data: {json.dumps(sales_data[:20], indent=2, default=str)}

Insight:"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            insight = response.get("response", "").strip()
            if insight:
                insights.append(f"📊 {insight}")
            
            # Insight 2: Trends and Recommendations
            prompt = f"""Based on this sales data, identify one clear growth trend and provide one actionable recommendation for next month.
Sales data: {json.dumps(sales_data[:20], indent=2, default=str)}

Trend & Recommendation:"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            trend = response.get("response", "").strip()
            if trend:
                insights.append(f"💡 {trend}")
            
            result = insights if insights else self._get_default_sales_insights()
            
            # Save to cache
            self._cache[cache_key] = (time.time(), result)
            return result
        
        except Exception as e:
            logger.error(f"Error generating sales insights: {e}")
            return self._get_default_sales_insights()
    
    async def generate_finance_insights(self, context: Dict[str, Any], user_id: str) -> List[str]:
        """Generate insights for finance dashboard using real data with caching."""
        cache_key = f"finance_insights_{user_id}_{context.get('time_period', 'monthly')}"
        
        # Check cache
        if cache_key in self._cache:
            timestamp, data = self._cache[cache_key]
            if time.time() - timestamp < self._cache_ttl:
                logger.info(f"Returning cached finance insights for user {user_id}")
                return data

        if not self.client or not self.enabled:
            return self._get_default_finance_insights()
        
        try:
            finance_data = await get_finances(user_id)
            insights = []
            
            prompt = f"""Analyze this financial data. Comment on cash flow, profitability, and identify any unusual expense patterns.
Finance data: {json.dumps(finance_data[:20], indent=2, default=str)}

Financial Analysis:"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            assessment = response.get("response", "").strip()
            if assessment:
                insights.append(f"💰 {assessment}")
            
            result = insights if insights else self._get_default_finance_insights()
            
            # Save to cache
            self._cache[cache_key] = (time.time(), result)
            return result
        
        except Exception as e:
            logger.error(f"Error generating finance insights: {e}")
            return self._get_default_finance_insights()
            
    async def generate_forecasting_insights(self, context: Dict[str, Any], user_id: str) -> List[str]:
        """Generate forecasting insights using real data with caching."""
        cache_key = f"forecasting_insights_{user_id}_{context.get('time_period', 'monthly')}"
        
        # Check cache
        if cache_key in self._cache:
            timestamp, data = self._cache[cache_key]
            if time.time() - timestamp < self._cache_ttl:
                logger.info(f"Returning cached forecasting insights for user {user_id}")
                return data

        if not self.client or not self.enabled:
            return ["📈 Analyze historical revenue to predict future growth.", "💡 Consider seasonal trends when planning budgets."]
        
        try:
            finance_data = await get_finances(user_id)
            sales_data = await get_sales(user_id)
            insights = []
            
            prompt = f"""Analyze this historical financial and sales data and provide predictive forecasting insights.
Provide two clear predictions for the upcoming month: one for expected revenue trends and one for major expense risks.
Finance data sample: {json.dumps(finance_data[:10], indent=2, default=str)}
Sales data sample: {json.dumps(sales_data[:10], indent=2, default=str)}

Forecasting Insights (start each with an emoji):"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            assessment = response.get("response", "").strip()
            
            # Split the response into separate insights if there are newlines or bullets
            lines = [line.strip() for line in assessment.split('\n') if line.strip() and len(line) > 10]
            
            for line in lines[:2]:
                # ensure it starts with emoji if ollama forgot
                if not any(char in line for char in ['📈', '🔮', '💡', '⚠️', '💰']):
                    line = f"🔮 {line}"
                insights.append(line)
            
            result = insights if insights else ["📈 Revenue is projected to maintain a steady growth trajectory."]
            
            # Save to cache
            self._cache[cache_key] = (time.time(), result)
            return result
        
        except Exception as e:
            logger.error(f"Error generating forecasting insights: {e}")
            return ["📈 Failed to generate forecast. Please check historical data volume."]
    
    async def generate_inventory_insights(self, context: Dict[str, Any], user_id: str) -> List[str]:
        """Generate insights for inventory dashboard using real data with caching."""
        cache_key = f"inventory_insights_{user_id}_{context.get('time_period', 'monthly')}"
        
        # Check cache
        if cache_key in self._cache:
            timestamp, data = self._cache[cache_key]
            if time.time() - timestamp < self._cache_ttl:
                logger.info(f"Returning cached inventory insights for user {user_id}")
                return data

        if not self.client or not self.enabled:
            return self._get_default_inventory_insights()
        
        try:
            inventory_data = await get_inventory()
            insights = []
            
            prompt = f"""Analyze this inventory data. Identify low stock items, overstocked items, and suggest replenishment priorities.
Inventory data: {json.dumps(inventory_data[:20], indent=2, default=str)}

Inventory Analysis:"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            health = response.get("response", "").strip()
            if health:
                insights.append(f"📦 {health}")
            
            result = insights if insights else self._get_default_inventory_insights()
            
            # Save to cache
            self._cache[cache_key] = (time.time(), result)
            return result
        
        except Exception as e:
            logger.error(f"Error generating inventory insights: {e}")
            return self._get_default_inventory_insights()
    
    async def generate_customer_insights(self, context: Dict[str, Any], user_id: str) -> List[str]:
        """Generate insights for customer dashboard using real data with caching."""
        cache_key = f"customer_insights_{user_id}_{context.get('time_period', 'monthly')}"
        
        # Check cache
        if cache_key in self._cache:
            timestamp, data = self._cache[cache_key]
            if time.time() - timestamp < self._cache_ttl:
                logger.info(f"Returning cached customer insights for user {user_id}")
                return data

        if not self.client or not self.enabled:
            return self._get_default_customer_insights()
        
        try:
            customer_data = await get_customers(user_id)
            insights = []
            
            prompt = f"""Analyze this customer data. Segment the customers by value and suggest retention strategies for each segment.
Customer data: {json.dumps(customer_data[:20], indent=2, default=str)}

Customer Segmentation & Strategy:"""
            
            response = self.client.generate(model=self.model, prompt=prompt, stream=False)
            segment = response.get("response", "").strip()
            if segment:
                insights.append(f"👥 {segment}")
            
            result = insights if insights else self._get_default_customer_insights()
            
            # Save to cache
            self._cache[cache_key] = (time.time(), result)
            return result
        
        except Exception as e:
            logger.error(f"Error generating customer insights: {e}")
            return self._get_default_customer_insights()
    
    def _get_default_sales_insights(self) -> List[str]:
        """Return default insights when AI is unavailable."""
        return [
            "📊 Analyze your top-performing products by revenue and quantity sold",
            "📈 Track sales trends across different time periods and regions",
            "💡 Use region-based filtering to identify geographic opportunities"
        ]
    
    def _get_default_finance_insights(self) -> List[str]:
        """Return default finance insights when AI is unavailable."""
        return [
            "💰 Monitor cash flow to ensure business liquidity",
            "📋 Review profit margins and cost structure regularly",
            "📊 Track accounts receivable and payable aging"
        ]
    
    def _get_default_inventory_insights(self) -> List[str]:
        """Return default inventory insights when AI is unavailable."""
        return [
            "📦 Optimize stock levels to balance availability and storage costs",
            "🎯 Monitor inventory turnover rates by product category",
            "⚠️ Set up alerts for low-stock items to prevent stockouts"
        ]
    
    def _get_default_customer_insights(self) -> List[str]:
        """Return default customer insights when AI is unavailable."""
        return [
            "👥 Focus on retaining high-value customers with loyalty programs",
            "🤝 Identify at-risk customers and re-engage them proactively",
            "📈 Grow lifetime value through personalized recommendations"
        ]


# Global service instance
ai_service = AIInsightsService()
