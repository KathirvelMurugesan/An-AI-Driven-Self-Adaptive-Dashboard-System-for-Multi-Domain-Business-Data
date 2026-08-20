const API_BASE_URL = 'http://localhost:8001/api';

const aiChatService = {
    async checkHealth() {
        try {
            const response = await fetch(`${API_BASE_URL}/ai/health`);
            if (response.ok) {
                return await response.json();
            }
            return { status: 'unavailable' };
        } catch (error) {
            return { status: 'unavailable' };
        }
    },

    async chat(message, context = 'general', chartData = null) {
        try {
            const authData = localStorage.getItem('admin_auth');
            const token = authData ? JSON.parse(authData).token : '';
            
            const response = await fetch(`${API_BASE_URL}/ai/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    query: message,
                    context: context,
                    chartData: chartData
                })
            });

            if (!response.ok) throw new Error('AI Service Unavailable');
            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('Chat Error:', error);
            throw new Error("I'm having trouble connecting to my brain right now. Please try again later!");
        }
    }
};

export default aiChatService;
