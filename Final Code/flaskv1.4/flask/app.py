from flask import Flask, request, jsonify
from flask_cors import CORS

from prompt.sentiment_analysis_generator_prompt import get_sentiment_analysis_generator_prompt
from llm.sentiment_analysis_generator_llm import generate_sentiment_analysis_with_llm
from nlp.Text_PreProcessing import textProcessing as tp # import text pre-processor
from nlp.Text_Summarizer import textSummarizer as ts # import text summarizer

app = Flask(__name__)
CORS(app)

@app.route('/')
def index():
    return jsonify({"message": "Welcome to the AI-driven Testing Assistant API"})

@app.route('/generate_sentiment_analysis', methods=['GET','POST'])
def generate_sentiment_analysis():
    try:
        data = request.get_json(force=True)
        feedback = data.get('feedback')
        feedback = tp.processText(feedback)  # <--- clean-up the feedback
        feedback = ts.textSummarizing(feedback)  # <--- summarize feedback
        # print("Feedback:\n", feedback)
        if not feedback or not feedback.strip():
            return jsonify({"error": "Feedback text is required"}), 400
        # Generate prompt for the LLM
        prompt = get_sentiment_analysis_generator_prompt(feedback)
        print("prompt: " + prompt)
        # Generate sentiment analysis using LLM
        sentiment_analysis = generate_sentiment_analysis_with_llm(prompt)
        # sentiment_analysis = "abc123"
        if not sentiment_analysis:
            return jsonify({"error": "No response received from LLM"}), 502
        return jsonify({"sentiment_analysis": sentiment_analysis}), 200

    except Exception as e:
        return jsonify({"error": f"Internal Server Error: {str(e)}"}), 500

if __name__ == '__main__': 
    app.run(debug=True)