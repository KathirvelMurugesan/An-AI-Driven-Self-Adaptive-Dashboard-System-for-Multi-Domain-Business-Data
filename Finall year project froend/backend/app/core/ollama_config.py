"""
Ollama configuration and client setup for AI insights generation.
"""
from typing import Optional
import logging

logger = logging.getLogger(__name__)


class OllamaConfig:
    """Configuration for Ollama service connection."""
    
    def __init__(
        self,
        base_url: str = "http://localhost:11434",
        model: str = "llama2",
        timeout: int = 60
    ):
        self.base_url = base_url
        self.model = model
        self.timeout = timeout
    
    def get_client(self):
        """Get or create Ollama client."""
        try:
            from ollama import Client
            return Client(host=self.base_url)
        except ImportError:
            logger.error("ollama package not installed. Install with: pip install ollama")
            return None
    
    def is_available(self) -> bool:
        """Check if Ollama service is available."""
        try:
            import requests
            response = requests.get(f"{self.base_url}/api/tags", timeout=2)
            return response.status_code == 200
        except Exception as e:
            logger.warning(f"Ollama service check failed: {e}")
            return False


# Default instance
ollama_config = OllamaConfig()
