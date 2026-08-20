# AI Insights Integration Guide

## Overview
This guide shows how to integrate AI Insights panels into each dashboard in your project.

## Quick Start

### 1. Import the required components
```jsx
import AIInsightsPanel from '../../../components/AIInsightsPanel'
import aiChatService from '../../../services/aiChatService'
```

### 2. Add to your component JSX
```jsx
<AIInsightsPanel 
  title="Financial AI Insights" 
  fetchInsights={() => aiChatService.getFinanceInsights('monthly')}
/>
```

---

## Integration by Dashboard

### Financial Dashboard
**File:** `financial-dashboard/src/components/Dashboard.jsx`

**Where to add:** After the KPI cards section (after line 192)

**Code snippet:**
```jsx
{/* AI Insights Section */}
{activeTab === 'Overview' && (
  <div className="mt-8">
    <AIInsightsPanel 
      title="Financial AI Insights" 
      fetchInsights={() => aiChatService.getFinanceInsights('monthly')}
    />
  </div>
)}
```

**Required imports (add at top):**
```jsx
import AIInsightsPanel from '../../../components/AIInsightsPanel'
import aiChatService from '../../../services/aiChatService'
```

---

### Inventory Dashboard
**File:** `inventory-dashboard/src/components/Dashboard.jsx`

**Where to add:** After charts section

**Code snippet:**
```jsx
<AIInsightsPanel 
  title="Inventory AI Insights" 
  fetchInsights={() => aiChatService.getInventoryInsights('monthly')}
/>
```

---

### Customer Insights Dashboard
**File:** `customer-insights-dashboard/src/components/SegmentsPage.jsx`

**Where to add:** After existing segments display

**Code snippet:**
```jsx
<AIInsightsPanel 
  title="Customer AI Insights" 
  fetchInsights={() => aiChatService.getCustomerInsights('monthly')}
/>
```

---

### Sales Dashboard
**File:** `sales-dashboard/src/components/Dashboard.jsx`

**Where to add:** After sales metrics

**Code snippet:**
```jsx
<AIInsightsPanel 
  title="Sales AI Insights" 
  fetchInsights={() => aiChatService.getSalesInsights('monthly')}
/>
```

---

## ChatBot Widget

The ChatBotWidget is already integrated into your main layout and will be available on all pages automatically.

**File:** `src/shared/Layout.jsx`

The widget:
- Appears as a floating button in the bottom-right corner
- Opens a chat panel when clicked
- Allows natural language queries about your business data
- Matches your project's dark theme and glassmorphism design
- Requires authentication (uses stored JWT token)

### ChatBot Context Parameter

For more contextual responses, you can pass dashboard context to the widget:

```jsx
<ChatBotWidget context="sales" />
```

Available contexts:
- `"sales"` - Sales dashboard context
- `"finance"` - Finance dashboard context
- `"inventory"` - Inventory dashboard context
- `"customer"` - Customer insights context

---

## Features

### 1. AI Chat Bot (`/api/ai/chat`)
- Natural language questions about dashboard data
- Supports multiple contexts (sales, finance, inventory, customer)
- Optional chart data for contextual analysis
- Requires authentication

### 2. AI Insights Endpoints

#### Sales Insights (`/api/ai/insights/sales`)
- Top performing products
- Sales trends and patterns
- Actionable recommendations
- Parameters: `time_period` (daily/weekly/monthly/yearly)

#### Finance Insights (`/api/ai/insights/finance`)
- Financial health assessment
- Key financial metrics
- P&L and cash flow analysis
- Parameters: `time_period`

#### Inventory Insights (`/api/ai/insights/inventory`)
- Stock health assessment
- Inventory optimization opportunities
- Turnover analysis
- Parameters: `time_period`

#### Customer Insights (`/api/ai/insights/customer`)
- Customer segment analysis
- Engagement opportunities
- Lifetime value recommendations
- Parameters: `time_period`

### 3. Health Check (`/api/ai/health`)
- Check if AI service is available
- Returns: `{ status, ollama_url, model, enabled }`

---

## Styling

All components match your existing theme:
- **Dark background:** #0B1120
- **Card background:** #151F32
- **Primary accent:** #6366f1 (Indigo)
- **Glass effect:** Tailwind CSS with backdrop blur
- **Animations:** Lucide React icons and Framer Motion

---

## Configuration

### Environment Variables (`.env`)
```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
AI_INSIGHTS_ENABLED=true
```

### Ollama Setup
1. Install Ollama from https://ollama.ai
2. Run: `ollama pull llama3`
3. Start service: `ollama serve`
4. Verify: `curl http://localhost:11434/api/tags`

---

## Error Handling

The components gracefully handle:
- **Ollama unavailable:** Shows helpful error message with setup instructions
- **Authentication failed:** Prompts user to log in again
- **Network errors:** Displays error state with retry option
- **Empty data:** Shows fallback insights based on data type

---

## Performance Tips

1. **Lazy load insights:** Use the refresh button to load only when needed
2. **Caching:** Consider caching insights for 5-10 minutes
3. **Streaming responses:** For long responses, consider streaming from backend
4. **Rate limiting:** Backend can enforce per-user request limits

---

## Testing

### Test Chat Endpoint
```bash
curl -X POST http://localhost:8000/api/ai/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"query": "What are my top products?", "context": "sales"}'
```

### Test Insights Endpoint
```bash
curl http://localhost:8000/api/ai/insights/sales \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Test Health Check
```bash
curl http://localhost:8000/api/ai/health
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "AI service is offline" | Ensure Ollama is running: `ollama serve` |
| 401 Unauthorized | Check JWT token in localStorage |
| Empty responses | Check Ollama model is loaded: `ollama pull llama3` |
| Slow responses | Ollama responses can take 5-10s; check server performance |
| CORS errors | Backend CORS is already configured for all origins |

---

## Next Steps

1. Add `AIInsightsPanel` to each dashboard
2. Test with Ollama running locally
3. Adjust prompts in `ai_insights_service.py` for better responses
4. Deploy Ollama to production (cloud or on-premises)
5. Consider implementing response caching for performance
6. Add rate limiting if scaling to many users
