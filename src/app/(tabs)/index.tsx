import { useTasks } from "@/context/TaskContext";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const { tasks, deleteTask, toggleTask, loading } = useTasks();
  const router = useRouter();

  // Sort tasks by due date
const sortedTasks = [...tasks].sort((a, b) => {
  // Incomplete tasks appear first
  if (a.completed !== b.completed) {
    return Number(a.completed) - Number(b.completed);
  }

  // Earliest due date appears first
  return a.dueDate.localeCompare(b.dueDate);
});

  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, Student!</Text>
        <Text style={styles.subtitle}>Let's organize your study today.</Text>
      </View>

      <View style={styles.summary}>
        <TouchableOpacity
          style={styles.completedButton}
          onPress={() => router.push("/(tabs)/completed")}
        >
          <Text style={styles.buttonText}>View Completed Tasks →</Text>
        </TouchableOpacity>
        <View style={styles.summaryCard}>
          <Text style={styles.number}>{tasks.length}</Text>
          <Text style={styles.cardLabel}>Total Tasks</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.number}>
            {tasks.filter((task) => task.completed).length}
          </Text>
          <Text style={styles.cardLabel}>Completed</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Upcoming Tasks</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-task")}
      >
        <Text style={styles.buttonText}>+ Add New Task</Text>
      </TouchableOpacity>

      {loading ? (
        <Text style={styles.emptyText}>Loading tasks...</Text>
      ) : tasks.length === 0 ? (
        <Text style={styles.emptyText}>No tasks yet. Add your first task!</Text>
      ) : (
        sortedTasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <Text style={styles.taskTitle}>{task.title}</Text>

            <Text style={styles.course}>{task.course}</Text>

            <Text style={styles.time}>Due: {task.dueDate}</Text>

            <Text style={styles.course}>Priority: {task.priority}</Text>
            <TouchableOpacity
              style={{
                backgroundColor: task.completed ? "#27AE60" : "#E67E22",
                padding: 10,
                borderRadius: 8,
                marginTop: 12,
              }}
              onPress={() => toggleTask(task.id)}
            >
              <Text style={styles.buttonText}>
                {task.completed ? "Completed ✓" : "Mark as Completed"}
              </Text>
            </TouchableOpacity>

            <View style={styles.actionContainer}>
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
                style={styles.deleteButton}
                onPress={() => {
                  deleteTask(task.id);
                }}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 25,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    marginTop: 8,
  },
  summary: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 30,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
  },
  number: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4169E1",
  },
  cardLabel: {
    color: "#777",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  addButton: {
    backgroundColor: "#4169E1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  course: {
    fontSize: 13,
    color: "#777",
    marginTop: 8,
  },
  time: {
    fontSize: 13,
    color: "#4169E1",
    marginTop: 8,
  },
  actionContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#4169E1",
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
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  emptyText: {
    color: "#777",
    textAlign: "center",
    marginTop: 20,
  },
  completedButton: {
  backgroundColor: "#27AE60",
  padding: 14,
  borderRadius: 10,
  alignItems: "center",
  marginBottom: 25,
},
});
