import React from "react";
import { Text, TextProps } from "react-native";

export const AppText = (props: TextProps) => {
  const { children, ...restProps } = props;

  return <Text {...restProps}>{children}</Text>;
};
