import requests
import json
from llm.config_llm import get_llm_config
 
def generate_sentiment_analysis_with_llm(processed_feedback, max_tokens = 2000):
    config = get_llm_config()
   
    payload = {
        "model": config["usecase_name"],
        "messages": [
            {
                "role": "user",
                "content": processed_feedback
            }
        ],
        "max_tokens": max_tokens
    }
   
    url = f"{config['api_base_url']}/api/v1/chat/completions?debug={config['debug']}"
    headers = {
        "Authorization": f"Bearer {config['api_key']}",
        "Content-Type": "application/json"
    }
 
    try:
        response = requests.post(
            url,
            headers=headers,
            data=json.dumps(payload),
            timeout=config.get("timeout", 60),
            verify=config.get("verify_ssl", True)
        )
 
    except requests.exceptions.SSLError as e:
        print("SSL Certificate Error:", e)
        raise Exception(
            "SSL verification failed. The server certificate may be expired "
            "or invalid. Set verify_ssl=False in config as a temporary fix, "
            "but the real fix is renewing the certificate."
        )
 
    except requests.exceptions.RequestException as e:
        print("Request Error:", e)
        raise Exception(f"Failed calling LLM API: {e}")
 
    # ------------------------ RESPONSE HANDLING ------------------------ #
 
    if response.status_code == 200:
        try:
            data = response.json()
            content = data["choices"][0]["message"]["content"]
 
            total_tokens = data.get("usage", {}).get("total_tokens")
            if total_tokens:
                print(f"Total tokens used: {total_tokens}")
 
            return content
 
        except (json.JSONDecodeError, KeyError) as e:
            print("Raw response:", response.text)
            raise Exception(f"Invalid JSON response from LLM API: {e}")
 
    else:
        print("Error from LLM API:", response.text)
        raise Exception(f"Error {response.status_code}: {response.reason}")


# import requests
# import json
# from llm.config_llm import get_llm_config

# def generate_sentiment_analysis_with_llm(processed_feedback, max_tokens = 2000):
#     config = get_llm_config()
    
#     payload = {
#         "model": config["usecase_name"],
#         "messages": [
#             {
#                 "role": "user",
#                 "content": processed_feedback
#             }
#         ],
#         "max_tokens": max_tokens
#     }
    
#     url = f"{config['api_base_url']}/api/v1/chat/completions?debug={config['debug']}"
#     headers = {
#         "Authorization": f"Bearer {config['api_key']}",
#         "Content-Type": "application/json"
#     }

#     response = requests.post(url, headers=headers, data=json.dumps(payload))

#     if response.status_code == 200:
#         try:
#             data = response.json()
#             print(data)
#             content = data['choices'][0]['message']['content']
#             total_tokens = data['usage']['total_tokens']
#             print(f"Total tokens: {total_tokens}")
#             return content
#         except json.JSONDecodeError:
#             raise Exception("Failed to decode JSON response.")
#     else:
#         raise Exception(f"Error: {response.status_code}, {response.reason}")