import React from "react";
import { View, Text } from "react-native";
import styles from "./styles";
import Button from "@/components/Button";
export default function ResultScreen({ route, navigation }: any) {
  const { score, total } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultado</Text>

      <Text style={styles.score}>
        Você acertou {score} de {total}
      </Text>

      <Button
        title="Jogar novamente"
        onPress={() => navigation.replace("Start")}
      />
    </View>
  );
}