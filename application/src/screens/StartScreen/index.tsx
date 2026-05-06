import React from "react";
import { View, Text} from "react-native";
import styles from "./styles";
import Button from "@/components/Button";

export default function StartScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nativy Quiz</Text>

      <Button
        title="Começar"
        onPress={() =>
          navigation.navigate("Quiz", { index: 0, score: 0 })
        }
      />
    </View>
  );
}