import React from "react";
import { TouchableOpacity, Text, GestureResponderEvent } from "react-native";
import styles from "./styles";

type ButtonType = "primary" | "secondary";

type Props = {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  type?: ButtonType;
  disabled?: boolean;
};
export default function Button({
    title,
    onPress,
    type = "primary",
    disabled = false,
  }: Props) {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          type === "secondary" && styles.secondary,
          disabled && styles.disabled,
        ]}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={disabled}
      >
        <Text
          style={[
            styles.text,
            type === "secondary" && styles.textSecondary,
            disabled && styles.textDisabled,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  }