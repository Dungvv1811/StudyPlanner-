import { Task, useTasks } from "@/context/TaskContext";
import { confirmDelete } from "@/utils/confirmDelete";
import { validateDueDate } from "@/utils/validation";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { tasks, updateTask, deleteTask } = useTasks();

  const task = tasks.find((item) => item.id === id);

  const [title, setTitle] = useState(task?.title || "");
  const [course, setCourse] = useState(task?.course || "");
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [priority, setPriority] = useState(task?.priority || "Medium");
  const [dateError, setDateError] = useState("");

  if (!task) {
    return <Text>Task not found</Text>;
  }

  const handleUpdate = () => {
    if (!title.trim() || !course.trim()) {
      Alert.alert("Missing Information", "Please enter task title and course.");
      return;
    }

    const error = validateDueDate(dueDate);

    if (error) {
      setDateError(error);
      return;
    }

    const updatedTask: Task = {
      id: task.id,
      title: title.trim(),
      course: course.trim(),
      dueDate,
      priority,
      completed: task.completed,
    };

    updateTask(updatedTask);

    Alert.alert("Success", "Task updated successfully!");
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Task</Text>

      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter task name"
      />

      <Text style={styles.label}>Course</Text>
      <TextInput
        style={styles.input}
        value={course}
        onChangeText={setCourse}
        placeholder="Enter course name"
      />

      <Text style={styles.label}>Due Date (YYYY-MM-DD)</Text>
      <TextInput
        style={[styles.input, dateError ? styles.inputError : null]}
        placeholder="2026-12-10"
        placeholderTextColor="#94A3B8"
        value={dueDate}
        keyboardType="default"
        maxLength={10}
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9-]/g, "");
          setDueDate(cleaned);
          setDateError("");
        }}
      />

      {dateError !== "" && <Text style={styles.errorText}>{dateError}</Text>}

      <Text style={styles.label}>Priority</Text>

      <View style={styles.priorityContainer}>
        {["Low", "Medium", "High"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.priorityButton,
              priority === item && styles.selectedPriority,
            ]}
            onPress={() => setPriority(item)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() =>
          confirmDelete(() => {
            deleteTask(task.id);
            router.back();
          })
        }
      >
        <Text style={styles.saveText}>Delete Task</Text>
      </TouchableOpacity>
    </View>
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
    marginBottom: 25,
  },
  label: {
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    fontSize: 15,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "#E74C3C",
  },
  errorText: {
    color: "#E74C3C",
    marginTop: 5,
    fontSize: 13,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  selectedPriority: {
    backgroundColor: "#4169E1",
  },
  priorityText: {
    color: "#333333",
  },
  selectedText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  saveButton: {
    backgroundColor: "#4169E1",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  deleteButton: {
    backgroundColor: "#E74C3C",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
  },
  saveText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
