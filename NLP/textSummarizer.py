from sumy.parsers.plaintext import PlaintextParser
from sumy.nlp.tokenizers import Tokenizer
from sumy.summarizers.lsa import LsaSummarizer
from NLP import textProcessing as Text_Preprocessor # importing text processing file to get cleaned text

def textSummarizing():
    """
    Summarizing a large amount of data to retain more important details from data
    """
    file_path = "Data/sampleData.txt"
    with open(file_path, "r", encoding="utf-8") as file:
        text_content = file.read()

    # Step 2: Parse the text for summarization
    parser = PlaintextParser.from_string(text_content, Tokenizer("english"))
    summarizer = LsaSummarizer()

    # Step 3: Summarize into 5 sentences (or adjust as needed)
    summary = summarizer(parser.document, 15)

    # Step 4: Convert summary sentences into a single string
    summary_text = " ".join(str(sentence) for sentence in summary)

    print("Summary:")
    print(summary_text)
    return # something
    '''
    positiveComms, negativeComms = Text_Preprocessor.textProcessing()
    negative_text = " ".join(negativeComms)
    positive_text = " ".join(positiveComms)

    # Parse the file
    parser = PlaintextParser.from_string(negative_text, Tokenizer("english"))
    summarizer = LsaSummarizer()

    # Summarize into 5 sentences
    summary = summarizer(parser.document, 200)
    for sentence in summary:
        print(sentence)
    '''