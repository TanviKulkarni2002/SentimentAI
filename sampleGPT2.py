from transformers import GPT2LMHeadModel, GPT2Tokenizer, get_linear_schedule_with_warmup
import torch
from torch.utils.data  import Dataset, DataLoader
from torch.optim import AdamW

tokenizer = GPT2Tokenizer.from_pretrained("gpt2")
tokenizer.pad_token = tokenizer.eos_token # handling End of Line

# User defined dataset class
class TextDataset(Dataset):
    
    def __init__(self, file_path, tokenizer, max_length=1024):
        self.tokenizer = tokenizer
        self.file_path = file_path
        self.max_length = max_length

        # Load and preprocess the dataset
        self.examples = []
        with open (file_path, 'r') as file:
            lines = file.readlines()
            for line in lines:
                tokens = tokenizer(line, truncation=True, max_length=max_length, padding="max_length")
                self.examples.append(tokens)
    
    def __len__(self):
        return len(self.examples)
    
    def __getitem__(self, item):
        return {key: torch.tensor(val) for key, val in self.examples[item].items()} # convert tokens to tensors to be ingested by model

model = GPT2LMHeadModel.from_pretrained("gpt2")

# Hyperparameters
batch_size = 20
learning_rate = 5e-5
num_epochs = 10
warmup_steps = 5 # number of steps to gradually increase the learning_rate

# Data Loader
dataset = TextDataset("C:/Users/P1365680/Documents/SentimentAI/sampleData.txt", tokenizer)
dataloader = DataLoader(dataset, batch_size=batch_size)

# Optimization
optimizer = AdamW(model.parameters(), lr=learning_rate)
scheduler = get_linear_schedule_with_warmup(optimizer, num_warmup_steps=warmup_steps, num_training_steps=len(dataloader)*num_epochs) # adjusting the learning rate during training

losses = []
model.train()
for epoch in range (num_epochs):
    for batch in dataloader:
        outputs = model(**batch, labels=batch["input_ids"])
        loss = outputs.loss
        loss.backward() # compute the gradient
        optimizer.step() # update weights
        scheduler.step() # update the learning rate
        optimizer.zero_grad() # reset gradient for next batch
    print(f"Epoch {epoch + 1} ---> Loss: {loss.item():.4f}")
    losses.append(loss.item())
print("Fine Tuning Completed.")
print("Losses retrieved for each epoch as follows:\n", losses)

prompt = "NCS is"
Len = 1024
def generateText(text, maxLen):
    inputIds = tokenizer.encode(text, return_tensors="pt")
    print("Input Text: ",text)
    print("Tokens: ",inputIds[0].tolist())
    print("Tokenized Text Retireved: ",tokenizer.convert_ids_to_tokens(inputIds[0]))
    output = model.generate(inputIds, max_length=maxLen, num_beams=5, no_repeat_ngram_size=2, early_stopping=True)
    generatedText = tokenizer.decode(output[0], skip_special_tokens=True)
    print(generatedText)

generateText(prompt, Len)