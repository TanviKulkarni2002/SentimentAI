from sumy.parsers.plaintext import PlaintextParser
from sumy.nlp.tokenizers import Tokenizer
from sumy.summarizers.lsa import LsaSummarizer

def textSummarizing(text):
    """
    Summarizing a large amount of data to retain more important details from data
    """
    # Step 1: Parse the text for summarization
    parser = PlaintextParser.from_string(text, Tokenizer("english"))
    summarizer = LsaSummarizer()

    # Step 2: Summarize into 5 sentences (or adjust as needed)
    summary = summarizer(parser.document, 15)

    # Step 3: Convert summary sentences into a single string
    summary_text = " ".join(str(sentence) for sentence in summary)

    # print("Summary:")
    # print(summary_text)
    return summary_text