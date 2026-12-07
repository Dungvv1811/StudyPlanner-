
import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import { Calendar, DateData } from "react-native-calendars";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTasks } from "@/context/TaskContext";

export default function CalendarScreen() {
  const { tasks } = useTasks();
  const router = useRouter();

  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);

  // Get tasks for the selected date
  const selectedTasks = useMemo(
    () =>
      tasks.filter((task) => task.dueDate === selectedDate),
    [tasks, selectedDate]
  );

  // Mark dates that have tasks
  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};

    tasks.forEach((task) => {
      if (task.dueDate) {
        marks[task.dueDate] = {
          ...marks[task.dueDate],
          marked: true,
          dotColor: "#4169E1",
        };
      }
    });

    marks[selectedDate] = {
      ...marks[selectedDate],
      selected: true,
      selectedColor: "#4169E1",
    };

    return marks;
  }, [tasks, selectedDate]);

  const handleDayPress = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Study Calendar</Text>
      <Text style={styles.subtitle}>
        View your tasks by due date.
      </Text>

      <View style={styles.calendarCard}>
        <Calendar
          current={selectedDate}
          onDayPress={handleDayPress}
          markedDates={markedDates}
          enableSwipeMonths
          theme={{
            selectedDayBackgroundColor: "#4169E1",
            todayTextColor: "#4169E1",
            arrowColor: "#4169E1",
            textMonthFontWeight: "bold",
          }}
        />
      </View>

      <Text style={styles.sectionTitle}>
        Tasks for {selectedDate}
      </Text>

      {selectedTasks.length === 0 ? (
        <Text style={styles.emptyText}>
          No tasks due on this date.
        </Text>
      ) : (
        selectedTasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <Text style={styles.taskTitle}>
              {task.title}
            </Text>

            <Text style={styles.info}>
              Course: {task.course}
            </Text>

            <Text style={styles.info}>
              Priority: {task.priority}
            </Text>

            <Text style={styles.info}>
              Status: {task.completed ? "Completed" : "Upcoming"}
            </Text>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                router.push({
                  pathname: "/edit-task",
                  params: { id: task.id },
                })
              }
            >
              <Text style={styles.buttonText}>Edit Task</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-task")}
      >
        <Text style={styles.buttonText}>+ Add New Task</Text>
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
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 40,
    color: "#222",
  },
  subtitle: {
    color: "#777",
    marginTop: 8,
    marginBottom: 20,
  },
  calendarCard: {
    backgroundColor: "#FFF",
    padding: 10,
    borderRadius: 12,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 15,
  },
  emptyText: {
    color: "#777",
    textAlign: "center",
    padding: 20,
  },
  taskCard: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },
  info: {
    color: "#777",
    marginTop: 8,
  },
  editButton: {
    backgroundColor: "#4169E1",
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: "center",
  },
  addButton: {
    backgroundColor: "#4169E1",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
