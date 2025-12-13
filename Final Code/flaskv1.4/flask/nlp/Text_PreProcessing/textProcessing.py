import re
import string
import nltk
# nltk.download('stopwords')
# from nltk.corpus import stopwords
# from nltk.tokenize import TweetTokenizer
# from nltk.stem import PorterStemmer
import unicodedata

# Function to remove the unnecessary characters.
def processText(text):
    """
    Remove all kinds of unnecessary words/ symbols/ characters / emojis using processComment function
    as they do not add any context or meaning to sentence from machine's perspective. This function 
    delivers the final cleaned text for each text input.
    Input:
        text: a string containing a comment
    Output:
        texts_clean: a string of words containing the cleaned text
    """
    # stemmer = PorterStemmer()
    # stopwords_english = stopwords.words('english')

    # Remove emojis and symbols
    text = unicodedata.normalize("NFKD", text)
    text = ''.join(
        ch for ch in text
        if not unicodedata.category(ch).startswith(('S', 'C'))  # Symbol or Other
    )
    text = re.sub(r'\s+', ' ', text).strip()

    # Remove tickers, RTs, URLs, hashtags
    text = re.sub(r'\$\w*', '', text)
    text = re.sub(r'^RT[\s]+', '', text)
    text = re.sub(r'https?://[^\s\n\r]+', '', text)
    text = re.sub(r'#', '', text)

    # Remove -, _, —, ", ', ., '’
    # text = text.replace('-', '').replace('_', '').replace('—', '').replace("'","").replace('"',"").replace(".","").replace("’","")

    # Tokenize
    # tokenizer = TweetTokenizer(preserve_case=False, strip_handles=True, reduce_len=True)
    # text_tokens = tokenizer.tokenize(text)

    # Remove stopwords and punctuation, and stem
    # texts_clean = ""
    # for word in text_tokens:
    #     if word not in stopwords_english and word not in string.punctuation:
    #         stem_word = stemmer.stem(word)
    #         texts_clean+= " " + stem_word
    return text