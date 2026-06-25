import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "An unexamined life is not worth living.", author: "Socrates" },
];

export default function Index() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);

  const getNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ Quote of the Day</Text>
      <View style={styles.card}>
        <Text style={styles.quoteText}>"{currentQuote.text}"</Text>
        <Text style={styles.authorText}>— {currentQuote.author}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={getNewQuote}>
        <Text style={styles.buttonText}>New Quote 🔄</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#16213e',
    borderRadius: 15,
    padding: 25,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#e94560',
  },
  quoteText: {
    fontSize: 18,
    color: '#ffffff',
    lineHeight: 28,
    marginBottom: 15,
    fontStyle: 'italic',
  },
  authorText: {
    fontSize: 16,
    color: '#e94560',
    textAlign: 'right',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#e94560',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});