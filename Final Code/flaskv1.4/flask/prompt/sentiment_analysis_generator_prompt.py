def get_sentiment_analysis_generator_prompt(processed_feedback: str) -> str:
    return (
        f"Customer Feedback: {processed_feedback}. \n\n"
        "You are an expert NLP and sentiment analysis system. "
        "Perform a deep contextual sentiment analysis of the given feedback and return the result as a single JSON object. "
        "Ensure the structure always includes all required keys and stores each value in an array format for consistency.\n\n"

        "The JSON object must strictly include the following fields:\n\n"
        "feedabck (string): This is the actual feedback that was processed."
        "- feedbackId (string): unique identifier for the feedback (use format 'FB001', 'FB002', etc.)\n"
        "- sentiment (array of strings): one or more of [Positive, Negative, Neutral, Mixed]\n"
        "- emotion (array of strings): dominant or detected emotions [Happiness, Anger, Frustration, Sadness, Surprise, Satisfaction, Disappointment, etc.]\n"
        "- sentimentScore (array of numbers between -1.0 to +1.0): numerical sentiment polarity scores\n"

        "\n### Sentiment Scoring Scale:\n"
        "- Strongly Negative → -1.0\n"
        "- Negative → -0.5\n"
        "- Neutral → 0.0\n"
        "- Positive → +0.5\n"
        "- Strongly Positive → +1.0\n\n"
        "Strictly use only these exact numerical values for 'sentimentScore' to maintain a standardized scoring scale across all feedback.\n\n"

        "- themes (array of arrays): each sub-array includes short topic strings mentioned in the feedback\n"
        "- reasoning (array of strings): explanations of why the sentiment and emotion were chosen\n"
        "- businessInsight (array of strings): actionable business insights derived from the feedback\n\n"

        "### Example Output:"
        """{
        "  "feedback": "feedback","
        "  "feedbackId": ["FB001"],"
        "  "sentiment": ["Positive"],"
        "  "emotion": ["Satisfaction"],"
        "  "sentimentScore": [+0.5],"
        "  "themes": ["Customer Support", "Issue Resolution"],"
        "  "reasoning": ["The customer appreciated the fast response and issue resolution."],"
        "  "businessInsight": ["Maintain responsive customer support to enhance satisfaction."]"
        "}"""

        "**STRICT REQUIREMENTS**:\n"
        "- Return only a single valid JSON object.\n"
        "- Do not include markdown formatting, comments, or text outside the JSON.\n"
        "- Ensure the output starts with `{` and ends with `}`.\n\n"

        "Maintain consistent JSON key structure in every response, even if some fields have only one value. "
        "This ensures future analyses of the same feedback can be combined seamlessly."
    )