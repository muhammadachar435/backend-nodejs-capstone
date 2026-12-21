const natural = require('natural');

// Example: sentiment analysis using natural
const Analyzer = natural.SentimentAnalyzer;
const Stemmer = natural.PorterStemmer;
const analyzer = new Analyzer('English', Stemmer, 'afinn');

function analyzeSentiment(text) {
  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(text);
  return analyzer.getSentiment(tokens);
}

module.exports = { analyzeSentiment };
