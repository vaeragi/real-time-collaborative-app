import { Ref } from "react";
import { TextInput, TextInputProps, View } from "react-native";
import { AppText } from "./AppText";

type Props = {
  title: string;
  ref?: Ref<TextInput>;
} & TextInputProps;

export const AppTextInput = ({ title, ref, ...props }: Props) => {
  return (
    <View style={{ gap: 8 }}>
      <AppText>{title}</AppText>
      <View
        style={{
          backgroundColor: "white",
          paddingHorizontal: 12,
          paddingVertical: 12,
          borderRadius: 8,
        }}
      >
        <TextInput
          ref={ref}
          style={{
            fontSize: 14,
            height:
              props.multiline && props.numberOfLines
                ? 18 * props.numberOfLines
                : "auto",
          }}
          {...props}
        />
      </View>
    </View>
  );
};
