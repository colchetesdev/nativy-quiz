import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { questions } from "../../data/questions";
import styles from "./styles";

export default function QuizScreen({ route, navigation }: any) {
  const { index, score } = route.params;
  const question = questions[index];

  function handleAnswer(option: string) {
    const newScore = option === question.answer ? score + 1 : score;
    const nextIndex = index + 1;

    if (nextIndex < questions.length) {
      navigation.push("Quiz", {
        index: nextIndex,
        score: newScore,
      });
    } else {
      navigation.replace("Result", {
        score: newScore,
        total: questions.length,
      });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {index + 1}. {question.question}
      </Text>

      <FlatList
        data={question.options}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleAnswer(item)}
          >
            <Text style={styles.optionText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}