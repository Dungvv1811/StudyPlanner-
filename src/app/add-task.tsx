import { Task, useTasks } from "@/context/TaskContext";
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

export default function AddTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  // Get the date passed from Calendar
  const { dueDate: selectedDate } = useLocalSearchParams<{
    dueDate?: string;
  }>();

  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [dueDate, setDueDate] = useState(
    typeof selectedDate === "string" ? selectedDate : ""
  );
  const [priority, setPriority] = useState("Medium");
  const [dateError, setDateError] = useState("");

  const handleAddTask = () => {
    if (!title.trim() || !course.trim()) {
      Alert.alert(
        "Missing Information",
        "Please enter task title and course."
      );
      return;
    }

    const error = validateDueDate(dueDate);

    if (error) {
      setDateError(error);
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      course: course.trim(),
      dueDate,
      priority,
      completed: false,
    };

    addTask(newTask);

    Alert.alert("Success", "Task added successfully!");
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Task</Text>

      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task name"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Course</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter course name"
        value={course}
        onChangeText={setCourse}
      />

      <Text style={styles.label}>Due Date (YYYY-MM-DD)</Text>
      <TextInput
        style={[
          styles.input,
          dateError ? styles.inputError : null,
        ]}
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

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddTask}
      >
        <Text style={styles.addButtonText}>Add Task</Text>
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
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 15,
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
    padding: 13,
    backgroundColor: "#FFFFFF",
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
  addButton: {
    backgroundColor: "#4169E1",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
