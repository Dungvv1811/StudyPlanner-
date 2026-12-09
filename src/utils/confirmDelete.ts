
import { Alert, Platform } from "react-native";

export function confirmDelete(onDelete: () => void) {
  const message = "Are you sure you want to delete this task?";

  if (Platform.OS === "web") {
    if (window.confirm(message)) {
      onDelete();
    }
    return;
  }

  Alert.alert("Delete Task", message, [
    {
      text: "Cancel",
      style: "cancel",
    },
    {
      text: "Delete",
      style: "destructive",
      onPress: onDelete,
    },
  ]);
}
