import React from "react";
import { Pressable, PressableProps, StyleSheet } from "react-native";
import { AppText } from "./AppText";

type Props = {
  title: string;
} & PressableProps;

export const AppButton = ({ title, onPress, style, ...restProps }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={(state) => [
        {
          backgroundColor: state.pressed ? "#137fec88" : "#137fec",
          paddingVertical: 16,
          borderRadius: 8,
          alignItems: "center",
        },
        typeof style === "function" ? style(state) : style,
      ]}
      {...restProps}
    >
      <AppText style={styles.buttonText}>{title}</AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonText: { fontWeight: "bold", color: "white" },
});
