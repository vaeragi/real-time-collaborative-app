import { useLayoutEffect, useRef } from "react";
import { TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppButton, AppTextInput } from "../components";

const CreateTask = () => {
  const inputRef = useRef<TextInput>(null);
  const { bottom } = useSafeAreaInsets();

  useLayoutEffect(() => {
    // inputRef.current?.focus();
  });

  const onSaveTaskPress = () => {};

  return (
    <View style={{ paddingHorizontal: 16, flex: 1, paddingBottom: bottom }}>
      <View style={{ gap: 16, paddingTop: 12, flexGrow: 1 }}>
        <AppTextInput title={"Title"} placeholder="Enter task title" />
        <AppTextInput
          ref={inputRef}
          title={"Description"}
          placeholder="Enter task description"
          multiline
          numberOfLines={4}
        />
      </View>
      <AppButton title="Save Task" onPress={onSaveTaskPress} />
    </View>
  );
};

export default CreateTask;
