
import { useTasks } from "@/context/TaskContext";
import { useRouter } from "expo-router";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function CompletedScreen() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const router = useRouter();

  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Completed Tasks</Text>
      <Text style={styles.subtitle}>
        You have completed {completedTasks.length} task(s).
      </Text>

      {completedTasks.length === 0 ? (
        <Text style={styles.emptyText}>
          No completed tasks yet. Keep going!
        </Text>
      ) : (
        completedTasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            <Text style={styles.course}>{task.course}</Text>
            <Text style={styles.time}>Due: {task.dueDate}</Text>
            <Text style={styles.priority}>
              Priority: {task.priority}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                  router.push({
                    pathname: "/edit-task",
                    params: { id: task.id },
                  })
                }
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.undoButton}
                onPress={() => toggleTask(task.id)}
              >
                <Text style={styles.buttonText}>Undo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => {
                  Alert.alert(
                    "Delete Task",
                    "Are you sure you want to delete this task?",
                    [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => deleteTask(task.id),
                      },
                    ]
                  );
                }}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 40,
  },
  subtitle: {
    color: "#777",
    marginTop: 8,
    marginBottom: 25,
  },
  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 40,
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },
  course: {
    color: "#777",
    marginTop: 8,
  },
  time: {
    color: "#4169E1",
    marginTop: 8,
  },
  priority: {
    color: "#777",
    marginTop: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 15,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#4169E1",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  undoButton: {
    flex: 1,
    backgroundColor: "#E67E22",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#E74C3C",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "#333333",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
