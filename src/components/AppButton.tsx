import React from "react";
import { Pressable, PressableProps } from "react-native";
import { AppText } from "./AppText";

type Props = {
  title: string;
} & PressableProps;

export const AppButton = ({ title, onPress, ...restProps }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#137fec",
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: "center",
      }}
      {...restProps}
    >
      <AppText style={{ fontWeight: "bold", color: "white" }}>{title}</AppText>
    </Pressable>
  );
};
