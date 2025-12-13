import os

API_BASE_URL = os.getenv('API_BASE_URL', '')
API_KEY = os.getenv('API_KEY', '')
USECASE_NAME = os.getenv('', '')
DEBUG = os.getenv('DEBUG', 'false').lower() == 'true'

def get_llm_config():
    return {
        "api_base_url": API_BASE_URL,
        "api_key": API_KEY,
        "usecase_name": USECASE_NAME,
        "debug": DEBUG,
        "verify_ssl":False,
        "timeout": 60,
    }