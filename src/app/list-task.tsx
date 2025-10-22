import { Button, View } from "react-native";
import { AppText } from "../components";
import { Link } from "expo-router";

const ListTask = () => {
  return (
    <View>
      <AppText>Task List Screen</AppText>
      <Link href={"/create-task"} push asChild>
        <Button title="Navigate to Create Task" />
      </Link>
    </View>
  );
};

export default ListTask;
