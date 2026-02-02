
import requests
import json
import re


def parse_llm_json(raw_text: str) -> dict:
    # Remove markdown code fences
    cleaned = raw_text.strip()

    # Remove ```json or ``` at start
    cleaned = re.sub(r"^```json\s*", "", cleaned)
    cleaned = re.sub(r"^```\s*", "", cleaned)

    # Remove ending ```
    cleaned = re.sub(r"\s*```$", "", cleaned)

    # Now parse JSON
    return json.loads(cleaned)










OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "phi3"


def call_llm(text: str):
    prompt = f"""
You are a risk analysis assistant.
Analyze the following description and return JSON only:
based on the description, identify potential risks, their severity (Low, Medium, High), and provide a brief summary.and add single below categories .

- Configuration Issue
- Data Issue
- Integration Failure
- Security / Access
- Unknown

give P1, P2, P3 severity based on the risk level.

Return the response in the following JSON format no extra text don't add json and ```:


{{
  "severity": "",
  "summary": "",
  "Category": ""
}}

Description:
{text}
"""
    
    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL_NAME,
            "prompt": prompt,
            "stream": False,
            "options": {
                "temperature": 0.2
            }
        },
        timeout=60
    )


    parsed_response = parse_llm_json(response.json()["response"])
    return parsed_response


  